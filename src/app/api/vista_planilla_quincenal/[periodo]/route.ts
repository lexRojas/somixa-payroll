"use server";

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";
import { vista_planilla_quincenal } from "@prisma/client/sql";

// Manejar solicitudes GET
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ periodo: string }> },
) {
  try {
    const { periodo } = await params;
    try {
      const saldoraw = await prisma.$queryRawTyped(
        vista_planilla_quincenal(periodo),
      );
      return NextResponse.json(saldoraw, { status: 200 });
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
      return NextResponse.json(
        { error: "Error al obtener los usuarios" },
        { status: 500 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: `Error al obtener los usuarios ${error}` },
      { status: 500 },
    );
  }
}
