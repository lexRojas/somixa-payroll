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
