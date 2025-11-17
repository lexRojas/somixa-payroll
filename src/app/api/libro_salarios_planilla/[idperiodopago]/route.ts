"use server";


import prisma from "@/app/lib/prisma";
import { NextResponse } from "next/server";

// Manejar solicitudes GET

export async function GET(
  request: Request,
  {
    params,
  }: { params: Promise<{ idperiodopago: string; idempleado: number }> },
): Promise<NextResponse> {
  try {
    const { idperiodopago } = await params;
    const data = await prisma.libroSalarios.findMany({
      where: {
        periodopago_idperiodopago: idperiodopago,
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
