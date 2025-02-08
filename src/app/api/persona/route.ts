import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`
import { Prisma } from "@prisma/client";

// Manejar solicitudes GET
export async function GET() {
  try {
    const persona = await prisma.persona.findMany();
    return NextResponse.json(persona, { status: 200 });
  } catch (error) {
    console.error("Error al obtener personas:", error);
    return NextResponse.json(
      { error: "Error al obtener los personas" },
      { status: 500 },
    );
  }
}

// Manejar solicitudes POST
export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log(body);

    const {
      idpersona,
      apellido1,
      apellido2,
      condicion,
      direccion,
      correo_electronico,
      genero,
      nombre1,
      nombre2,
      nombre_completo,
      telefono,
      tipoasegurado,
      estado_civil_idestado_civil1,
      nacionalidad_id_nacionalidad,
    } = body;

    const id = Number.parseInt(idpersona);

    const persona = await prisma.persona.create({
      data: {
        idpersona: id,
        apellido1,
        apellido2,
        condicion,
        direccion,
        correo_electronico,
        genero,
        nombre1,
        nombre2,
        nombre_completo,
        telefono,
        tipoasegurado,
        estado_civil_idestado_civil1,
        nacionalidad_id_nacionalidad,
      },
    });

    return NextResponse.json(persona, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // Manejo de error de cliente duplicado
      if (error.code === "P2002") {
        // Prisma error code for unique constraint violation
        return NextResponse.json(
          { error: "La persona con este ID ya existe" },
          { status: 409 }, // Conflict status code
        );
      }
    }

    // Respuesta genérica en caso de error inesperado
    return NextResponse.json(
      { error: "No fue posible crear el persona" },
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
