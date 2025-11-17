"use server";

import { NextRequest, NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`
import { PeriodoPago, Prisma } from "@prisma/client";

// Manejar solicitudes GET
export async function GET() {
  try {
    const periodoPago: PeriodoPago[] | null = await prisma.periodoPago.findMany(
      {
        orderBy: { fechainicio: "asc" },
      },
    );

    return NextResponse.json(periodoPago, { status: 200 });
  } catch (error) {
    console.error("Error al obtener periodo activo:", error);
    return NextResponse.json(
      { error: "Error al obtener periodo activo" },
      { status: 500 },
    );
  }
}

// Manejar solicitudes POST
export async function POST(req: NextRequest) {
  try {
    const body: PeriodoPago = await req.json();

    const { idperiodopago, fechainicio, fechafinal, abierto } = body;

    const data = await prisma.periodoPago.create({
      data: { idperiodopago, fechainicio, fechafinal, abierto },
    });

    return NextResponse.json(data, { status: 201 });
    console.log(data);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // Manejo de error de cliente duplicado
      if (error.code === "P2002") {
        // Prisma error code for unique constraint violation
        return NextResponse.json(
          { error: "El periodo ya existe" },
          { status: 409 }, // Conflict status code
        );
      }
    }

    // Respuesta genérica en caso de error inesperado
    return NextResponse.json(
      { error: "No fue posible crear el periodo x " + error },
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
