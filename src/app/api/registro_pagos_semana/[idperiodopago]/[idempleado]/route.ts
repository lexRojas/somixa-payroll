"use server";

import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  {
    params,
  }: { params: Promise<{ idperiodopago: string; idempleado: string }> },
): Promise<NextResponse> {
  try {
    const { idperiodopago, idempleado } = await params;

    if (!idperiodopago || !idempleado) {
      return NextResponse.json({ error: "Faltan parametros" }, { status: 400 });
    }

    try {
      const data = await prisma.$queryRaw`
      SELECT 
          rp.periodopago_idperiodopago, 
          rp.empleado_idempleado, 
          IFNULL(SUM(CASE WHEN c.tipo_pago = 'POD' THEN rp.horas_ordinarias END), 0) AS horas_ord, 
          IFNULL(SUM(CASE WHEN c.tipo_pago = 'POD' THEN rp.horas_extras END), 0) AS horas_ext,    
          IFNULL(SUM(CASE WHEN c.tipo_pago = 'PDB' THEN rp.horas_ordinarias END), 0) AS horas_dobles,  
          IFNULL(SUM(CASE WHEN c.tipo_pago = 'PDB' THEN rp.horas_extras END), 0) AS horas_triples,    
          IFNULL(SUM(CASE WHEN c.tipo_pago = 'FPO' THEN 8 END), 0) AS horas_feriado 
      FROM planillas.RegistoPagos rp 
      INNER JOIN planillas.Calendario c ON DATE(c.fecha) = DATE(rp.fecha) 
      WHERE 
          c.periodo_pago_planilla = ${idperiodopago} 
          AND rp.idsiglaasistencia = 'TRA' 
          AND rp.empleado_idempleado = ${idempleado}
      GROUP BY rp.periodopago_idperiodopago, rp.empleado_idempleado`;
      if (!data) {
        return NextResponse.json(
          { error: "Usuario no encontrado" },
          { status: 404 },
        );
      }

      try {
        return NextResponse.json(data, { status: 200 });
      } catch (e) {
        return NextResponse.json({ error: "No se pudo " + e }, { status: 500 });
      }
    } catch (error) {
      return NextResponse.json(
        { error: `Error interno  ${error}` },
        { status: 500 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: `Error interno  ${error}` },
      { status: 500 },
    );
  }
}
