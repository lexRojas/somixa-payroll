"use server";

import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`
import { Empleado, Prisma } from "@prisma/client";

const PERSONA_NO_DISPONIBLE = "PERSONA_NO_DISPONIBLE";

// Manejar solicitudes GET
export async function GET() {
  try {
    const empleado = await prisma.empleado.findMany();
    return NextResponse.json(empleado, { status: 200 });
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
    const body: Empleado = await req.json();

    const {
      activo,
      codigo_empleado,
      cuenta_bancaria,
      desempeno,
      fecha_ingreso,
      fecha_salida_esperada,
      forma_de_pago,
      salario,
      tipo_contrato,
      banco_idbanco,
      persona_idpersona,
      poliza_numero_poliza,
      proyecto_presupuesto,
      puesto_idpuesto,
      unidad_pago,
      terminacion_idterminacion,
      tipo_jornada,
    } = body;

    const nForma_Pago = Number.parseInt(forma_de_pago!.toString());
    const nUnidad_Pago = Number.parseInt(unidad_pago!.toString());

    const empleado = await prisma.$transaction(async (transaction) => {
      // The conditional update locks the person and makes the reservation
      // atomic, including when two hiring requests arrive concurrently.
      const personaReservada = await transaction.persona.updateMany({
        where: {
          idpersona: persona_idpersona,
          condicion: "Disponible",
        },
        data: { condicion: "Contratado" },
      });

      if (personaReservada.count !== 1) {
        throw new Error(PERSONA_NO_DISPONIBLE);
      }

      return transaction.empleado.create({
        data: {
          activo,
          codigo_empleado,
          cuenta_bancaria,
          desempeno,
          fecha_exclusion: null,
          fecha_inclusion: null,
          fecha_ingreso,
          fecha_salida: null,
          fecha_salida_esperada,
          forma_de_pago: nForma_Pago,
          funcion: null,
          numero_transaccion: null,
          salario,
          tipo_contrato,
          tipo_jornada,
          banco_idbanco,
          persona_idpersona,
          poliza_numero_poliza,
          proyecto_presupuesto,
          puesto_idpuesto,
          terminacion_idterminacion,
          unidad_pago: nUnidad_Pago,
        },
      });
    });

    return NextResponse.json(empleado, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === PERSONA_NO_DISPONIBLE) {
      return NextResponse.json(
        { error: "La persona ya está contratada o no está disponible" },
        { status: 409 },
      );
    }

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
