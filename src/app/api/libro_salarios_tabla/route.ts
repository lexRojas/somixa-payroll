"use server";

import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`

// Manejar solicitudes GET
export async function GET() {
  try {
    const data = await prisma.libroSalarios.findMany({
      include: {
        empleado: {
          include: { persona: true, proyecto: true, puesto: true },
        },
        LibroDeducciones: true,
      },
    });
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Error al obtener empleados:", error);
    return NextResponse.json(
      { error: "Error al obtener los empleados" },
      { status: 500 },
    );
  }
}
