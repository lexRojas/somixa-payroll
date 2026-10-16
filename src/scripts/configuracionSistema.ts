import type {
  ConfiguracionSistemaDTO,
  ConfiguracionSistemaInput,
  ErrorConfiguracion,
  HorarioSistema,
} from "@/modelos/configuracionSistema";
import type { registro_pagos_interfase } from "@/modelos/modelos";
import {
  convertDateFromString,
  convertDateToYYYYMMDD,
} from "@/scripts/tools";

const HORA_REGEX = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

function horaAMinutos(hora: string): number | null {
  if (!HORA_REGEX.test(hora)) return null;
  const [horas, minutos] = hora.split(":").map(Number);
  return horas * 60 + minutos;
}

export function calcularDuracionJornada(
  horaEntrada: string,
  horaSalida: string,
  horasAlmuerzo: number,
): number | null {
  const entrada = horaAMinutos(horaEntrada);
  let salida = horaAMinutos(horaSalida);

  if (entrada === null || salida === null || !Number.isFinite(horasAlmuerzo)) {
    return null;
  }

  if (salida <= entrada) salida += 24 * 60;
  return (salida - entrada) / 60 - horasAlmuerzo;
}

export function normalizarHorario(horario: HorarioSistema): HorarioSistema {
  if (horario.laborable) return horario;
  return {
    ...horario,
    horaEntrada: "00:00",
    horaSalida: "00:00",
    horasAlmuerzo: 0,
  };
}

export function validarConfiguracionSistema(
  input: ConfiguracionSistemaInput,
): ErrorConfiguracion[] {
  const errores: ErrorConfiguracion[] = [];
  const factores = [
    ["factorHorasExtras", input.factorHorasExtras],
    ["factorHorasDobles", input.factorHorasDobles],
    ["factorHorasTriples", input.factorHorasTriples],
  ] as const;

  for (const [campo, valor] of factores) {
    if (!Number.isFinite(valor) || valor < 0.01 || valor > 10) {
      errores.push({ campo, mensaje: "El factor debe estar entre 0.01 y 10.00." });
    }
  }

  if (
    input.factorHorasExtras > input.factorHorasDobles ||
    input.factorHorasDobles > input.factorHorasTriples
  ) {
    errores.push({
      campo: "factores",
      mensaje: "Los factores deben mantener el orden extra ≤ doble ≤ triple.",
    });
  }

  if (!Number.isFinite(input.horasFeriado) || input.horasFeriado < 1 || input.horasFeriado > 12) {
    errores.push({
      campo: "horasFeriado",
      mensaje: "Las horas de feriado deben estar entre 1 y 12.",
    });
  }

  const dias = new Set(input.horarios.map((horario) => horario.diaSemana));
  if (
    input.horarios.length !== 7 ||
    dias.size !== 7 ||
    [...dias].some((dia) => !Number.isInteger(dia) || dia < 0 || dia > 6)
  ) {
    errores.push({
      campo: "horarios",
      mensaje: "Debe existir un horario único para cada día de domingo a sábado.",
    });
    return errores;
  }

  for (const original of input.horarios) {
    const horario = normalizarHorario(original);
    if (!horario.laborable) continue;

    if (!Number.isFinite(horario.horasAlmuerzo) || horario.horasAlmuerzo < 0) {
      errores.push({
        campo: `horarios.${horario.diaSemana}.horasAlmuerzo`,
        mensaje: "El almuerzo debe ser un número mayor o igual que cero.",
      });
      continue;
    }

    const duracion = calcularDuracionJornada(
      horario.horaEntrada,
      horario.horaSalida,
      horario.horasAlmuerzo,
    );

    if (duracion === null) {
      errores.push({
        campo: `horarios.${horario.diaSemana}`,
        mensaje: "Las horas deben usar el formato HH:mm.",
      });
    } else if (duracion <= 0 || duracion > 24) {
      errores.push({
        campo: `horarios.${horario.diaSemana}`,
        mensaje: "La duración neta debe ser mayor que cero y no mayor que 24 horas.",
      });
    }
  }

  return errores;
}

export function construirJornadaInicial(
  fechaInicio: string,
  idempleado: number,
  idperiodopago: string,
  configuracion: ConfiguracionSistemaDTO,
): registro_pagos_interfase {
  const base = convertDateFromString(fechaInicio);
  const valores: Record<string, string | number> = {};

  for (let indice = 0; indice < 7; indice += 1) {
    const fecha = new Date(base.getFullYear(), base.getMonth(), base.getDate() + indice);
    const horario = configuracion.horarios.find(
      (item) => item.diaSemana === fecha.getDay(),
    );

    if (!horario) {
      throw new Error("La configuración no contiene los siete horarios requeridos.");
    }

    const numero = indice + 1;
    valores[`fecha${numero}`] = convertDateToYYYYMMDD(fecha);
    valores[`asistencia${numero}`] = horario.laborable ? "TRA" : "DES";
    valores[`tipoPago${numero}`] = "";
    valores[`horaInicio${numero}`] = horario.horaEntrada;
    valores[`horaFinal${numero}`] = horario.horaSalida;
    valores[`almuerzo${numero}`] = horario.horasAlmuerzo;
    valores[`horas_ordinarias${numero}`] = 0;
    valores[`horas_extras${numero}`] = 0;
  }

  return {
    idempleado,
    idperiodopago,
    ...valores,
  } as registro_pagos_interfase;
}
