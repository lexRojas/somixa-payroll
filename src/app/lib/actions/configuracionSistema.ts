"use server";

import { revalidatePath } from "next/cache";
import { obtenerUsuarioSesion } from "@/app/lib/auth/session";
import {
  crearVersionConfiguracion,
  listarVersionesConfiguracion,
  obtenerConfiguracionVigente,
} from "@/app/lib/services/configuracionSistema";
import type {
  ConfiguracionSistemaDTO,
  ConfiguracionSistemaInput,
  ResultadoConfiguracion,
} from "@/modelos/configuracionSistema";
import { validarConfiguracionSistema } from "@/scripts/configuracionSistema";

export async function obtenerConfiguracionVigenteAction(): Promise<
  ResultadoConfiguracion<ConfiguracionSistemaDTO>
> {
  if (!(await obtenerUsuarioSesion())) {
    return { ok: false, error: "Sesión no válida." };
  }

  try {
    return { ok: true, data: await obtenerConfiguracionVigente() };
  } catch {
    return {
      ok: false,
      error: "Falta una configuración vigente y válida del sistema.",
    };
  }
}

export async function listarHistorialConfiguracionAction(): Promise<
  ResultadoConfiguracion<ConfiguracionSistemaDTO[]>
> {
  if (!(await obtenerUsuarioSesion())) {
    return { ok: false, error: "Sesión no válida." };
  }

  try {
    return { ok: true, data: await listarVersionesConfiguracion() };
  } catch {
    return { ok: false, error: "No fue posible consultar el historial." };
  }
}

export async function guardarConfiguracionAction(
  input: ConfiguracionSistemaInput,
): Promise<ResultadoConfiguracion<ConfiguracionSistemaDTO>> {
  const usuario = await obtenerUsuarioSesion();
  if (!usuario) return { ok: false, error: "Sesión no válida." };

  const errores = validarConfiguracionSistema(input);
  if (errores.length > 0) {
    return {
      ok: false,
      error: "La configuración contiene valores inválidos.",
      errores,
    };
  }

  try {
    const data = await crearVersionConfiguracion(input, usuario);
    revalidatePath("/configuracion/variables");
    return { ok: true, data };
  } catch {
    return {
      ok: false,
      error: "No fue posible crear la versión. Recargue e intente nuevamente.",
    };
  }
}
