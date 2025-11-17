"use server";

import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";
import { Prisma } from "@prisma/client";

export async function GET() {
  try {
    const data = await prisma.calendario.findMany();

    return NextResponse.json(data, { status: 200 });
  } catch (e) {
    console.error({ mensaje: "Error en el servidor:" + e });
    return NextResponse.json({ error: "Error ->" + e }, { status: 500 });
  }
}

// Manejar solicitudes PUT
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fecha,
      p_ano,
      p_mes,
      p_quincena,
      periodo_pago_planilla,
      semana,
      tipo_pago,
    } = body;

    // Actualizar la persona

    const data = await prisma.calendario.create({
      data: {
        fecha,
        p_ano,
        p_mes,
        p_quincena,
        periodo_pago_planilla,
        semana,
        tipo_pago,
      }, // Actualiza con los datos proporcionados en el cuerpo
    });

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // Manejo de error si la persona no existe
      if (error.code === "P2025") {
        return NextResponse.json(
          { error: "La persona no existe" },
          { status: 404 }, // Not Found
        );
      }
    }

    // Respuesta genérica en caso de error inesperado
    return NextResponse.json(
      { error: "No fue posible actualizar la persona" },
      { status: 500 },
    );
  }
}
