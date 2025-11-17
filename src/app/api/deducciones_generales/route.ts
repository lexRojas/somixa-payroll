"use server";

import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";
import { Prisma } from "@prisma/client";

export async function GET() {
  try {
    const data = await prisma.deduccionesGenerales.findMany();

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
      iddeduccionesgenerales,
      aplicasobresalario,
      clase,
      criterio,
      descripcion,
      maximo,
      minimo,
      tipo,
      valor,
    } = body;

    // Actualizar la persona

    const n_valor = Number.parseFloat(valor);
    const n_minimo = Number.parseFloat(minimo);
    const n_maximo = Number.parseFloat(maximo);

    const data = await prisma.deduccionesGenerales.create({
      data: {
        iddeduccionesgenerales,
        aplicasobresalario,
        clase,
        criterio,
        descripcion,
        maximo: n_maximo,
        minimo: n_minimo,
        tipo,
        valor: n_valor,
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
