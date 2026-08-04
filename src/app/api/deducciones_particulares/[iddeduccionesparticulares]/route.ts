import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";


export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ iddeduccionesparticulares: string }> },
): Promise<NextResponse> {
  try {
    const { iddeduccionesparticulares } = await params;

    if (!iddeduccionesparticulares) {
      return NextResponse.json({ error: "Faltan ID" }, { status: 400 });
    }
    const data = await prisma.deduccionesParticulares.delete({
      where: { iddeduccionesparticulares: Number(iddeduccionesparticulares.toString()) },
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
  { params }: { params: Promise<{ iddeduccionesparticulares: string }> },
): Promise<NextResponse> {
  try {
    const { iddeduccionesparticulares } = await params;

    if (!iddeduccionesparticulares) {
      return NextResponse.json({ error: "Faltan ID" }, { status: 400 });
    }

    const body = await request.json();

    if (Number.isNaN(iddeduccionesparticulares)) {
      return NextResponse.json(
        { error: "El parámetro 'iddeduccionesparticulares' no es un número válido" },
        { status: 400 }, // Bad Request
      );
    }

    // Actualizar la persona
    const data = await prisma.deduccionesParticulares.update({
      where: { iddeduccionesparticulares: Number.parseInt(iddeduccionesparticulares.toString()) },
      data: body, // Actualiza con los datos proporcionados en el cuerpo
    });

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    if (error instanceof PrismaClientKnownRequestError) {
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
