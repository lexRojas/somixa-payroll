"use server";

import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`
import { LibroDeducciones, Prisma } from "@prisma/client";

// Manejar solicitudes GET
export async function GET() {
  try {
    const data = await prisma.libroDeducciones.findMany();
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Error al obtener empleados:", error);
    return NextResponse.json(
      { error: "Error al obtener los empleados" },
      { status: 500 },
    );
  }
}

// Manejar solicitudes POST
export async function POST(req: Request) {
  try {
    const body: LibroDeducciones = await req.json();

    const {
      descripcion,
      montoaplicado,
      empleado_idempleado,
      periodopago_idperiodopago,
      librosalarios_idlibrosalarios,
    } = body;

    const data = await prisma.libroDeducciones.create({
      data: {
        descripcion,
        montoaplicado,
        empleado_idempleado,
        periodopago_idperiodopago,
        librosalarios_idlibrosalarios,
      },
    });

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // Manejo de error de cliente duplicado
      if (error.code === "P2002") {
        // Prisma error code for unique constraint violation
        return NextResponse.json(
          { error: "El empleado con este login ya existe" },
          { status: 409 }, // Conflict status code
        );
      }
    }

    // Respuesta genérica en caso de error inesperado
    return NextResponse.json(
      { error: "No fue posible crear el empleado x " + error },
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
