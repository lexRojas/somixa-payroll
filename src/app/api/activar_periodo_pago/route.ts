"use server";

import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`
import { PeriodoPago } from "@prisma/client";

export async function PUT(request: Request): Promise<NextResponse> {
  try {
    const body: PeriodoPago = await request.json();

    const newBody = { ...body, abierto: true };

    // Actualizar la persona

    const periodoAcivoAnterior = await prisma.periodoPago.findFirst({
      where: { abierto: true },
    });

    const newPeriodoDesactivar = { ...periodoAcivoAnterior, abierto: false };

    await prisma.periodoPago.update({
      where: { idperiodopago: newPeriodoDesactivar.idperiodopago },
      data: newPeriodoDesactivar, // Actualiza con los datos proporcionados en el cuerpo
    });

    const data = await prisma.periodoPago.update({
      where: { idperiodopago: body.idperiodopago },
      data: newBody, // Actualiza con los datos proporcionados en el cuerpo
    });

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: error },
      { status: 404 }, // Not Found
    );
  }
}
