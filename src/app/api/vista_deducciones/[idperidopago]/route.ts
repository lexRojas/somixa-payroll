"use server";

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";
import { vista_deducciones } from "@prisma/client/sql";

// Manejar solicitudes GET
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ idperidopago: string }> },
): Promise<NextResponse> {
  try {
    const { idperidopago } = await params;

    if (!idperidopago) {
      return NextResponse.json({ error: "No hay parametros" }, { status: 500 });
    }

    const likePeriodo = `%${idperidopago}%`;

    try {
      try {
        const query = await prisma.$queryRawTyped(
          vista_deducciones(likePeriodo),
        );
        return NextResponse.json(query, { status: 200 });
      } catch (error) {
        return NextResponse.json(
          { error: `Error al obtener los consulta ${error}` },
          { status: 500 },
        );
      }
    } catch (error) {
      return NextResponse.json(
        { error: `Error al obtener los consulta ${error}` },
        { status: 500 },
      );
    }
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: `Error al obtener los consulta ${error}` },
      { status: 500 },
    );
  }
}
