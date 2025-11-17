"use server";

import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"; // Ajusta la ruta a tu archivo `prisma.ts`
import { Prisma } from "@prisma/client";
import { registro_pagos_interfase } from "@/modelos/modelos";

// Manejar solicitudes GET
export async function GET() {
  try {
    const data = await prisma.registoPagos.findMany();
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    return NextResponse.json(
      { error: "Error al obtener los usuarios" },
      { status: 500 },
    );
  }
}

// Manejar solicitudes POST
export async function POST(req: Request) {
  try {
    const body: registro_pagos_interfase = await req.json();
    const {
      idempleado,
      idperiodopago,

      asistencia1,
      asistencia2,
      asistencia3,
      asistencia4,
      asistencia5,
      asistencia6,
      asistencia7,

      tipoPago1,
      tipoPago2,
      tipoPago3,
      tipoPago4,
      tipoPago5,
      tipoPago6,
      tipoPago7,

      almuerzo1,
      almuerzo2,
      almuerzo3,
      almuerzo4,
      almuerzo5,
      almuerzo6,
      almuerzo7,

      fecha1,
      horaInicio1,
      horaFinal1,

      fecha2,
      horaInicio2,
      horaFinal2,

      fecha3,
      horaInicio3,
      horaFinal3,

      fecha4,
      horaInicio4,
      horaFinal4,

      fecha5,
      horaInicio5,
      horaFinal5,

      fecha6,
      horaInicio6,
      horaFinal6,

      fecha7,
      horaInicio7,
      horaFinal7,

      horas_ordinarias1,
      horas_ordinarias2,
      horas_ordinarias3,
      horas_ordinarias4,
      horas_ordinarias5,
      horas_ordinarias6,
      horas_ordinarias7,

      horas_extras1,
      horas_extras2,
      horas_extras3,
      horas_extras4,
      horas_extras5,
      horas_extras6,
      horas_extras7,
    } = body;

    await prisma.registoPagos.deleteMany({
      where: {
        empleado_idempleado: idempleado,
        periodopago_idperiodopago: idperiodopago,
      },
    });

    const newData1 = {
      fecha: fecha1,
      hora_final: horaFinal1,
      hora_inicio: horaInicio1,
      horas_extras: horas_extras1,
      horas_ordinarias: horas_ordinarias1,
      idsiglaasistencia: asistencia1,
      horas_almuerzo: almuerzo1,
      tipo_pago: tipoPago1,
      empleado_idempleado: idempleado,
      periodopago_idperiodopago: idperiodopago,
    };

    const newData2 = {
      fecha: fecha2,
      hora_final: horaFinal2,
      hora_inicio: horaInicio2,
      horas_extras: horas_extras2,
      horas_ordinarias: horas_ordinarias2,
      idsiglaasistencia: asistencia2,
      horas_almuerzo: almuerzo2,
      tipo_pago: tipoPago2,
      empleado_idempleado: idempleado,
      periodopago_idperiodopago: idperiodopago,
    };

    const newData3 = {
      fecha: fecha3,
      hora_final: horaFinal3,
      hora_inicio: horaInicio3,
      horas_extras: horas_extras3,
      horas_ordinarias: horas_ordinarias3,
      idsiglaasistencia: asistencia3,
      horas_almuerzo: almuerzo3,
      tipo_pago: tipoPago3,
      empleado_idempleado: idempleado,
      periodopago_idperiodopago: idperiodopago,
    };

    const newData4 = {
      fecha: fecha4,
      hora_final: horaFinal4,
      hora_inicio: horaInicio4,
      horas_extras: horas_extras4,
      horas_ordinarias: horas_ordinarias4,
      idsiglaasistencia: asistencia4,
      horas_almuerzo: almuerzo4,
      tipo_pago: tipoPago4,
      empleado_idempleado: idempleado,
      periodopago_idperiodopago: idperiodopago,
    };

    const newData5 = {
      fecha: fecha5,
      hora_final: horaFinal5,
      hora_inicio: horaInicio5,
      horas_extras: horas_extras5,
      horas_ordinarias: horas_ordinarias5,
      idsiglaasistencia: asistencia5,
      horas_almuerzo: almuerzo5,
      tipo_pago: tipoPago5,
      empleado_idempleado: idempleado,
      periodopago_idperiodopago: idperiodopago,
    };

    const newData6 = {
      fecha: fecha6,
      hora_final: horaFinal6,
      hora_inicio: horaInicio6,
      horas_extras: horas_extras6,
      horas_ordinarias: horas_ordinarias6,
      idsiglaasistencia: asistencia6,
      horas_almuerzo: almuerzo6,
      tipo_pago: tipoPago6,
      empleado_idempleado: idempleado,
      periodopago_idperiodopago: idperiodopago,
    };

    const newData7 = {
      fecha: fecha7,
      hora_final: horaFinal7,
      hora_inicio: horaInicio7,
      horas_extras: horas_extras7,
      horas_ordinarias: horas_ordinarias7,
      idsiglaasistencia: asistencia7,
      horas_almuerzo: almuerzo7,
      tipo_pago: tipoPago7,
      empleado_idempleado: idempleado,
      periodopago_idperiodopago: idperiodopago,
    };

    await prisma.registoPagos.create({ data: newData1 });
    await prisma.registoPagos.create({ data: newData2 });
    await prisma.registoPagos.create({ data: newData3 });
    await prisma.registoPagos.create({ data: newData4 });
    await prisma.registoPagos.create({ data: newData5 });
    await prisma.registoPagos.create({ data: newData6 });
    await prisma.registoPagos.create({ data: newData7 });

    return NextResponse.json({ status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // Manejo de error de cliente duplicado
      if (error.code === "P2002") {
        // Prisma error code for unique constraint violation
        return NextResponse.json(
          { error: "El usuario con este login ya existe" },
          { status: 409 }, // Conflict status code
        );
      }
    }

    // Log de error general
    console.error("Error al crear un usuario", error);

    // Respuesta genérica en caso de error inesperado
    return NextResponse.json(
      { error: "No fue posible crear el usuario" },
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
