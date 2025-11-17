"use server";

import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`

type dataType = {
  periodo: string;
  fecha_inicio: string;
  fecha_final: string;
};

// Manejar solicitudes GET
export async function GET() {
  try {
    const data = await prisma.calendario.groupBy({
      by: ["p_mes"],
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

    const formattedData: dataType[] = data.map((item) => ({
      periodo: item.p_mes,
      fecha_inicio: item._min.fecha!,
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
