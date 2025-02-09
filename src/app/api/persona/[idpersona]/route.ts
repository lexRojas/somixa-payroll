import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";
import { Prisma } from "@prisma/client";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ idpersona: number }> },
): Promise<NextResponse> {
  try {
    const { idpersona } = await params;

    if (!idpersona) {
      return NextResponse.json({ error: "Faltan ID" }, { status: 400 });
    }
    console.log(idpersona);
    const compras = await prisma.persona.delete({
      where: { idpersona: Number(idpersona.toString()) },
    });

    return NextResponse.json(compras, { status: 200 });
  } catch (e) {
    console.error({ mensaje: "Error en el servidor:" + e });
    return NextResponse.json({ error: "Error ->" + e }, { status: 500 });
  }
}

// Manejar solicitudes PUT
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ idpersona: number }> },
): Promise<NextResponse> {
  try {
    const { idpersona } = await params;

    if (!idpersona) {
      return NextResponse.json(
        { error: "Se requiere el parámetro 'idpersona'" },
        { status: 400 }, // Bad Request
      );
    }

    const body = await request.json();

    if (isNaN(idpersona)) {
      return NextResponse.json(
        { error: "El parámetro 'idpersona' no es un número válido" },
        { status: 400 }, // Bad Request
      );
    }

    // Actualizar la persona
    const persona = await prisma.persona.update({
      where: { idpersona: Number.parseInt(idpersona.toString()) },
      data: body, // Actualiza con los datos proporcionados en el cuerpo
    });

    return NextResponse.json(persona, { status: 200 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // Manejo de error si la persona no existe
      if (error.code === "P2025") {
        return NextResponse.json(
          { error: "La persona no existe" },
          { status: 404 }, // Not Found
        );
      }
    }

    // Respuesta genérica en caso de error inesperado
    return NextResponse.json(
      { error: "No fue posible actualizar la persona" },
      { status: 500 },
    );
  }
}
