"use server";

import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import prisma from "@/app/lib/prisma";

export type ActivarPeriodoResultado = {
  ok: boolean;
  error?: string;
};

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

export async function activarPeriodo(
  idperiodopago: string,
): Promise<ActivarPeriodoResultado> {
  const sesionValida = await verificarSesion();

  if (!sesionValida) {
    return { ok: false, error: "Sesión no válida" };
  }

  if (!idperiodopago) {
    return { ok: false, error: "Periodo no válido" };
  }

  try {
    const periodo = await prisma.periodoPago.findUnique({
      where: { idperiodopago },
    });

    if (!periodo) {
      return { ok: false, error: "Periodo no encontrado" };
    }

    if (periodo.abierto) {
      return { ok: true };
    }

    await prisma.$transaction([
      prisma.periodoPago.updateMany({
        where: { idperiodopago: { not: idperiodopago } },
        data: { abierto: false },
      }),
      prisma.periodoPago.update({
        where: { idperiodopago },
        data: { abierto: true },
      }),
    ]);

    return { ok: true };
  } catch {
    return { ok: false, error: "No fue posible cambiar el periodo activo" };
  }
}
