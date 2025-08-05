"use server";

import { PrismaClient } from "@prisma/client";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

const prisma = new PrismaClient();

export type RegistroPago = {
  idregistropagos: number;
  codigo_empleado: string;
  nombre_completo: string;
  fecha_ingreso: string; // o Date si lo conviertes
  fecha_salida: string | null; // puede ser null si el empleado aún está activo
  periodopago_idperiodopago: number;
  d1: string;
  d2: string;
  d3: string;
  d4: string;
  d5: string;
  d6: string;
  d7: string;
  d8: string;
  d9: string;
  d10: string;
  d11: string;
  d12: string;
  d13: string;
  d14: string;
  d15: string;
  d16: string;
  d17: string;
  d18: string;
  d19: string;
  d20: string;
  d21: string;
  d22: string;
  d23: string;
  d24: string;
  d25: string;
  d26: string;
  d27: string;
  d28: string;
  d29: string;
  d30: string;
  d31: string;
  count_TRA: number;
};

export async function getAsistencia(mes: number, año: number) {
  try {
    const query: RegistroPago[] = await prisma.$queryRaw`SELECT
    rp.empleado_idempleado,
    e.codigo_empleado,
    p.nombre_completo,
    e.fecha_ingreso,
    e.fecha_salida,
    -- Crear una columna para cada día del mes
    MAX(CASE WHEN DAY(rp.fecha) = 1 THEN rp.idsiglaasistencia END) AS d1,
    MAX(CASE WHEN DAY(rp.fecha) = 2 THEN rp.idsiglaasistencia END) AS d2,
    MAX(CASE WHEN DAY(rp.fecha) = 3 THEN rp.idsiglaasistencia END) AS d3,
    MAX(CASE WHEN DAY(rp.fecha) = 4 THEN rp.idsiglaasistencia END) AS d4,
    MAX(CASE WHEN DAY(rp.fecha) = 5 THEN rp.idsiglaasistencia END) AS d5,
    MAX(CASE WHEN DAY(rp.fecha) = 6 THEN rp.idsiglaasistencia END) AS d6,
    MAX(CASE WHEN DAY(rp.fecha) = 7 THEN rp.idsiglaasistencia END) AS d7,
    MAX(CASE WHEN DAY(rp.fecha) = 8 THEN rp.idsiglaasistencia END) AS d8,
    MAX(CASE WHEN DAY(rp.fecha) = 9 THEN rp.idsiglaasistencia END) AS d9,
    MAX(CASE WHEN DAY(rp.fecha) = 10 THEN rp.idsiglaasistencia END) AS d10,
    MAX(CASE WHEN DAY(rp.fecha) = 11 THEN rp.idsiglaasistencia END) AS d11,
    MAX(CASE WHEN DAY(rp.fecha) = 12 THEN rp.idsiglaasistencia END) AS d12,
    MAX(CASE WHEN DAY(rp.fecha) = 13 THEN rp.idsiglaasistencia END) AS d13,
    MAX(CASE WHEN DAY(rp.fecha) = 14 THEN rp.idsiglaasistencia END) AS d14,
    MAX(CASE WHEN DAY(rp.fecha) = 15 THEN rp.idsiglaasistencia END) AS d15,
    MAX(CASE WHEN DAY(rp.fecha) = 16 THEN rp.idsiglaasistencia END) AS d16,
    MAX(CASE WHEN DAY(rp.fecha) = 17 THEN rp.idsiglaasistencia END) AS d17,
    MAX(CASE WHEN DAY(rp.fecha) = 18 THEN rp.idsiglaasistencia END) AS d18,
    MAX(CASE WHEN DAY(rp.fecha) = 19 THEN rp.idsiglaasistencia END) AS d19,
    MAX(CASE WHEN DAY(rp.fecha) = 20 THEN rp.idsiglaasistencia END) AS d20,
    MAX(CASE WHEN DAY(rp.fecha) = 21 THEN rp.idsiglaasistencia END) AS d21,
    MAX(CASE WHEN DAY(rp.fecha) = 22 THEN rp.idsiglaasistencia END) AS d22,
    MAX(CASE WHEN DAY(rp.fecha) = 23 THEN rp.idsiglaasistencia END) AS d23,
    MAX(CASE WHEN DAY(rp.fecha) = 24 THEN rp.idsiglaasistencia END) AS d24,
    MAX(CASE WHEN DAY(rp.fecha) = 25 THEN rp.idsiglaasistencia END) AS d25,
    MAX(CASE WHEN DAY(rp.fecha) = 26 THEN rp.idsiglaasistencia END) AS d26,
    MAX(CASE WHEN DAY(rp.fecha) = 27 THEN rp.idsiglaasistencia END) AS d27,
    MAX(CASE WHEN DAY(rp.fecha) = 28 THEN rp.idsiglaasistencia END) AS d28,
    MAX(CASE WHEN DAY(rp.fecha) = 29 THEN rp.idsiglaasistencia END) AS d29,
    MAX(CASE WHEN DAY(rp.fecha) = 30 THEN rp.idsiglaasistencia END) AS d30,
    MAX(CASE WHEN DAY(rp.fecha) = 31 THEN rp.idsiglaasistencia END) AS d31,
    tra.count_TRA
FROM planillas.RegistoPagos rp
JOIN planillas.Empleado e ON e.idempleado = rp.empleado_idempleado
JOIN planillas.Persona p ON p.idpersona = e.persona_idpersona
JOIN (
		SELECT 	empleado_idempleado, 
				COUNT(*) AS count_TRA 
		from planillas.RegistoPagos 
		where month(fecha)=${mes}  and year(fecha)=${año} and idsiglaasistencia = 'TRA'
		group by empleado_idempleado 
	) tra on rp.empleado_idempleado  = tra.empleado_idempleado   
WHERE month(rp.fecha)=${mes}  and year(rp.fecha)=${año}
group by     rp.empleado_idempleado,
    e.codigo_empleado,
    p.nombre_completo,
    e.fecha_ingreso,
    e.fecha_salida,
    tra.count_TRA
   order by p.nombre_completo
    
`;

    return { succesfull: true, data: query };
  } catch (error) {
    if (error instanceof PrismaClientKnownRequestError) {
      return { error: error };
    } else {
      return { error: "Error desconocido" + error };
    }
  } finally {
    prisma.$disconnect();
  }
}
