"use server";

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";
import { vista_deducciones_periodo } from "@prisma/client/sql";

// Manejar solicitudes GET
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ periodo: string }> },
): Promise<NextResponse> {
  try {
    const { periodo } = await params;

    if (!periodo) {
      return NextResponse.json({ error: "No hay parametros" }, { status: 500 });
    }

    try {
      try {
        const query = await prisma.$queryRawTyped(
          vista_deducciones_periodo(periodo),
        );

        console.log(query);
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
