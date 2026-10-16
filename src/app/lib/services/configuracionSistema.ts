import "server-only";

import type { Prisma } from "@prisma/client";
import prisma from "@/app/lib/prisma";
import type {
  ConfiguracionSistemaDTO,
  ConfiguracionSistemaInput,
  HorarioSistema,
} from "@/modelos/configuracionSistema";
import {
  normalizarHorario,
  validarConfiguracionSistema,
} from "@/scripts/configuracionSistema";

const incluirHorarios = {
  horarios: { orderBy: { dia_semana: "asc" as const } },
} satisfies Prisma.ConfiguracionSistemaVersionInclude;

type VersionConHorarios = Prisma.ConfiguracionSistemaVersionGetPayload<{
  include: typeof incluirHorarios;
}>;

export class ConfiguracionSistemaNoDisponibleError extends Error {
  constructor() {
    super("Falta una configuración vigente y válida del sistema.");
    this.name = "ConfiguracionSistemaNoDisponibleError";
  }
}

function convertirHorario(horario: VersionConHorarios["horarios"][number]): HorarioSistema {
  return {
    diaSemana: horario.dia_semana,
    laborable: horario.laborable,
    horaEntrada: horario.hora_entrada,
    horaSalida: horario.hora_salida,
    horasAlmuerzo: Number(horario.horas_almuerzo),
  };
}

function convertirVersion(version: VersionConHorarios): ConfiguracionSistemaDTO {
  return {
    versionId: version.id,
    numeroVersion: version.numero,
    factorHorasExtras: Number(version.factor_horas_extras),
    factorHorasDobles: Number(version.factor_horas_dobles),
    factorHorasTriples: Number(version.factor_horas_triples),
    horasFeriado: Number(version.horas_feriado),
    creadoPor: version.creado_por,
    fechaCreacion: version.fecha_creacion.toISOString(),
    horarios: version.horarios.map(convertirHorario),
  };
}

function esConfiguracionCompleta(configuracion: ConfiguracionSistemaDTO): boolean {
  return validarConfiguracionSistema(configuracion).length === 0;
}

export async function obtenerConfiguracionVigente(): Promise<ConfiguracionSistemaDTO> {
  const raiz = await prisma.configuracionSistema.findUnique({
    where: { id: 1 },
    include: {
      versionVigente: { include: incluirHorarios },
    },
  });

  if (!raiz) throw new ConfiguracionSistemaNoDisponibleError();

  const configuracion = convertirVersion(raiz.versionVigente);
  if (!esConfiguracionCompleta(configuracion)) {
    throw new ConfiguracionSistemaNoDisponibleError();
  }

  return configuracion;
}

export async function listarVersionesConfiguracion(): Promise<ConfiguracionSistemaDTO[]> {
  const versiones = await prisma.configuracionSistemaVersion.findMany({
    include: incluirHorarios,
    orderBy: { numero: "desc" },
  });

  return versiones.map(convertirVersion);
}

export async function obtenerVersionConfiguracion(
  id: number,
): Promise<ConfiguracionSistemaDTO | null> {
  if (!Number.isInteger(id) || id <= 0) return null;

  const version = await prisma.configuracionSistemaVersion.findUnique({
    where: { id },
    include: incluirHorarios,
  });

  return version ? convertirVersion(version) : null;
}

export async function crearVersionConfiguracion(
  input: ConfiguracionSistemaInput,
  usuario: string,
): Promise<ConfiguracionSistemaDTO> {
  const horarios = input.horarios.map(normalizarHorario);
  const datos = { ...input, horarios };
  const errores = validarConfiguracionSistema(datos);

  if (errores.length > 0) {
    throw new Error(errores.map((error) => error.mensaje).join(" "));
  }

  const version = await prisma.$transaction(async (tx) => {
    const raiz = await tx.configuracionSistema.findUnique({
      where: { id: 1 },
      include: { versionVigente: { select: { numero: true } } },
    });

    if (!raiz) throw new ConfiguracionSistemaNoDisponibleError();

    const creada = await tx.configuracionSistemaVersion.create({
      data: {
        numero: raiz.versionVigente.numero + 1,
        factor_horas_extras: datos.factorHorasExtras,
        factor_horas_dobles: datos.factorHorasDobles,
        factor_horas_triples: datos.factorHorasTriples,
        horas_feriado: datos.horasFeriado,
        creado_por: usuario,
        horarios: {
          create: horarios.map((horario) => ({
            dia_semana: horario.diaSemana,
            laborable: horario.laborable,
            hora_entrada: horario.horaEntrada,
            hora_salida: horario.horaSalida,
            horas_almuerzo: horario.horasAlmuerzo,
          })),
        },
      },
      include: incluirHorarios,
    });

    await tx.configuracionSistema.update({
      where: { id: 1 },
      data: { version_vigente_id: creada.id },
    });

    return creada;
  });

  return convertirVersion(version);
}
