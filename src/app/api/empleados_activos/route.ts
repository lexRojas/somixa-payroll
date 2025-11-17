"use server";

import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`

// Manejar solicitudes GET
export async function GET() {
  try {
    const empleado = await prisma.empleado.findMany({
      where: { activo: true },
      include: {
        persona: true,
      },
    });
    return NextResponse.json(empleado, { status: 200 });
  } catch (error) {
    console.error("Error al obtener empleados:", error);
    return NextResponse.json(
      { error: "Error al obtener los empleados" },
      { status: 500 },
    );
  }
}
