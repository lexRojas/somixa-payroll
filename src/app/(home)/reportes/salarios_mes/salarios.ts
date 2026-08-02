"use server";

import { PrismaClient, Prisma } from "@prisma/client";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

/**
 * Evita crear múltiples conexiones de Prisma durante el desarrollo
 * cuando Next.js realiza recargas automáticas.
 */
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export type SalarioAnualEmpleado = {
  idempleado: number;
  cedula: string;
  nombre_completo: string;

  salario_mes_1: number;
  salario_mes_2: number;
  salario_mes_3: number;
  salario_mes_4: number;
  salario_mes_5: number;
  salario_mes_6: number;
  salario_mes_7: number;
  salario_mes_8: number;
  salario_mes_9: number;
  salario_mes_10: number;
  salario_mes_11: number;
  salario_mes_12: number;

  total_salarios: number;
};

export type ResultadoSalariosAnuales =
  | {
      successful: true;
      data: SalarioAnualEmpleado[];
    }
  | {
      successful: false;
      error: string;
    };

/**
 * Obtiene los salarios mensuales registrados ante la CCSS.
 *
 * @param año Año que se desea consultar.
 * @param activo true para empleados activos y false para inactivos.
 */
export async function getSalariosAnuales(
  año: number,
  activo: boolean,
): Promise<ResultadoSalariosAnuales> {
  try {
    if (!Number.isInteger(año) || año < 1900 || año > 2100) {
      return {
        successful: false,
        error: "El año indicado no es válido.",
      };
    }

    const salarios = await prisma.$queryRaw<SalarioAnualEmpleado[]>(
      Prisma.sql`
        SELECT
          e.idempleado,
          p.idpersona AS cedula,
          p.nombre_completo,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-01')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_1,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-02')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_2,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-03')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_3,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-04')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_4,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-05')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_5,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-06')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_6,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-07')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_7,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-08')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_8,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-09')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_9,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-10')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_10,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-11')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_11,

          COALESCE(
            SUM(
              CASE
                WHEN lsc.periodopago_idperiodopago =
                  CONCAT('P', ${año}, '-12')
                THEN lsc.monto_salario_bruto
                ELSE 0
              END
            ),
            0
          ) AS salario_mes_12,

          COALESCE(
            SUM(lsc.monto_salario_bruto),
            0
          ) AS total_salarios

        FROM planillas.Empleado e

        INNER JOIN planillas.Persona p
          ON p.idpersona = e.persona_idpersona

        LEFT JOIN planillas.LibroSalariosCCSS lsc
          ON lsc.empleado_idempleado = e.idempleado
          AND lsc.periodopago_idperiodopago LIKE
            CONCAT('P', ${año}, '-%')

        WHERE e.activo = ${activo}

        GROUP BY
          e.idempleado,
          p.idpersona,
          p.nombre_completo

        ORDER BY
          p.nombre_completo ASC
      `,
    );

    const data: SalarioAnualEmpleado[] = salarios.map((empleado) => ({
      idempleado: Number(empleado.idempleado),
      cedula: String(empleado.cedula ?? ""),
      nombre_completo: String(empleado.nombre_completo ?? ""),
      salario_mes_1: Number(empleado.salario_mes_1 ?? 0),
      salario_mes_2: Number(empleado.salario_mes_2 ?? 0),
      salario_mes_3: Number(empleado.salario_mes_3 ?? 0),
      salario_mes_4: Number(empleado.salario_mes_4 ?? 0),
      salario_mes_5: Number(empleado.salario_mes_5 ?? 0),
      salario_mes_6: Number(empleado.salario_mes_6 ?? 0),
      salario_mes_7: Number(empleado.salario_mes_7 ?? 0),
      salario_mes_8: Number(empleado.salario_mes_8 ?? 0),
      salario_mes_9: Number(empleado.salario_mes_9 ?? 0),
      salario_mes_10: Number(empleado.salario_mes_10 ?? 0),
      salario_mes_11: Number(empleado.salario_mes_11 ?? 0),
      salario_mes_12: Number(empleado.salario_mes_12 ?? 0),
      total_salarios: Number(empleado.total_salarios ?? 0),
    }));

    return {
      successful: true,
      data,
    };
  } catch (error: unknown) {
    console.error("Error al consultar salarios anuales:", error);

    if (error instanceof PrismaClientKnownRequestError) {
      return {
        successful: false,
        error: `Error de Prisma ${error.code}: ${error.message}`,
      };
    }

    return {
      successful: false,
      error:
        error instanceof Error
          ? error.message
          : "Ocurrió un error desconocido al consultar los salarios.",
    };
  }
}
