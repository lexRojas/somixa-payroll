"use server";

import { Prisma, PrismaClient } from "@prisma/client";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

const prisma = new PrismaClient();

export type PeriodoPagoFiltro = {
  idperiodopago: string;
  fechainicio: string;
  fechafinal: string;
  abierto: boolean;
};

export type RegistroHoras = {
  empleado_idempleado: number;
  codigo_empleado: string;
  nombre_completo: string;
  fecha_ingreso: string;
  fecha_salida: string | null;
  activo: boolean;
  d1: number;
  d2: number;
  d3: number;
  d4: number;
  d5: number;
  d6: number;
  d7: number;
  d8: number;
  d9: number;
  d10: number;
  d11: number;
  d12: number;
  d13: number;
  d14: number;
  d15: number;
  d16: number;
  d17: number;
  d18: number;
  d19: number;
  d20: number;
  d21: number;
  d22: number;
  d23: number;
  d24: number;
  d25: number;
  d26: number;
  d27: number;
  d28: number;
  d29: number;
  d30: number;
  d31: number;
  total_horas: number;
};

export async function getPeriodosPago(): Promise<PeriodoPagoFiltro[]> {
  try {
    return await prisma.periodoPago.findMany({
      select: {
        idperiodopago: true,
        fechainicio: true,
        fechafinal: true,
        abierto: true,
      },
      orderBy: {
        fechainicio: "asc",
      },
    });
  } catch (error) {
    console.error("Error obteniendo periodos de pago:", error);
    return [];
  }
}

export async function getHorasLaboradas(
  mes: number,
  año: number,
  periodoPago: string = "",
  fechaInicio: string = "",
  fechaFinal: string = ""
) {
  try {
    const filtros: Prisma.Sql[] = [
      Prisma.sql`MONTH(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = ${mes}`,
      Prisma.sql`YEAR(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = ${año}`,
    ];

    // Estos filtros SOLO se aplican cuando el valor es diferente de vacío.
    if (periodoPago.trim() !== "") {
      filtros.push(
        Prisma.sql`rp.periodopago_idperiodopago = ${periodoPago.trim()}`
      );
    }

    if (fechaInicio.trim() !== "") {
      filtros.push(
        Prisma.sql`STR_TO_DATE(rp.fecha, '%Y-%m-%d') >= STR_TO_DATE(${fechaInicio.trim()}, '%Y-%m-%d')`
      );
    }

    if (fechaFinal.trim() !== "") {
      filtros.push(
        Prisma.sql`STR_TO_DATE(rp.fecha, '%Y-%m-%d') <= STR_TO_DATE(${fechaFinal.trim()}, '%Y-%m-%d')`
      );
    }

    const where = Prisma.join(filtros, " AND ");

    const query: RegistroHoras[] = await prisma.$queryRaw`
      SELECT
        rp.empleado_idempleado,
        e.codigo_empleado,
        p.nombre_completo,
        e.fecha_ingreso,
        e.fecha_salida,
        e.activo,

        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 1  AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d1,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 2  AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d2,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 3  AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d3,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 4  AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d4,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 5  AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d5,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 6  AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d6,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 7  AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d7,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 8  AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d8,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 9  AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d9,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 10 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d10,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 11 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d11,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 12 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d12,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 13 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d13,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 14 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d14,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 15 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d15,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 16 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d16,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 17 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d17,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 18 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d18,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 19 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d19,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 20 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d20,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 21 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d21,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 22 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d22,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 23 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d23,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 24 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d24,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 25 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d25,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 26 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d26,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 27 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d27,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 28 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d28,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 29 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d29,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 30 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d30,
        SUM(CASE WHEN DAY(STR_TO_DATE(rp.fecha, '%Y-%m-%d')) = 31 AND rp.idsiglaasistencia IN ('TRA','FER') THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0) ELSE 0 END) AS d31,

        SUM(
          CASE
            WHEN rp.idsiglaasistencia IN ('TRA','FER')
            THEN COALESCE(rp.horas_ordinarias, 0) + COALESCE(rp.horas_extras, 0)
            ELSE 0
          END
        ) AS total_horas

      FROM planillas.RegistoPagos rp
      JOIN planillas.Empleado e
        ON e.idempleado = rp.empleado_idempleado
      JOIN planillas.Persona p
        ON p.idpersona = e.persona_idpersona
      WHERE ${where}
      GROUP BY
        rp.empleado_idempleado,
        e.codigo_empleado,
        p.nombre_completo,
        e.fecha_ingreso,
        e.fecha_salida,
        e.activo
      ORDER BY e.codigo_empleado
    `;

    return { succesfull: true as const, data: query };
  } catch (error) {
    if (error instanceof PrismaClientKnownRequestError) {
      return { succesfull: false as const, error };
    }

    return {
      succesfull: false as const,
      error: "Error desconocido: " + String(error),
    };
  }
}
