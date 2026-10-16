"use server";

import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`
import { LibroSalarios, Prisma } from "@prisma/client";

// Manejar solicitudes GET
export async function GET() {
  try {
    const data = await prisma.libroSalarios.findMany();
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
    const body: LibroSalarios = await req.json();

    const {
      horas_dobles,
      horas_extras,
      horas_feriadosnobl,
      horas_feriadosobl,
      horas_ordinarias,
      horas_triples,
      monto_deducciones_asignadas,
      monto_deducciones_ley,
      monto_deducciones_prestamos,
      monto_dobles,
      monto_extras,
      monto_feriadonobl,
      monto_feriadosobl,
      monto_ordinario,
      monto_salario_bruto,
      monto_salario_neto,
      monto_triple,
      empleado_idempleado,
      periodopago_idperiodopago,
      dias_TRA,
      dias_DES,
      dias_AUS,
      dias_VAC,
      dias_FER,
      configuracion_version_id,
    } = body;

    const data = await prisma.libroSalarios.create({
      data: {
        horas_dobles,
        horas_extras,
        horas_feriadosnobl,
        horas_feriadosobl,
        horas_ordinarias,
        horas_triples,
        monto_deducciones_asignadas,
        monto_deducciones_ley,
        monto_deducciones_prestamos,
        monto_dobles,
        monto_extras,
        monto_feriadonobl,
        monto_feriadosobl,
        monto_ordinario,
        monto_salario_bruto,
        monto_salario_neto,
        monto_triple,
        empleado_idempleado,
        periodopago_idperiodopago,
        dias_TRA,
        dias_DES,
        dias_AUS,
        dias_VAC,
        dias_FER,
        configuracion_version_id,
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
