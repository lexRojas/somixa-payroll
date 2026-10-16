export type HorarioSistema = {
  diaSemana: number;
  laborable: boolean;
  horaEntrada: string;
  horaSalida: string;
  horasAlmuerzo: number;
};

export type ConfiguracionSistemaInput = {
  factorHorasExtras: number;
  factorHorasDobles: number;
  factorHorasTriples: number;
  horasFeriado: number;
  horarios: HorarioSistema[];
};

export type ConfiguracionSistemaDTO = ConfiguracionSistemaInput & {
  versionId: number;
  numeroVersion: number;
  creadoPor: string;
  fechaCreacion: string;
};

export type ErrorConfiguracion = {
  campo: string;
  mensaje: string;
};

export type ResultadoConfiguracion<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; errores?: ErrorConfiguracion[] };

export const NOMBRES_DIAS = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
] as const;
