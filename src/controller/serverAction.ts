"use server";

import prisma from "@/app/lib/prisma";
import { calcularDiferenciaFechas } from "@/scripts/tools";
import { RegistoPagos } from "@prisma/client";
import {
  maestro_empleados,
  vista_empleado,
  vista_planila_ccss,
} from "@prisma/client/sql";

// Obtener todos los empleados (maestro completo)
export async function serverAction_getMaestroEmpleadosAll(activo = 1) {
  try {
    // Usar $queryRaw para ejecutar el SQL sin parámetros
    // Solo empleados activos
    const response = await prisma.$queryRaw`
      select
        p.idpersona AS idpersona,
        p.nombre_completo AS nombre_completo,
        e.idempleado AS idempleado,
        e.codigo_empleado AS codigo_empleado,
        e.fecha_ingreso AS fecha_ingreso,
        e.fecha_salida AS fecha_salida,
        e.salario AS salario,
        e.forma_de_pago AS forma_de_pago,
        (case e.forma_de_pago when 1 then 'Semanal' else 'Mensual' end) AS forma_pago,
        (case e.unidad_pago when 1 then 'Hora' else 'Monto Mensual' end) AS unidad_pago,
        (case e.tipo_jornada when 1 then 'Ordinaria' when 2 then 'Acumulativa' else 'Parcial-Ord' end) AS tipo_jornada,
        p2.descripcion as puesto,
        p.correo_electronico
      from
        planillas.Persona p
      inner join planillas.Empleado e on p.idpersona = e.persona_idpersona
      inner join planillas.Puesto p2 on e.puesto_idpuesto = p2.idpuesto
      where e.activo = ${activo};
    `;

    return response;
  } catch (error) {
    console.error("Error al obtener el maestro de empleados:", error);
    return [];
  }
}

// Crear o actualizar una persona según idpersona
export async function upsertPersona(data: {
  idpersona: string;
  apellido1: string;
  apellido2: string;
  condicion: string;
  direccion?: string;
  genero: string;
  nombre1: string;
  nombre2?: string;
  nombre_completo: string;
  telefono?: string;
  tipoasegurado?: number;
  estado_civil_idestado_civil1: number;
  nacionalidad_id_nacionalidad: number;
  correo_electronico?: string;
}) {
  try {
    // Verificar si ya existe la persona
    const existe = await prisma.persona.findUnique({
      where: { idpersona: data.idpersona },
    });
    if (existe) {
      // Si existe, NO actualiza y devuelve error de duplicado
      return {
        success: false,
        error:
          "Registro duplicado: ya existe una persona con esta identificación.",
      };
    } else {
      // Si no existe, crear
      const persona = await prisma.persona.create({
        data: {
          idpersona: data.idpersona,
          apellido1: data.apellido1,
          apellido2: data.apellido2,
          condicion: data.condicion,
          direccion: data.direccion,
          genero: data.genero,
          nombre1: data.nombre1,
          nombre2: data.nombre2,
          nombre_completo: data.nombre_completo,
          telefono: data.telefono,
          tipoasegurado: data.tipoasegurado,
          estado_civil_idestado_civil1: data.estado_civil_idestado_civil1,
          nacionalidad_id_nacionalidad: data.nacionalidad_id_nacionalidad,
          correo_electronico: data.correo_electronico,
        },
      });
      return { created: true, persona };
    }
  } catch (error) {
    console.error("Error al guardar persona:", error);
    return { error: true, message: error };
  }
}

// Obtener todos los estados civiles activos para alimentar un select
export async function getEstadosCiviles() {
  try {
    const estados = await prisma.estadoCivil.findMany({
      where: { estado: true },
      select: {
        idestado_civil: true,
        descripcion_corta: true,
      },
      orderBy: { descripcion_corta: "asc" },
    });
    return estados;
  } catch (error) {
    console.error("Error al obtener estados civiles:", error);
    return [];
  }
}

// Obtener todas las nacionalidades activas para alimentar un select
// import { prisma } from "@/lib/prisma";

export async function getNacionalidades() {
  try {
    const nacionalidades = await prisma.nacionalidad.findMany({
      where: { estado: true },
      select: {
        id_nacionalidad: true,
        nacionalidad: true,
      },
      orderBy: { nacionalidad: "asc" },
    });
    return nacionalidades;
  } catch (error) {
    console.error("Error al obtener nacionalidades:", error);
    return [];
  }
}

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

export async function serverAction_getMaestroEmpleados(
  codigo_empleado: string,
) {
  try {
    const response = await prisma.$queryRawTyped(
      maestro_empleados(codigo_empleado),
    );

    if (response) {
      return response;
    }
  } catch (error) {
    console.error("Error al obtener datos:", error);
  }
  return [];
}

export async function serverAction_getVistaEmpleados() {
  try {
    const response = await prisma.$queryRawTyped(vista_empleado());
    if (response) {
      return response;
    }
  } catch (error) {
    console.error("Error al obtener datos:", error);
  }
  return [];
}

export type getEmpleadosArt35_interfase = {
  idpersona: string;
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

export type salarios_type = {
  aplica: boolean;
  mes: number;
  year: number;
  last_day_work: number; //es el ultimo dia laborado de cada mes, en meses completos corresponde al ultimo dia del mes.
  salario: number;
  aplica_aguinaldo: boolean;
};

export type tablaExtremos = {
  idempleado: number;
  idpersona: string;
  nombre_completo: string;
  puesto: string;
  forma_de_pago: string;
  unidad_pago: string;
  salario: number;
  fecha_ingreso: string;
  fecha_salida: string;
  motivo_salida: string;
  years: number;
  months: number;
  days: number;
  dias_preaviso: number;
  dias_cesantia: number;
  dias_vacaciones: number;
  salarioDiario: number;
  totalSalarios: number;
  monto_preaviso: number;
  monto_cesantia: number;
  monto_vacaciones: number;
  monto_aguinaldo: number;
  salarios: salarios_type[];
};

// export async function getLiquidacion(
//   idempleado: number,
//   fecha_salida: string,
//   vacaciones: number,
//   salarios: salarios_type[],
//   motivo_salida: string,
// ): Promise<tablaExtremos> {
//   const tablaExtremos: tablaExtremos = {
//     idempleado: 0,
//     idpersona: "",
//     nombre_completo: "",
//     puesto: "",
//     forma_de_pago: "",
//     unidad_pago: "",
//     salario: 0,
//     fecha_ingreso: "",
//     fecha_salida: "",
//     motivo_salida: "",
//     years: 0,
//     months: 0,
//     days: 0,
//     dias_preaviso: 0,
//     dias_cesantia: 0,
//     dias_vacaciones: 0,
//     salarioDiario: 0,
//     totalSalarios: 0,
//     monto_preaviso: 0,
//     monto_cesantia: 0,
//     monto_vacaciones: 0,
//     monto_aguinaldo: 0,
//     salarios: [],
//   };

//   const empleado = await prisma.empleado.findUnique({
//     where: { idempleado: idempleado },
//     include: { persona: true, puesto: true },
//   });

//   const fecha_ingreso = empleado?.fecha_ingreso;

//   tablaExtremos.idempleado = empleado!.idempleado;
//   tablaExtremos.idpersona = empleado!.persona!.idpersona;
//   tablaExtremos.nombre_completo = empleado!.persona!.nombre_completo;
//   tablaExtremos.fecha_ingreso = empleado!.fecha_ingreso;
//   tablaExtremos.fecha_salida = fecha_salida;
//   tablaExtremos.puesto = empleado!.puesto!.descripcion!;
//   tablaExtremos.motivo_salida = motivo_salida;
//   tablaExtremos.forma_de_pago =
//     empleado!.forma_de_pago == 1 ? "Semanal" : "Mensual";
//   tablaExtremos.unidad_pago = empleado!.unidad_pago == 1 ? "Hora" : "Mensual";
//   tablaExtremos.salario = empleado!.salario;

//   const extremosLaborales = await prisma.extremosLaborales.findMany({
//     orderBy: { year_min: "asc" },
//   });

//   if (fecha_ingreso!) {
//     const { years, months, days } = calcularDiferenciaFechas(
//       fecha_ingreso,
//       fecha_salida,
//     );

//     tablaExtremos.years = years;
//     tablaExtremos.months = months;
//     tablaExtremos.days = days;

//     //total de salarios en general
//     const { totalSalarios, promedioSalarial } = salarios.reduce(
//       (acumulador, item) => {
//         if (item.salario > 0) {
//           acumulador.totalSalarios += item.salario;

//           const lastMonthDay = getLastMonthDay(item.mes, item.year);
//           const proporcionMes = item.last_day_work / lastMonthDay;

//           acumulador.meses += proporcionMes;
//         } else {
//           acumulador.totalSalarios += 0;
//           acumulador.meses += 0;
//         }

//         acumulador.promedioSalarial =
//           acumulador.totalSalarios / acumulador.meses;

//         return acumulador;
//       },

//       { totalSalarios: 0, promedioSalarial: 0, meses: 0 },
//     ); // 0: Valor inicial

//     tablaExtremos.salarioDiario =
//       promedioSalarial / (empleado!.forma_de_pago == 1 ? 26 : 30);
//     tablaExtremos.totalSalarios = totalSalarios;

//     extremosLaborales.forEach((item) => {
//       const factor = years + months / 12 + days / 365;

//       if (factor >= item.year_min && factor < item.year_max) {
//         //calculo la fraccion de año
//         const fraccionYear = months / 12 + days / 365;

//         //si son mas de 1 año, de aplicarse el beneficio de la fraccion superior a 6 meses = 0.5
//         if (years > 1) {
//           if (years <= 8) {
//             tablaExtremos.dias_cesantia =
//               fraccionYear > 0.5
//                 ? (years + 1) * item.diascesantia
//                 : years * item.diascesantia;
//           } else {
//             tablaExtremos.dias_cesantia = 8 * item.diascesantia; //no se puede superar el tope de 8 años.
//           }
//         } else {
//           tablaExtremos.dias_cesantia = item.diascesantia;
//         }
//         tablaExtremos.dias_preaviso = item.diaspreaviso;
//       }
//     });

//     tablaExtremos.monto_cesantia =
//       tablaExtremos.dias_cesantia * tablaExtremos.salarioDiario;
//     tablaExtremos.monto_preaviso =
//       tablaExtremos.dias_cesantia * tablaExtremos.salarioDiario;

//     tablaExtremos.dias_vacaciones = vacaciones;
//     tablaExtremos.monto_vacaciones = vacaciones * tablaExtremos.salarioDiario;

//     //total de salarios para aguinaldo
//     const totalSalariosAguinando = salarios.reduce(
//       (acumulador, item) =>
//         item.aplica_aguinaldo
//           ? (acumulador += item.salario)
//           : (acumulador += 0),
//       0,
//     ); // 0: Valor inicial

//     tablaExtremos.monto_aguinaldo = totalSalariosAguinando / 12;
//     tablaExtremos.salarios = salarios;
//   }
//   return tablaExtremos;
// }

export type getLastSalaries_type = {
  año: number;
  mes: number;
  dias_laborados: number;
  periodopago_idperiodopago: string;
  monto_salario_bruto: number;
};

export type diasLaborados_type = {
  año: number;
  mes: number;
  dias_laborados: number;
};

export async function serverAction_getLastSalaries(employee_id: number) {
  try {
    try {
      const newData = await prisma.libroSalariosCCSS.findMany({
        include: {
          empleado: {
            include: {
              persona: true,
            },
          },
        },
        orderBy: { periodopago_idperiodopago: "desc" },
        where: {
          empleado_idempleado: employee_id,
        },
      });

      const empleado = await prisma.empleado.findUnique({
        where: { idempleado: employee_id },
        select: {
          fecha_ingreso: true,
          forma_de_pago: true,
        },
      });

      const dias_trabajados = await prisma.registoPagos.findMany({
        where: {
          empleado_idempleado: employee_id,
          fecha: {
            gte: empleado?.fecha_ingreso,
          },
        },
        orderBy: { fecha: "asc" },
      });

      const resumenPorMes: Record<string, diasLaborados_type> = {};

      dias_trabajados.forEach((item) => {
        // Si fecha es tipo "2024-11-13", esta opción evita problemas de zona horaria:
        const [yearStr, monthStr] = item.fecha.split("-"); // "YYYY-MM-DD"
        const year = Number(yearStr);
        const month = Number(monthStr);

        const key = `${year}-${month.toString().padStart(2, "0")}`;

        if (!resumenPorMes[key]) {
          resumenPorMes[key] = {
            año: year,
            mes: month,
            dias_laborados: 0,
          };
        }
        if (empleado?.forma_de_pago == 1) {
          if (item.idsiglaasistencia == "TRA") {
            resumenPorMes[key].dias_laborados += 1;
          }
        } else {
          resumenPorMes[key].dias_laborados += 1;
        }
      });

      console.log(resumenPorMes);

      if (newData) {
        const result: getLastSalaries_type[] = newData.map((item) => {
          return {
            año: parseInt(item.periodopago_idperiodopago.slice(1, 5)),
            mes: parseInt(item.periodopago_idperiodopago.slice(6, 8)),
            dias_laborados:
              resumenPorMes[
                `${item.periodopago_idperiodopago.slice(1, 5)}-${item.periodopago_idperiodopago.slice(
                  6,
                  8,
                )}`
              ]?.dias_laborados || 0,
            periodopago_idperiodopago: item.periodopago_idperiodopago,
            monto_salario_bruto: item.monto_salario_bruto,
          };
        });

        return result;
      } else {
        return [];
      }
    } catch {
      return [];
    }
  } catch (error) {
    console.log(error);
    return [];
  }
}

type regitro_semanal_type = {
  periodopago_idperiodopago: string;
  empleado_idempleado: number;
  horas_ord: number;
  horas_ext: number;
  horas_dobles: number;
  horas_triples: number;
  horas_feriado: number;
};

type registro_pago_diario = {
  fecha: string;
  hora_inicio: string;
  hora_final: string;
  hora_almuerzo: number;
  horas_ordinarias: number;
  horas_extras: number;
  horas_dobles: number;
  horas_triples: number;
  horas_feriadosobl: number;
};

type registro_pago_periodo = {
  dias_periodo: number;
  periodopago_idperiodopago: string;
  horas_ordinarias_periodo: number;
  horas_extras_periodo: number;
  horas_dobles: number;
  horas_triples: number;
  horas_feriadosobl: number;
  monto_salario_bruto_periodo: number;
  registro_pago_diario: registro_pago_diario[];
};

type dato_reporte_type = {
  empleado_idempleado: number;
  codigo_empleado: string;
  nombre_completo: string;
  forma_de_pago: string;
  salario_mensual: number;
  salario_diario: number;
  salario_hora: number;
  tipo_jornada: string;
  monto_ordinario: number;
  monto_extras: number;
  monto_dobles: number;
  monto_triple: number;
  monto_feriadosobl: number;
  monto_salario_bruto: number;
  horas_ordinarias_totales: number;
  horas_extras_totales: number;
  horas_dobles_totales: number;
  horas_triples_totales: number;
  horas_feriadosobl_totales: number;
  registro_pago_periodo: registro_pago_periodo[];
};

export const serverAction_getDetallePagosDiarios = async (
  periodoCCSS_year: number,
  periodoCCSS_month: number,
) => {
  const salida_reporte: dato_reporte_type[] = [];

  // Cargar informacion necesaria

  const { primerDia, ultimoDia } = obtenerPrimerYUltimoDia(
    periodoCCSS_month,
    periodoCCSS_year,
  );

  const periodoCCSS = `P${periodoCCSS_year}-${periodoCCSS_month.toString().padStart(2, "0")}`;

  const empleados = await prisma.empleado.findMany({
    where: {
      OR: [
        {
          fecha_salida: {
            gte: primerDia.toISOString().split("T")[0],
            lte: ultimoDia.toISOString().split("T")[0],
          },
        },
        {
          fecha_salida: null, // Incluir registros donde la fecha sea NULL
        },
        {
          fecha_salida: "", // Incluir registros donde la fecha sea NULL
        },
      ],
    },
    include: {
      persona: true,
    },
  });

  const registroPagosDiarios: RegistoPagos[] =
    await prisma.registoPagos.findMany({
      where: {
        fecha: {
          gte: primerDia.toISOString().split("T")[0],
          lte: ultimoDia.toISOString().split("T")[0],
        },
      },
      orderBy: { fecha: "asc" },
    });

  await prisma.libroSalariosCCSS.deleteMany({
    where: { periodopago_idperiodopago: periodoCCSS },
  });

  let tipo_jornada = 0;

  let empleado_idempleado: number = 0;
  let periodo_semanal_flag: string; //bandera que indica cuando cambia la semana de pago

  let salario_mensual: number = 0;
  let salario_diario: number = 0;
  let salario_hora: number = 0;

  let horas_dobles: number = 0;
  let horas_extras: number = 0;
  let horas_feriadosobl: number = 0;
  let horas_ordinarias: number = 0;
  let horas_triples: number = 0;

  let horas_dobles_periodo: number = 0;
  let horas_triples_periodo: number = 0;
  let horas_feriadosobl_periodo: number = 0;

  let monto_salario_bruto_periodo: number = 0;

  //let monto_deducciones_asignadas: number = 0;
  let monto_dobles: number = 0;
  let monto_extras: number = 0;
  //let monto_feriadonobl: number = 0;
  let monto_feriadosobl: number = 0;
  let monto_ordinario: number = 0;
  let monto_salario_bruto: number = 0;
  let monto_triple: number = 0;
  let dias_AUS: number = 0;
  //let dias_TRA: number = 0;
  let dias_reales_trabajados = 0;

  //Recorro los empleados semanales
  for (const empleado of empleados) {
    //registro de avance

    //genero un nuevo empleado
    const newDato_Reporte: dato_reporte_type = {
      empleado_idempleado: 0, // Asignar valor numérico por defecto
      codigo_empleado: "", // Cadena vacía como valor predeterminado
      nombre_completo: "", // Cadena vacía como valor predeterminado
      forma_de_pago: "", // Cadena vacía como valor predeterminado
      salario_mensual: 0, // Valor numérico por defecto
      salario_diario: 0, // Valor numérico por defecto
      salario_hora: 0, // Valor numérico por defecto
      tipo_jornada: "", // Cadena vacía como valor predeterminado
      monto_ordinario: 0, // Valor numérico por defecto
      monto_extras: 0, // Valor numérico por defecto
      monto_dobles: 0, // Valor numérico por defecto
      monto_triple: 0, // Valor numérico por defecto
      monto_feriadosobl: 0, // Valor numérico por defecto
      monto_salario_bruto: 0, // Valor numérico por defecto
      horas_ordinarias_totales: 0,
      horas_extras_totales: 0,
      horas_dobles_totales: 0,
      horas_triples_totales: 0,
      horas_feriadosobl_totales: 0,
      registro_pago_periodo: [],
    };

    if (empleado.fecha_salida) {
      dias_reales_trabajados = parseInt(empleado.fecha_salida.split("-")[2]);
    } else {
      dias_reales_trabajados = 30;
    }

    //procesar pago cada empleado
    empleado_idempleado = empleado.idempleado;
    console.log("------------------------------------------------------");
    console.log(empleado.persona.nombre_completo!);

    // guardo el registro del empleado
    newDato_Reporte.empleado_idempleado = empleado.idempleado;
    newDato_Reporte.codigo_empleado = empleado.codigo_empleado;
    newDato_Reporte.nombre_completo = empleado.persona.nombre_completo!;

    // es un empleado mensual => 2
    if (empleado.forma_de_pago == 2) {
      salario_mensual = empleado.salario;
      salario_diario = salario_mensual / 30;
      salario_hora = salario_diario / 8;

      newDato_Reporte.forma_de_pago = "Mensual";
    } else {
      // es un empleado semanal =>1
      salario_mensual = empleado.salario * 8 * 30;
      salario_diario = empleado.salario * 8;
      salario_hora = empleado.salario;

      newDato_Reporte.forma_de_pago = "Semanal";
    }

    newDato_Reporte.salario_mensual = salario_mensual;
    newDato_Reporte.salario_diario = salario_diario;
    newDato_Reporte.salario_hora = salario_hora;

    // tipo_jornada: 1 = Ordinaria 2 = Acumulativa 3 = Parcial Ord.
    tipo_jornada = empleado.tipo_jornada;

    newDato_Reporte.tipo_jornada =
      tipo_jornada == 1
        ? "Ordinaria"
        : tipo_jornada == 2
          ? "Acumulativa"
          : "Parcial Ord";

    //Reinicio valores
    horas_dobles = 0;
    horas_extras = 0;
    //horas_feriadosnobl = 0;
    horas_feriadosobl = 0;
    horas_ordinarias = 0;
    horas_triples = 0;
    monto_ordinario = 0;
    monto_extras = 0;
    monto_feriadosobl = 0;
    monto_dobles = 0;
    monto_triple = 0;
    monto_salario_bruto = 0;
    dias_AUS = 0;

    //Control de cambio de periodo semana

    //obtengo los registros de pago del empleado
    const registro_pago_x_empleado = registroPagosDiarios.filter(
      (value) => value.empleado_idempleado == empleado_idempleado,
    );

    // defino variables para conteo de horas extras x semana de pago
    periodo_semanal_flag = "";
    let dias_periodo: number = 0;
    let horas_extras_periodo: number = 0;
    let horas_ordinarias_periodo: number = 0;

    const new_registro_pago_diario: registro_pago_diario[] = [];

    for (const registro_pago of registro_pago_x_empleado) {
      //guardo el primer periodo

      if (!periodo_semanal_flag) {
        periodo_semanal_flag = registro_pago.periodopago_idperiodopago;
      }

      // esta linea no se corre la primera vez porque no ha cambiado el periodo semanal
      if (periodo_semanal_flag != registro_pago.periodopago_idperiodopago) {
        // Ajusto Horas segun jornada 1:Ordinaria 2:Acumulativa 3:Parcial-Ord
        if (dias_periodo == 7) {
          //trabajo semana completa
          if (tipo_jornada == 2) {
            //jornada acumulativa
            if (horas_ordinarias_periodo + horas_extras_periodo > 48) {
              horas_extras_periodo =
                horas_ordinarias_periodo + horas_extras_periodo - 48;
              horas_ordinarias_periodo = 48;
            } else {
              horas_ordinarias_periodo =
                horas_ordinarias_periodo + horas_extras_periodo;
              horas_extras_periodo = 0;
            }
          } else {
            //jornada normal
            // horas_ordinarias_periodo += horas_ordinarias;
            // horas_extras_periodo += horas_extras;
          }
        } else {
          //semana parcial

          //obtengo el total de horas laboradas de esa semana parcial , para ver si hay que reconocerle horas extras.
          const data_horas: regitro_semanal_type[] = await prisma.$queryRaw`
          SELECT 
              rp.periodopago_idperiodopago, 
              rp.empleado_idempleado, 
              IFNULL(SUM(CASE WHEN c.tipo_pago = 'POD' THEN rp.horas_ordinarias END), 0) AS horas_ord, 
              IFNULL(SUM(CASE WHEN c.tipo_pago = 'POD' THEN rp.horas_extras END), 0) AS horas_ext,    
              IFNULL(SUM(CASE WHEN c.tipo_pago = 'PDB' THEN rp.horas_ordinarias END), 0) AS horas_dobles,  
              IFNULL(SUM(CASE WHEN c.tipo_pago = 'PDB' THEN rp.horas_extras END), 0) AS horas_triples,    
              IFNULL(SUM(CASE WHEN c.tipo_pago = 'FPO' THEN 8 END), 0) AS horas_feriado 
          FROM planillas.RegistoPagos rp 
          INNER JOIN planillas.Calendario c ON DATE(c.fecha) = DATE(rp.fecha) 
          WHERE 
              c.periodo_pago_planilla = ${periodo_semanal_flag} 
              AND rp.idsiglaasistencia = 'TRA' 
              AND rp.empleado_idempleado = ${empleado_idempleado}
          GROUP BY rp.periodopago_idperiodopago, rp.empleado_idempleado`;

          if (data_horas) {
            if (data_horas) {
              if (tipo_jornada == 2) {
                //jornada acumulativa

                /**
                 * En este proceso se calcula si hr ord + hr ext > 48, en ese caso
                 * como es jornada acumulativa, deben de reconocerse las 48horas y el resto
                 * se suman como extras
                 */

                if (data_horas[0].horas_ord + data_horas[0].horas_ext > 48) {
                  // horas_ordinarias_periodo += horas_ordinarias;
                  horas_extras_periodo =
                    data_horas[0].horas_ord + data_horas[0].horas_ext - 48;
                } else {
                  // horas_ordinarias_periodo += horas_ordinarias + horas_extras;
                  horas_extras_periodo = 0;
                }
              } else {
                //jornada normal
                // horas_ordinarias_periodo += horas_ordinarias;
                // horas_extras_periodo += horas_extras;
              }
            }
          }
        }

        console.log("cambio periodo---->", periodo_semanal_flag);
        console.log(
          "dt->",
          dias_periodo,
          " ot->",
          horas_ordinarias_periodo,
          " et->",
          horas_extras_periodo,
        );
        console.log("----------------------");

        const myRegistroPago = [...new_registro_pago_diario];

        monto_salario_bruto_periodo =
          horas_ordinarias_periodo * salario_hora +
          horas_extras_periodo * salario_hora * 1.5 +
          horas_dobles * salario_hora * 2 +
          (horas_triples_periodo * salario_hora * 3 +
            horas_feriadosobl_periodo * salario_hora);

        newDato_Reporte.registro_pago_periodo.push({
          dias_periodo: dias_periodo,
          periodopago_idperiodopago: periodo_semanal_flag,
          horas_ordinarias_periodo: horas_ordinarias_periodo,
          horas_extras_periodo: horas_extras_periodo,
          horas_dobles: horas_dobles_periodo,
          horas_triples: horas_triples_periodo,
          horas_feriadosobl: horas_feriadosobl_periodo,
          monto_salario_bruto_periodo: monto_salario_bruto_periodo,
          registro_pago_diario: myRegistroPago,
        });

        horas_ordinarias = 0;
        horas_extras = 0;
        dias_periodo = 0;

        horas_ordinarias_periodo = 0;
        horas_extras_periodo = 0;
        horas_dobles_periodo = 0;
        horas_triples_periodo = 0;
        horas_feriadosobl_periodo = 0;

        const sizeV = new_registro_pago_diario.length;
        for (let index = 0; index < sizeV; index++) {
          new_registro_pago_diario.pop();
        }

        periodo_semanal_flag = registro_pago.periodopago_idperiodopago;
      }

      // calculo las horas ordinarias y extras en dias ordinarios
      if (registro_pago.idsiglaasistencia == "TRA") {
        //Dia ordinario

        if (registro_pago?.tipo_pago == "POD") {
          horas_ordinarias = registro_pago.horas_ordinarias;
          horas_extras = registro_pago.horas_extras;

          horas_ordinarias_periodo += registro_pago.horas_ordinarias;
          horas_extras_periodo += registro_pago.horas_extras;
        }

        if (registro_pago?.tipo_pago == "PDB") {
          horas_dobles = registro_pago.horas_ordinarias;
          horas_triples = registro_pago.horas_extras;
          horas_dobles_periodo += registro_pago.horas_ordinarias;
          horas_triples_periodo += registro_pago.horas_extras;
        }

        if (registro_pago?.tipo_pago == "FPO") {
          horas_ordinarias = registro_pago.horas_ordinarias;
          horas_extras = registro_pago.horas_extras;

          horas_ordinarias_periodo += registro_pago.horas_ordinarias;
          horas_extras_periodo += registro_pago.horas_extras;

          //Suma las horas del feriado para pago a promedio
          horas_feriadosobl = horas_feriadosobl + 8;
          horas_feriadosobl_periodo += 8;
        }
      } // IF : Dia =TRA

      if (registro_pago.idsiglaasistencia == "EFP") {
        //enfermedad pagada
        horas_ordinarias = 8;
        horas_extras = 0;
        horas_ordinarias_periodo += 8;
      }

      if (empleado.forma_de_pago == 1) {
        // empleado semanal que disfruta un feriado pago obl
        if (registro_pago.idsiglaasistencia == "FER") {
          //dia feriado

          if (registro_pago.tipo_pago == "FPO") {
            //dia feriado de pago obligatorio

            //Suma las horas del feriado para pago a promedio
            horas_feriadosobl = 8;
            horas_feriadosobl_periodo += 8;
          }
        }
      }

      dias_AUS += registro_pago.idsiglaasistencia == "ASP" ? 1 : 0;
      dias_AUS += registro_pago.idsiglaasistencia == "ACC" ? 1 : 0;
      dias_AUS += registro_pago.idsiglaasistencia == "ENF" ? 1 : 0;

      dias_periodo += 1;
      console.log(
        "f->",
        registro_pago.fecha,
        "d->",
        dias_periodo,
        " o->",
        horas_ordinarias,
        " e->",
        horas_extras,
      );

      new_registro_pago_diario.push({
        fecha: registro_pago.fecha,
        hora_inicio: registro_pago.hora_inicio,
        hora_final: registro_pago.hora_final,
        hora_almuerzo: registro_pago.horas_almuerzo,
        horas_ordinarias: horas_ordinarias,
        horas_extras: horas_extras,
        horas_dobles: horas_dobles,
        horas_triples: horas_triples,
        horas_feriadosobl: horas_feriadosobl,
      });

      // reseteo los valores para la siguiente vez
      horas_ordinarias = 0;
      horas_extras = 0;
      horas_dobles = 0;
      horas_triples = 0;
      horas_feriadosobl = 0;
      monto_salario_bruto_periodo = 0;
    } // dejo de recorrer registros diarios de pago
    //---------------------------------------------------------**FIN RECORRIDO DE PERIODOS**-------------------------------//

    // Ajusto Horas segun jornada 1:Ordinaria 2:Acumulativa 3:Parcial-Ord
    if (tipo_jornada == 2) {
      //jornada acumulativa
      if (horas_ordinarias_periodo + horas_extras_periodo > 48) {
        horas_extras_periodo =
          horas_ordinarias_periodo + horas_extras_periodo - 48;
        horas_ordinarias_periodo = 48;
      } else {
        horas_ordinarias_periodo =
          horas_ordinarias_periodo + horas_extras_periodo;
        horas_extras_periodo = 0;
      }
    } else {
      //jornada normal
      // horas_ordinarias_periodo += horas_ordinarias;
      // horas_extras_periodo += horas_extras;
    }
    monto_salario_bruto_periodo =
      horas_ordinarias_periodo * salario_hora +
      horas_extras_periodo * salario_hora * 1.5 +
      horas_dobles * salario_hora * 2 +
      horas_triples_periodo * salario_hora * 3 +
      horas_feriadosobl_periodo * salario_hora;

    newDato_Reporte.registro_pago_periodo.push({
      dias_periodo: dias_periodo,
      periodopago_idperiodopago: periodo_semanal_flag,
      horas_ordinarias_periodo: horas_ordinarias_periodo,
      horas_extras_periodo: horas_extras_periodo,
      horas_dobles: horas_dobles_periodo,
      horas_triples: horas_triples_periodo,
      horas_feriadosobl: horas_feriadosobl_periodo,
      monto_salario_bruto_periodo: monto_salario_bruto_periodo,
      registro_pago_diario: [...new_registro_pago_diario!],
    });

    console.log("cambio periodo---->", periodo_semanal_flag);
    console.log(
      "dt->",
      dias_periodo,
      " ot->",
      horas_ordinarias_periodo,
      " et->",
      horas_extras_periodo,
    );
    console.log("----------------------");

    // Calculo de salario bruto

    const horas_ordinarias_totales =
      newDato_Reporte.registro_pago_periodo.reduce((acc, item) => {
        acc += item.horas_ordinarias_periodo;
        return acc;
      }, 0);

    const horas_extras_totales = newDato_Reporte.registro_pago_periodo.reduce(
      (acc, item) => {
        acc += item.horas_extras_periodo;
        return acc;
      },
      0,
    );

    const horas_dobles_totales = newDato_Reporte.registro_pago_periodo.reduce(
      (acc, item) => {
        acc += item.horas_dobles;
        return acc;
      },
      0,
    );

    const horas_triples_totales = newDato_Reporte.registro_pago_periodo.reduce(
      (acc, item) => {
        acc += item.horas_triples;
        return acc;
      },
      0,
    );

    const horas_feriadosobl_totales =
      newDato_Reporte.registro_pago_periodo.reduce((acc, item) => {
        acc += item.horas_feriadosobl;
        return acc;
      }, 0);

    if (empleado.forma_de_pago == 2) {
      // empleado mensual
      monto_ordinario +=
        salario_diario * dias_reales_trabajados - salario_diario * dias_AUS;
    } else {
      monto_ordinario += salario_hora * horas_ordinarias_totales;
    }

    monto_extras = horas_extras_totales * (salario_hora * 1.5);
    monto_feriadosobl = horas_feriadosobl_totales * salario_hora; //debe ser la hora promedio, CORREGIR
    monto_dobles = horas_dobles_totales * (salario_hora * 2);
    monto_triple = horas_triples_totales * (salario_hora * 3);

    monto_salario_bruto =
      monto_ordinario +
      monto_extras +
      monto_feriadosobl +
      monto_dobles +
      monto_triple;

    console.log("sal-ord:", monto_ordinario);
    console.log("sal-ext:", monto_extras);
    console.log("sal-fer:", monto_feriadosobl);
    console.log("sal-dbl:", monto_dobles);
    console.log("sal-tri:", monto_triple);

    console.log("sal-bruto:", monto_salario_bruto);

    newDato_Reporte.monto_ordinario = monto_ordinario;
    newDato_Reporte.monto_extras = monto_extras;
    newDato_Reporte.monto_dobles = monto_dobles;
    newDato_Reporte.monto_triple = monto_triple;
    newDato_Reporte.monto_feriadosobl = monto_feriadosobl;
    newDato_Reporte.monto_salario_bruto = monto_salario_bruto;
    newDato_Reporte.horas_ordinarias_totales = horas_ordinarias_totales;
    newDato_Reporte.horas_extras_totales = horas_extras_totales;
    newDato_Reporte.horas_dobles_totales = horas_dobles_totales;
    newDato_Reporte.horas_triples_totales = horas_triples_totales;
    newDato_Reporte.horas_feriadosobl_totales = horas_feriadosobl_totales;

    salida_reporte.push(newDato_Reporte);
  } //dejo de recorrer empleado

  return salida_reporte;
};

function obtenerPrimerYUltimoDia(
  mes: number,
  año: number,
): { primerDia: Date; ultimoDia: Date } {
  if (mes < 1 || mes > 12) {
    throw new Error("El número de mes debe estar entre 1 y 12");
  }

  // Crear el primer día del mes
  const primerDia = new Date(año, mes - 1, 1);

  // Crear el último día del mes
  const ultimoDia = new Date(año, mes, 0); // Día 0 del siguiente mes es el último día del mes actual

  return { primerDia, ultimoDia };
}

type liquidacionInput = {
  idempleado: number;
  nombre_completo: string;
  fecha_ingreso: string;
  fecha_salida: string;
  motivo_salida: string;
  tipo_preaviso: string;
  saldo_vacaciones: number;
  salarios: salarios_type[];
};

export const serverAction_getLiquidacion = async (input: liquidacionInput) => {
  try {
    const {
      fecha_ingreso,
      fecha_salida,
      motivo_salida,
      tipo_preaviso,
      saldo_vacaciones,
      salarios,
    } = input;

    // calculo la antiguedad años , meses , dias
    const antiguedad = calcularDiferenciaFechas(fecha_ingreso, fecha_salida);
    // calculo el valor real de antiguedad pej: 1año y 6 meses = 1.5 años
    const antiguedad_calculada =
      antiguedad.years + antiguedad.months / 12 + antiguedad.days / 365;

    // defino variables para meter lo que le toca de extremos laborales
    let diaspreaviso = 0;
    let diascesantia = 0;

    // valores de salida
    let montoCesantia = 0;
    let montoVacaciones = 0;
    let montoPreaviso = 0;
    let montoAguinaldo = 0;

    // obtengo el valor de esos extremos de la tabla extremoslaborales
    const cesantia = await prisma.extremosLaborales.findFirst({
      where: {
        AND: {
          year_min: {
            lte: antiguedad_calculada,
          },
          year_max: {
            gt: antiguedad_calculada,
          },
        },
      },
    });

    // si existen los asigno
    if (cesantia) {
      diascesantia = cesantia.diascesantia;
      diaspreaviso = cesantia.diaspreaviso;
    }

    // obtener el promedio diario salaria, de los salarios que aplican
    const totalSalarios_promedio_salarial = salarios.reduce(
      (acumulador, item) =>
        item.aplica ? (acumulador += item.salario) : (acumulador += 0),
      0,
    ); // 0: Valor inicial

    const cantidadDiasLaborados = salarios.reduce(
      (acumulador, item) =>
        item.aplica ? (acumulador += item.last_day_work) : (acumulador += 0),
      0,
    ); // 0: Valor inicial

    const promedioSalarioDiario =
      totalSalarios_promedio_salarial / cantidadDiasLaborados;

    //obtengo el totalsalarios que aplican para aginaldo
    const totalSalariosAguinando = salarios.reduce(
      (acumulador, item) =>
        item.aplica_aguinaldo
          ? (acumulador += item.salario)
          : (acumulador += 0),
      0,
    ); // 0: Valor inicial

    const promedioAguinaldo = totalSalariosAguinando / 12;

    //pagar siempre vacaciones y aguinaldo
    montoVacaciones = saldo_vacaciones * promedioSalarioDiario;
    montoAguinaldo = promedioAguinaldo;

    //pagar cesantia
    if (motivo_salida === "1" || motivo_salida === "5") {
      montoCesantia = diascesantia * promedioSalarioDiario;
    }

    //pagar preaviso
    if (tipo_preaviso === "1") {
      montoPreaviso = diaspreaviso * promedioSalarioDiario;
    }

    return {
      antiguedad,
      antiguedad_calculada,
      diascesantia,
      diaspreaviso,
      promedioSalarioDiario,
      montoCesantia,
      montoPreaviso,
      montoVacaciones,
      montoAguinaldo,
      montoTotal:
        montoCesantia + montoPreaviso + montoVacaciones + montoAguinaldo,
    };
  } catch (err) {
    console.log(err);
  }
};

export const getEmpleado = async (id: number) => {
  try {
    const empleado = await prisma.empleado.findUnique({
      where: {
        idempleado: id,
      },
      include: {
        persona: true,
      },
    });
    return empleado;
  } catch (err) {
    console.log(err);
  }
};

// Obtener los períodos de pago disponibles para el registro de planilla.
export async function serverAction_getPeriodosPago() {
  try {
    const periodosPago = await prisma.periodoPago.findMany({
      orderBy: {
        fechainicio: "desc",
      },
    });

    return periodosPago;
  } catch (error) {
    console.error("Error al obtener los períodos de pago:", error);
    return [];
  }
}