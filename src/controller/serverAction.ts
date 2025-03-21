"use server";

import prisma from "@/app/lib/prisma";
import { calcularDiferenciaFechas, getLastMonthDay } from "@/scripts/tools";
import { vista_planila_ccss } from "@prisma/client/sql";

export async function serverAction_getTipoPagoFromCalendar(
  fecha: string,
): Promise<string> {
  const calendar = await prisma.calendario.findFirst({
    where: { fecha: fecha },
  });

  if (calendar) {
    return calendar.tipo_pago;
  }

  return "";
}

export async function serverAction_getReporteCCSS(periodo: string) {
  try {
    const response = await prisma.$queryRawTyped(vista_planila_ccss(periodo));

    if (response) {
      return response;
    }
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
  }
  return [];
}

export type getEmpleadosArt35_interfase = {
  idpersona: number;
  idempleado: number;
  codigo_empleado: string;
  nombre_completo: string;
  proyecto: string;
  idpuesto: number;
  descripcion: string;
  fecha_ingreso: string;
  fecha_salida: string;
};

export async function serverAction_getEmpleadosArt35() {
  try {
    try {
      const saldoraw: getEmpleadosArt35_interfase[] =
        await prisma.$queryRaw`select 
                      per.idpersona, 
                      emp.idempleado, 
                      emp.codigo_empleado , 
                      per.nombre_completo,  
                      p2.proyecto ,  
                      p.idpuesto ,     
                      p.descripcion,    
                      emp.fecha_ingreso,    
                      emp.fecha_salida 
                  from planillas.Empleado emp 
                  inner join planillas.Persona per on emp.persona_idpersona = per.idpersona 
                  inner join planillas.Puesto p on emp.puesto_idpuesto = p.idpuesto  
                  inner join planillas.Proyecto p2 on emp.proyecto_presupuesto = p2.presupuesto 
                  order by per.nombre_completo`;

      return saldoraw;
    } catch {
      return [];
    }
  } catch (error) {
    console.log(error);
    return [];
  }
}

export type tablaExtremos = {
  dias_preaviso: number;
  dias_cesantia: number;
  dias_vacaciones: number;
  salarioDiario: number;
  totalSalarios: number;
  monto_preaviso: number;
  monto_cesantia: number;
  monto_vacaciones: number;
  monto_aguinaldo: number;
};

export async function getLiquidacion(
  idempleado: number,
  fecha_salida: string,
  vacaciones: number,
  semanal: boolean,
  salarios: {
    mes: number;
    dias: number;
    salario: number;
    aplica_aguinaldo: boolean;
  }[],
): Promise<tablaExtremos> {
  const tablaExtremos: tablaExtremos = {
    dias_preaviso: 0,
    dias_cesantia: 0,
    dias_vacaciones: 0,
    salarioDiario: 0,
    totalSalarios: 0,
    monto_preaviso: 0,
    monto_cesantia: 0,
    monto_vacaciones: 0,
    monto_aguinaldo: 0,
  };

  const empleado = await prisma.empleado.findUnique({
    where: { idempleado: idempleado },
  });

  const extremosLaborales = await prisma.extremosLaborales.findMany({
    orderBy: { year_min: "asc" },
  });

  const fecha_ingreso = empleado?.fecha_ingreso;
  if (fecha_ingreso!) {
    const { years, months, days } = calcularDiferenciaFechas(
      fecha_ingreso,
      fecha_salida,
    );

    //total de salarios en general
    const { totalSalarios, promedioSalarial } = salarios.reduce(
      (acumulador, item) => {
        if (item.salario > 0) {
          acumulador.totalSalarios += item.salario;

          const lastMonthDay = getLastMonthDay(
            item.mes,
            new Date().getFullYear(),
          );
          const proporcionMes = item.dias / lastMonthDay;

          acumulador.meses += proporcionMes;
        } else {
          acumulador.totalSalarios += 0;
          acumulador.meses += 0;
        }

        acumulador.promedioSalarial =
          acumulador.totalSalarios / acumulador.meses;

        return acumulador;
      },

      { totalSalarios: 0, promedioSalarial: 0, meses: 0 },
    ); // 0: Valor inicial

    tablaExtremos.salarioDiario = promedioSalarial / (semanal ? 26 : 30);
    tablaExtremos.totalSalarios = totalSalarios;

    extremosLaborales.forEach((item) => {
      const factor = years + months / 12 + days / 365;

      if (factor >= item.year_min && factor < item.year_max) {
        //calculo la fraccion de año
        const fraccionYear = months / 12 + days / 365;

        //si son mas de 1 año, de aplicarse el beneficio de la fraccion superior a 6 meses = 0.5
        if (years > 1) {
          tablaExtremos.dias_cesantia =
            fraccionYear > 0.5
              ? (years + 1) * item.diascesantia
              : years * item.diascesantia;
        } else {
          tablaExtremos.dias_cesantia = item.diascesantia;
        }
        tablaExtremos.dias_preaviso = item.diaspreaviso;
      }
    });

    tablaExtremos.monto_cesantia =
      tablaExtremos.dias_cesantia * tablaExtremos.salarioDiario;
    tablaExtremos.monto_preaviso =
      tablaExtremos.dias_cesantia * tablaExtremos.salarioDiario;

    tablaExtremos.dias_vacaciones = vacaciones;
    tablaExtremos.monto_vacaciones = vacaciones * tablaExtremos.salarioDiario;

    //total de salarios para aguinaldo
    const totalSalariosAguinando = salarios.reduce(
      (acumulador, item) =>
        item.aplica_aguinaldo ? (acumulador += item.salario) : 0,
      0,
    ); // 0: Valor inicial

    tablaExtremos.monto_aguinaldo = totalSalariosAguinando / 12;
  }
  return tablaExtremos;
}
