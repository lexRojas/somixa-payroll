import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`
import { Prisma } from "@prisma/client";

// Manejar solicitudes GET
export async function GET() {
  try {
    const puesto = await prisma.puesto.findMany();
    return NextResponse.json(puesto, { status: 200 });
  } catch (error) {
    console.error("Error al obtener puestos:", error);
    return NextResponse.json(
      { error: "Error al obtener los puestos" },
      { status: 500 },
    );
  }
}

// Manejar solicitudes POST
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { descripcion, estado } = body;

    // Validación básica
    if (!descripcion) {
      return NextResponse.json(
        { error: "descripcion corta es obligatoria" },
        { status: 400 },
      );
    }

    const puesto = await prisma.puesto.create({
      data: { descripcion, estado },
    });

    return NextResponse.json(puesto, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // Manejo de error de cliente duplicado
      if (error.code === "P2002") {
        // Prisma error code for unique constraint violation
        return NextResponse.json(
          { error: "El puesto con este id ya existe" },
          { status: 409 }, // Conflict status code
        );
      }
    }

    // Log de error general
    console.error("Error al crear un puesto", error);

    // Respuesta genérica en caso de error inesperado
    return NextResponse.json(
      { error: "No fue posible crear el puesto" },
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
