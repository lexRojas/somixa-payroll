"use server";

import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`
import { PeriodoPago } from "@prisma/client";

// Manejar solicitudes GET
export async function GET() {
  try {
    const periodoPago: PeriodoPago | null = await prisma.periodoPago.findFirst({
      where: { abierto: true },
    });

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
export async function POST() {
  return NextResponse.json(
    { error: "DELETE no está soportado en esta ruta" },
    { status: 405 },
  );
}

// Manejar otros métodos HTTP no soportados
export async function DELETE() {
  return NextResponse.json(
    { error: "DELETE no está soportado en esta ruta" },
    { status: 405 },
  );
}
