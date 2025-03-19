"use server";

import prisma from "@/app/lib/prisma";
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
