"use server";

import prisma from "@/app/lib/prisma";
import { RegistoPagos } from "@prisma/client";
import { obtenerUsuarioSesion } from "@/app/lib/auth/session";
import { obtenerConfiguracionVigente } from "@/app/lib/services/configuracionSistema";

type DataTable_type = {
  empleado_idempleado: number;
  codigo_empleado: string;
  periodopago_idperiodopago: string;
  salario_hora: number;
  salario_mensual: number;
  nombre_completo: string;
  horas_dobles: number;
  horas_extras: number;
  horas_feriadosnobl: number;
  horas_feriadosobl: number;
  horas_ordinarias: number;
  horas_triples: number;
  monto_deducciones_ley: number;
  monto_deducciones_prestamos: number;
  monto_dobles: number;
  monto_extras: number;
  monto_feriadosobl: number;
  monto_ordinario: number;
  monto_salario_bruto: number;
  monto_salario_neto: number;
  monto_triple: number;
  dias_TRA: number;
  dias_AUS: number;
  dias_DES: number;
  dias_FER: number;
  dias_VAC: number;
};

type regitro_semanal_type = {
  periodopago_idperiodopago: string;
  empleado_idempleado: number;
  horas_ord: number;
  horas_ext: number;
  horas_dobles: number;
  horas_triples: number;
  horas_feriado: number;
};

export const procesarPlanilla = async (
  periodoCCSS_year: number,
  periodoCCSS_month: number,
) => {
  // Cargar informacion necesaria

  if (!(await obtenerUsuarioSesion())) {
    return { dataTable: [], error: "Sesión no válida." };
  }

  let configuracion;
  try {
    configuracion = await obtenerConfiguracionVigente();
  } catch {
    return {
      dataTable: [],
      error: "Falta una configuración vigente y válida del sistema.",
    };
  }

  const { primerDia, ultimoDia } = obtenerPrimerYUltimoDia(
    periodoCCSS_month,
    periodoCCSS_year,
  );

  const dataTable: DataTable_type[] = [];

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
  let codigo_empleado: string = "";
  let periodopago_idperiodopago: string;
  let periodo_semanal_flag: string; //bandera que indica cuando cambia la semana de pago

  let salario_mensual: number = 0;
  let salario_diario: number = 0;
  let salario_hora: number = 0;

  let nombre_completo: string;
  //let idlibrosalarios: number = 0;
  let horas_dobles: number = 0;
  let horas_extras: number = 0;
  //let horas_feriadosnobl: number = 0;
  let horas_feriadosobl: number = 0;
  let horas_ordinarias: number = 0;
  let horas_triples: number = 0;
  //let monto_deducciones_asignadas: number = 0;
  let monto_deducciones_ley: number = 0;
  let monto_deducciones_prestamos: number = 0;
  let monto_dobles: number = 0;
  let monto_extras: number = 0;
  //let monto_feriadonobl: number = 0;
  let monto_feriadosobl: number = 0;
  let monto_ordinario: number = 0;
  let monto_salario_bruto: number = 0;
  let monto_salario_neto: number = 0;
  let monto_triple: number = 0;
  let dias_AUS: number = 0;
  let dias_DES: number = 0;
  let dias_FER: number = 0;
  //let dias_TRA: number = 0;
  let dias_VAC: number = 0;
  let dias_reales_trabajados = 0;

  //Recorro los empleados semanales
  for (const empleado of empleados) {
    //registro de avance

    if (empleado.fecha_salida) {
      dias_reales_trabajados = parseInt(empleado.fecha_salida.split("-")[2]);
    } else {
      dias_reales_trabajados = 30;
    }

    //procesar pago cada empleado
    empleado_idempleado = empleado.idempleado;
    periodopago_idperiodopago = periodoCCSS;
    nombre_completo = empleado.persona.nombre_completo!;
    console.log("------------------------------------------------------");
    console.log(empleado.persona.nombre_completo!);
    codigo_empleado = empleado.codigo_empleado;

    // es un empleado mensual => 2
    if (empleado.forma_de_pago == 2) {
      salario_mensual = empleado.salario;
      salario_diario = salario_mensual / 30;
      salario_hora = salario_diario / 8;
    } else {
      // es un empleado semanal =>1
      salario_mensual = empleado.salario * 8 * 30;
      salario_diario = empleado.salario * 8;
      salario_hora = empleado.salario;
    }

    // tipo_jornada: 1 = Ordinaria 2 = Acumulativa 3 = Parcial Ord.
    tipo_jornada = empleado.tipo_jornada;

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
    monto_deducciones_ley = 0;
    monto_deducciones_prestamos = 0;
    monto_salario_neto = 0;
    dias_AUS = 0;
    dias_DES = 0;
    dias_FER = 0;
    //dias_TRA = 0;
    dias_VAC = 0;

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
            if (horas_ordinarias + horas_extras > 48) {
              horas_extras_periodo += horas_ordinarias + horas_extras - 48;
              horas_ordinarias_periodo += 48;
            } else {
              horas_ordinarias_periodo += horas_ordinarias + horas_extras;
              horas_extras_periodo += 0;
            }
          } else {
            //jornada normal
            horas_ordinarias_periodo += horas_ordinarias;
            horas_extras_periodo += horas_extras;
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
              IFNULL(SUM(CASE WHEN c.tipo_pago = 'FPO' THEN ${configuracion.horasFeriado} END), 0) AS horas_feriado
          FROM planillas.RegistoPagos rp 
          INNER JOIN planillas.Calendario c ON DATE(c.fecha) = DATE(rp.fecha) 
          WHERE 
              c.periodo_pago_planilla = ${periodo_semanal_flag} 
              AND rp.idsiglaasistencia = 'TRA' 
              AND rp.empleado_idempleado = ${empleado_idempleado}
          GROUP BY rp.periodopago_idperiodopago, rp.empleado_idempleado`;

          if (data_horas && data_horas.length > 0) {
            if (data_horas) {
              if (tipo_jornada == 2) {
                //jornada acumulativa

                /**
                 * En este proceso se calcula si hr ord + hr ext > 48, en ese caso
                 * como es jornada acumulativa, deben de reconocerse las 48horas y el resto
                 * se suman como extras
                 */

                if (data_horas[0].horas_ord + data_horas[0].horas_ext > 48) {
                  horas_ordinarias_periodo += horas_ordinarias;
                  horas_extras_periodo +=
                    data_horas[0].horas_ord + data_horas[0].horas_ext - 48;
                } else {
                  horas_ordinarias_periodo += horas_ordinarias + horas_extras;
                  horas_extras_periodo = 0;
                }
              } else {
                //jornada normal
                horas_ordinarias_periodo += horas_ordinarias;
                horas_extras_periodo += horas_extras;
              }
            }
          }
        }

        console.log("cambio periodo---->", periodo_semanal_flag);
        console.log(
          "dt-cambio-p->",
          dias_periodo,
          " ot-cambio-p->",
          horas_ordinarias_periodo,
          " et-cambio-p->",
          horas_extras_periodo,
        );
        console.log("----------------------");

        horas_ordinarias = 0;
        horas_extras = 0;
        dias_periodo = 0;

        periodo_semanal_flag = registro_pago.periodopago_idperiodopago;
      }

      // calculo las horas ordinarias y extras en dias ordinarios
      if (registro_pago.idsiglaasistencia == "TRA") {
        //Dia ordinario

        if (registro_pago?.tipo_pago == "POD") {
          horas_ordinarias = horas_ordinarias + registro_pago.horas_ordinarias;
          horas_extras = horas_extras + registro_pago.horas_extras;
        }

        if (registro_pago?.tipo_pago == "PDB") {
          horas_dobles = horas_dobles + registro_pago.horas_ordinarias;
          horas_triples = horas_triples + registro_pago.horas_extras;
        }

        if (registro_pago?.tipo_pago == "FPO") {
          horas_ordinarias = horas_ordinarias + registro_pago.horas_ordinarias;
          horas_extras = horas_extras + registro_pago.horas_extras;

          //Suma las horas del feriado para pago a promedio
          horas_feriadosobl = horas_feriadosobl + configuracion.horasFeriado;
        }
      } // IF : Dia =TRA

      if (registro_pago.idsiglaasistencia == "EFP") {
        //enfermedad pagada
        horas_ordinarias += 8;
        horas_extras += 0;
      }

      if (empleado.forma_de_pago == 1) {
        // empleado semanal que disfruta un feriado pago obl
        if (registro_pago.idsiglaasistencia == "FER") {
          //dia feriado

          if (registro_pago.tipo_pago == "FPO") {
            //dia feriado de pago obligatorio

            //Suma las horas del feriado para pago a promedio
            horas_feriadosobl = horas_feriadosobl + configuracion.horasFeriado;
          }
        }
      }

      dias_DES += registro_pago.idsiglaasistencia == "DES" ? 1 : 0;

      dias_AUS += registro_pago.idsiglaasistencia == "ASP" ? 1 : 0;
      dias_AUS += registro_pago.idsiglaasistencia == "ACC" ? 1 : 0;
      dias_AUS += registro_pago.idsiglaasistencia == "ENF" ? 1 : 0;

      dias_VAC += registro_pago.idsiglaasistencia == "VAC" ? 1 : 0;
      dias_FER += registro_pago.idsiglaasistencia == "FER" ? 1 : 0;

      dias_periodo += 1;
      console.log(
        "f->",
        registro_pago.fecha,
        "d-int semana->",
        dias_periodo,
        " o-int semana->",
        horas_ordinarias,
        " e-int semana->",
        horas_extras,
      );
    } // dejo de recorrer registros diarios de pago

    // Ajusto Horas segun jornada 1:Ordinaria 2:Acumulativa 3:Parcial-Ord
    if (tipo_jornada == 2) {
      if (horas_ordinarias + horas_extras > 48) {
        horas_extras_periodo += horas_ordinarias + horas_extras - 48;
        horas_ordinarias_periodo += 48;
      } else {
        horas_ordinarias_periodo += horas_ordinarias + horas_extras;
        horas_extras_periodo += 0;
      }
    } else {
      //jornada normal
      horas_ordinarias_periodo += horas_ordinarias;
      horas_extras_periodo += horas_extras;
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

    // Calculo de salario bruto

    if (empleado.forma_de_pago == 2) {
      // empleado mensual
      monto_ordinario +=
        salario_diario * dias_reales_trabajados - salario_diario * dias_AUS;
    } else {
      monto_ordinario += salario_hora * horas_ordinarias_periodo;
    }

    monto_extras = horas_extras_periodo * (salario_hora * configuracion.factorHorasExtras);
    monto_feriadosobl = horas_feriadosobl * salario_hora; //debe ser la hora promedio, CORREGIR
    monto_dobles = horas_dobles * (salario_hora * configuracion.factorHorasDobles);
    monto_triple = horas_triples * (salario_hora * configuracion.factorHorasTriples);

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

    const newDataTable: DataTable_type = {
      empleado_idempleado: empleado_idempleado,
      codigo_empleado: codigo_empleado,
      periodopago_idperiodopago: periodopago_idperiodopago,
      salario_hora: 0,
      salario_mensual: salario_mensual,
      nombre_completo: nombre_completo,
      horas_dobles: horas_dobles,
      horas_extras: horas_extras_periodo,
      horas_feriadosnobl: 0,
      horas_feriadosobl: horas_feriadosobl,
      horas_ordinarias: horas_ordinarias_periodo,
      horas_triples: horas_triples,
      monto_deducciones_ley: monto_deducciones_ley,
      monto_deducciones_prestamos: monto_deducciones_prestamos,
      monto_dobles: monto_dobles,
      monto_extras: monto_extras,
      monto_feriadosobl: monto_feriadosobl,
      monto_ordinario: monto_ordinario,
      monto_salario_bruto: monto_salario_bruto,
      monto_salario_neto: monto_salario_neto,
      monto_triple: monto_triple,
      dias_TRA: dias_reales_trabajados - dias_AUS,
      dias_AUS: dias_AUS,
      dias_DES: dias_DES,
      dias_FER: dias_FER,
      dias_VAC: dias_VAC,
    };

    dataTable.push(newDataTable);

    //Construyo el set de datos para guardar en LibroSalario ->
    await prisma.libroSalariosCCSS.create({
      data: {
        horas_dobles: horas_dobles,
        horas_extras: horas_extras_periodo,
        horas_feriadosnobl: 0,
        horas_feriadosobl: horas_feriadosobl,
        horas_ordinarias: horas_ordinarias,
        horas_triples: horas_triples,
        monto_deducciones_asignadas: 0,
        monto_deducciones_ley: 0,
        monto_deducciones_prestamos: 0,
        monto_dobles: monto_dobles,
        monto_extras: monto_extras,
        monto_feriadonobl: 0,
        monto_feriadosobl: monto_feriadosobl,
        monto_ordinario: monto_ordinario,
        monto_salario_bruto: monto_salario_bruto,
        monto_salario_neto: 0,
        monto_triple: monto_triple,
        empleado_idempleado: empleado_idempleado,
        periodopago_idperiodopago: periodopago_idperiodopago,
        dias_AUS: dias_AUS,
        dias_DES: dias_DES,
        dias_FER: dias_FER,
        dias_TRA: 30 - dias_AUS,
        dias_VAC: dias_VAC,
        configuracion_version_id: configuracion.versionId,
      },
    });
  } //dejo de recorrer empleado

  return { dataTable };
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

export const verPlanilla = async (
  periodoCCSS_year: number,
  periodoCCSS_month: number,
): Promise<DataTable_type[]> => {
  // Cargar informacion necesaria

  if (!(await obtenerUsuarioSesion())) return [];

  const periodoCCSS = `P${periodoCCSS_year}-${periodoCCSS_month.toString().padStart(2, "0")}`;

  const datos = await prisma.libroSalariosCCSS.findMany({
    where: { periodopago_idperiodopago: periodoCCSS },
    orderBy: { empleado_idempleado: "asc" },
    include: {
      empleado: {
        include: {
          persona: true,
        },
      },
    },
  });

  if (!datos) return [];

  const dataTable: DataTable_type[] = datos.map((value) => {
    return {
      empleado_idempleado: value.empleado_idempleado,
      codigo_empleado: value.empleado.codigo_empleado,
      periodopago_idperiodopago: value.periodopago_idperiodopago,
      salario_hora: value.empleado.salario,
      salario_mensual: value.empleado.salario,
      nombre_completo: value.empleado.persona.nombre_completo,
      horas_dobles: value.horas_dobles,
      horas_extras: value.horas_extras,
      horas_feriadosnobl: 0,
      horas_feriadosobl: value.horas_feriadosobl,
      horas_ordinarias: value.horas_ordinarias,
      horas_triples: value.horas_triples,
      monto_deducciones_ley: 0,
      monto_deducciones_prestamos: 0,
      monto_dobles: value.monto_dobles,
      monto_extras: value.monto_extras,
      monto_feriadosobl: value.monto_feriadosobl,
      monto_ordinario: value.monto_ordinario,
      monto_salario_bruto: value.monto_salario_bruto,
      monto_salario_neto: value.monto_salario_neto,
      monto_triple: value.monto_triple,
      dias_TRA: value.dias_TRA,
      dias_AUS: value.dias_AUS,
      dias_DES: value.dias_DES,
      dias_FER: value.dias_FER,
      dias_VAC: value.dias_VAC,
    };
  });

  return dataTable;
};
