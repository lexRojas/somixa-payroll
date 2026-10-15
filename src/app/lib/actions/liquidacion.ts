"use server";

import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { Prisma, Liquidacion } from "@prisma/client";
import prisma from "@/app/lib/prisma";

async function verificarSesion(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    return false;
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? "");
    await jwtVerify(token, secret);
    return true;
  } catch {
    return false;
  }
}

export type RegistrarLiquidacionInput = {
  idempleado: number;
  codigo_empleado: string;
  nombre_completo: string;
  puesto: string;
  salario: number;
  unidad_pago: number;
  fecha_ingreso: string;
  fecha_salida: string;
  motivo_salida: string;
  tipo_preaviso: string;
  saldo_vacaciones: number;
  dias_laborados: number;
  promedio_diario: number;
  monto_cesantia: number;
  monto_preaviso: number;
  monto_aguinaldo: number;
  monto_vacaciones: number;
  monto_total: number;
  payload: unknown;
};

export type ResultadoAccion = {
  ok: boolean;
  error?: string;
};

export type ResultadoListado = {
  ok: boolean;
  data?: Liquidacion[];
  error?: string;
};

export type ResultadoAprobacion = {
  ok: boolean;
  payload?: unknown;
  error?: string;
};

// REQ-LIQ-007: registra la liquidación pendiente; reemplaza la anterior del
// mismo empleado (un registro por empleado, upsert sobre el unique).
export async function registrarLiquidacion(
  input: RegistrarLiquidacionInput,
): Promise<ResultadoAccion> {
  if (!(await verificarSesion())) {
    return { ok: false, error: "Sesión no válida" };
  }

  if (!input.idempleado || !input.fecha_salida || !input.fecha_ingreso) {
    return { ok: false, error: "Datos de liquidación incompletos." };
  }

  try {
    const datos = {
      codigo_empleado: input.codigo_empleado,
      nombre_completo: input.nombre_completo,
      puesto: input.puesto,
      salario: input.salario,
      unidad_pago: input.unidad_pago,
      fecha_ingreso: input.fecha_ingreso,
      fecha_salida: input.fecha_salida,
      motivo_salida: input.motivo_salida,
      tipo_preaviso: input.tipo_preaviso,
      saldo_vacaciones: input.saldo_vacaciones,
      dias_laborados: input.dias_laborados,
      promedio_diario: input.promedio_diario,
      monto_cesantia: input.monto_cesantia,
      monto_preaviso: input.monto_preaviso,
      monto_aguinaldo: input.monto_aguinaldo,
      monto_vacaciones: input.monto_vacaciones,
      monto_total: input.monto_total,
      payload: input.payload as Prisma.InputJsonValue,
      estado: "pendiente",
    };

    await prisma.liquidacion.upsert({
      where: { empleado_idempleado: input.idempleado },
      create: { ...datos, empleado_idempleado: input.idempleado },
      update: datos,
    });

    return { ok: true };
  } catch (err) {
    console.log(err);
    return { ok: false, error: "No se pudo registrar la liquidación." };
  }
}

// REQ-LIQ-008 / REQ-LIQ-009: listado para la pantalla Ver Liquidaciones.
export async function listarLiquidaciones(
  estado: "pendiente" | "aprobada",
): Promise<ResultadoListado> {
  if (!(await verificarSesion())) {
    return { ok: false, error: "Sesión no válida" };
  }

  try {
    const data = await prisma.liquidacion.findMany({
      where: { estado },
      orderBy: { fecha_registro: "desc" },
    });
    return { ok: true, data };
  } catch (err) {
    console.log(err);
    return { ok: false, error: "No se pudo obtener las liquidaciones." };
  }
}

// REQ-LIQ-011: aprueba y da de baja al empleado en una sola transacción.
export async function aprobarLiquidacion(
  id: number,
): Promise<ResultadoAprobacion> {
  if (!(await verificarSesion())) {
    return { ok: false, error: "Sesión no válida" };
  }

  try {
    const liquidacion = await prisma.$transaction(async (tx) => {
      const actualizada = await tx.liquidacion.updateMany({
        where: { idliquidacion: id, estado: "pendiente" },
        data: { estado: "aprobada" },
      });

      // EDGE-006: si otra sesión ya la procesó, no se repite la baja.
      if (actualizada.count !== 1) {
        return null;
      }

      const liq = await tx.liquidacion.findUniqueOrThrow({
        where: { idliquidacion: id },
      });

      const empleado = await tx.empleado.update({
        where: { idempleado: liq.empleado_idempleado },
        data: { fecha_salida: liq.fecha_salida, activo: false },
        select: { persona_idpersona: true },
      });

      await tx.persona.update({
        where: { idpersona: empleado.persona_idpersona },
        data: { condicion: "Disponible" },
      });

      return liq;
    });

    if (!liquidacion) {
      return {
        ok: false,
        error: "La liquidación ya fue procesada por otro usuario.",
      };
    }

    return { ok: true, payload: liquidacion.payload };
  } catch (err) {
    console.log(err);
    return { ok: false, error: "No se pudo aprobar la liquidación." };
  }
}

// REQ-LIQ-013: elimina solo liquidaciones pendientes.
export async function eliminarLiquidacion(id: number): Promise<ResultadoAccion> {
  if (!(await verificarSesion())) {
    return { ok: false, error: "Sesión no válida" };
  }

  try {
    const eliminada = await prisma.liquidacion.deleteMany({
      where: { idliquidacion: id, estado: "pendiente" },
    });

    if (eliminada.count !== 1) {
      return {
        ok: false,
        error: "Solo se pueden eliminar liquidaciones pendientes.",
      };
    }

    return { ok: true };
  } catch (err) {
    console.log(err);
    return { ok: false, error: "No se pudo eliminar la liquidación." };
  }
}
