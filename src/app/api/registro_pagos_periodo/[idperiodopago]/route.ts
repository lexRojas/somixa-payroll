"use server";

import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ idperiodopago: string }> },
): Promise<NextResponse> {
  try {
    const { idperiodopago } = await params;

    if (!idperiodopago) {
      return NextResponse.json({ error: "Faltan parametros" }, { status: 400 });
    }

    try {
      const data = await prisma.registoPagos.findMany({
        where: {
          periodopago_idperiodopago: idperiodopago,
        },
        orderBy: { idregistropagos: "asc" },
      });

      if (!data) {
        return NextResponse.json(
          { error: "Usuario no encontrado" },
          { status: 404 },
        );
      }

      try {
        return NextResponse.json(data, { status: 200 });
      } catch (e) {
        return NextResponse.json({ error: "No se pudo " + e }, { status: 500 });
      }
    } catch (error) {
      return NextResponse.json(
        { error: `Error interno  ${error}` },
        { status: 500 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: `Error interno  ${error}` },
      { status: 500 },
    );
  }
}
