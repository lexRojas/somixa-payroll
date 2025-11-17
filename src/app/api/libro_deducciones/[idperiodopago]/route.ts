"use server";

import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ idperiodopago: string }> },
): Promise<NextResponse> {
  try {
    const { idperiodopago } = await params;

    if (!idperiodopago) {
      return NextResponse.json({ error: "Faltan ID" }, { status: 400 });
    }
    const data = await prisma.libroDeducciones.deleteMany({
      where: { periodopago_idperiodopago: idperiodopago },
    });

    return NextResponse.json(data, { status: 200 });
  } catch (e) {
    console.error({ mensaje: "Error en el servidor:" + e });
    return NextResponse.json({ error: "Error ->" + e }, { status: 500 });
  }
}
