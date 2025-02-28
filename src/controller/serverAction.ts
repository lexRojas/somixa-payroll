"use server";

import prisma from "@/app/lib/prisma";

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
