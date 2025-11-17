"use server";

import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`
import { Prisma } from "@prisma/client";

// Manejar solicitudes GET
export async function GET() {
  let x = 0;
  try {
    const consecutivo = await prisma.consecutivoEmpleado.aggregate({
      _max: {
        codigo: true,
      },
    });

    // Verifica si existe el código máximo y si es un valor numérico
    if (consecutivo._max && consecutivo._max.codigo !== null) {
      x = consecutivo._max.codigo + 1;
    } else {
      x = 1; // Si no hay código, comenzamos con 1
    }

    await prisma.consecutivoEmpleado.create({
      data: { codigo: x },
    });

    return NextResponse.json(x, { status: 200 });
  } catch (error) {
    console.error("Error al obtener estados civiles:", error);
    return NextResponse.json(
      { error: "Error al obtener los estados civiles" },
      { status: 500 },
    );
  }
}

// Manejar solicitudes POST
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { codigo } = body;

    // Validación básica
    if (!codigo) {
      return NextResponse.json({ error: "faltan datos" }, { status: 400 });
    }

    const consecutivo = await prisma.consecutivoEmpleado.create({
      data: { codigo },
    });

    return NextResponse.json(consecutivo, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // Manejo de error de cliente duplicado
      if (error.code === "P2002") {
        // Prisma error code for unique constraint violation
        return NextResponse.json(
          { error: "El banco con este id ya existe" },
          { status: 409 }, // Conflict status code
        );
      }
    }

    // Log de error general
    console.error("Error al crear un banco", error);

    // Respuesta genérica en caso de error inesperado
    return NextResponse.json(
      { error: "No fue posible crear el banco" },
      { status: 500 },
    );
  }
}

// Manejar otros métodos HTTP no soportados
export async function DELETE() {
  return NextResponse.json(
    { error: "DELETE no está soportado en esta ruta" },
    { status: 405 },
  );
}
