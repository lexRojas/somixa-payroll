"use server";

import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`

// Manejar solicitudes GET
export async function GET() {
  try {
    const data = await prisma.calendario.groupBy({
      by: ["p_quincena"],
      _min: {
        fecha: true,
      },
      _max: {
        fecha: true,
      },
      orderBy: {
        _min: {
          fecha: "asc",
        },
      },
    });

    const formattedData = data.map((item) => ({
      periodo: item.p_quincena,
      fecha_inicio: item._min.fecha!, // Formato YYYY-MM-DD
      fecha_final: item._max.fecha!, // Formato YYYY-MM-DD
    }));

    return NextResponse.json(formattedData, { status: 200 });
  } catch (error) {
    console.error("Error al obtener estados civiles:", error);
    return NextResponse.json(
      { error: "Error al obtener los estados civiles" },
      { status: 500 },
    );
  }
}
