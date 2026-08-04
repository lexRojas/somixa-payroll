"use server";

import prisma from "@/app/lib/prisma";
import { NextResponse } from "next/server";

// Manejar solicitudes GET

export async function GET(
  request: Request,
  {
    params,
  }: { params: Promise<{ idperiodopago: string; idempleado: string }> },
): Promise<NextResponse> {
  try {
    const { idperiodopago, idempleado } = await params;

    console.log(idperiodopago);
    console.log(idempleado);

    const data = await prisma.libroSalarios.findFirst({
      where: {
        periodopago_idperiodopago: idperiodopago,
        empleado_idempleado: Number(idempleado.toString()),
      },
      include: {
        empleado: {
          include: { persona: true, proyecto: true, puesto: true },
        },
        LibroDeducciones: true,
      },
    });
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error({ error: "Error al obtener empleados:" + error });
    return NextResponse.json(
      { error: "Error al obtener los empleados" },
      { status: 500 },
    );
  }
}
