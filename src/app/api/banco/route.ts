import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`
import { Prisma } from "@prisma/client";

// Manejar solicitudes GET
export async function GET() {
  try {
    const banco = await prisma.banco.findMany();
    return NextResponse.json(banco, { status: 200 });
  } catch (error) {
    console.error("Error al obtener estados civiles:", error);
    return NextResponse.json(
      { error: "Error al obtener los estados civiles" },
      { status: 500 },
    );
  }
}

// Manejar solicitudes POST
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { descripcion_corta, descripcion_larga, estado } = body;

    // Validación básica
    if (!descripcion_corta) {
      return NextResponse.json(
        { error: "descripcion corta es obligatoria" },
        { status: 400 },
      );
    }

    const banco = await prisma.banco.create({
      data: { descripcion_corta, descripcion_larga, estado },
    });

    return NextResponse.json(banco, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // Manejo de error de cliente duplicado
      if (error.code === "P2002") {
        // Prisma error code for unique constraint violation
        return NextResponse.json(
          { error: "El banco con este id ya existe" },
          { status: 409 }, // Conflict status code
        );
      }
    }

    // Log de error general
    console.error("Error al crear un banco", error);

    // Respuesta genérica en caso de error inesperado
    return NextResponse.json(
      { error: "No fue posible crear el banco" },
      { status: 500 },
    );
  }
}

// Manejar otros métodos HTTP no soportados
export async function DELETE() {
  return NextResponse.json(
    { error: "DELETE no está soportado en esta ruta" },
    { status: 405 },
  );
}
