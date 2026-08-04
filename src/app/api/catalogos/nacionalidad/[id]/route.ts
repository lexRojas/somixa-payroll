"use server";

import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json({ error: "Faltan ID" }, { status: 400 });
    }
    const data = await prisma.nacionalidad.delete({
      where: { id_nacionalidad: Number(id.toString()) },
    });

    return NextResponse.json(data, { status: 200 });
  } catch (e) {
    console.error({ mensaje: "Error en el servidor:" + e });
    return NextResponse.json({ error: "Error ->" + e }, { status: 500 });
  }
}

// Manejar solicitudes PUT
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { error: "Se requiere el parámetro 'id'" },
        { status: 400 }, // Bad Request
      );
    }

    const body = await request.json();
    console.log(body);

    if (Number.isNaN(id)) {
      return NextResponse.json(
        { error: "El parámetro 'id' no es un número válido" },
        { status: 400 }, // Bad Request
      );
    }

    // Actualizar la persona
    const data = await prisma.nacionalidad.update({
      where: { id_nacionalidad: Number.parseInt(id.toString()) },
      data: body, // Actualiza con los datos proporcionados en el cuerpo
    });

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    if (error instanceof PrismaClientKnownRequestError) {
      // Manejo de error si la persona no existe
      if (error.code === "P2025") {
        return NextResponse.json(
          { error: "La id  no existe" },
          { status: 404 }, // Not Found
        );
      }
    }

    // Respuesta genérica en caso de error inesperado
    return NextResponse.json(
      { error: "No fue posible actualizar la id" },
      { status: 500 },
    );
  }
}
