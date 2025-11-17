"use server";

import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";
import { vista_deducciones } from "@prisma/client/sql";

// Manejar solicitudes GET
export async function GET() {
  const periodo = "%%";
  try {
    try {
      const query = await prisma.$queryRawTyped(vista_deducciones(periodo));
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
}
