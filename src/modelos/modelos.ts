import { LibroDeducciones, Persona, Proyecto, Puesto } from "@prisma/client";

export interface Usuario {
  nombre: string;
  login: string;
  password: string;
  perfil: string;
  activo: boolean;
}

export interface Empleado_interface {
  idempleado: number;
  activo: boolean;
  codigo_empleado: string;
  cuenta_bancaria: string;
  desempeno: string;
  fecha_exclusion: string;
  fecha_inclusion: string;
  fecha_ingreso: string;
  fecha_salida: string;
  fecha_salida_esperada: string;
  forma_de_pago: number;
  funcion: string;
  numero_transaccion: string;
  salario: number;
  tipo_contrato: string;
  tipo_jornada: number;
  banco_idbanco: number;
  persona_idpersona: number;
  poliza_numero_poliza: string;
  proyecto_presupuesto: number;
  puesto_idpuesto: number;
  terminacion_idterminacion: number;
  unidad_pago: number;
  persona: Persona;
  proyecto: Proyecto;
  puesto: Puesto;
}

export interface Vista_Empleados {
  idpersona: number;
  idempleado: number;
  codigo_empleado: string;
  nombre_completo: string;
  proyecto: string;
  idpuesto: number;
  descripcion: string;
  fecha_ingreso: string;
}

export interface registro_pagos_interfase {
  idempleado: number;
  idperiodopago: string;

  asistencia1: string;
  asistencia2: string;
  asistencia3: string;
  asistencia4: string;
  asistencia5: string;
  asistencia6: string;
  asistencia7: string;

  tipoPago1: string;
  tipoPago2: string;
  tipoPago3: string;
  tipoPago4: string;
  tipoPago5: string;
  tipoPago6: string;
  tipoPago7: string;

  fecha1: string;
  horaInicio1: string;
  horaFinal1: string;
  almuerzo1: number;

  fecha2: string;
  horaInicio2: string;
  horaFinal2: string;
  almuerzo2: number;

  fecha3: string;
  horaInicio3: string;
  horaFinal3: string;
  almuerzo3: number;

  fecha4: string;
  horaInicio4: string;
  horaFinal4: string;
  almuerzo4: number;

  fecha5: string;
  horaInicio5: string;
  horaFinal5: string;
  almuerzo5: number;

  fecha6: string;
  horaInicio6: string;
  horaFinal6: string;
  almuerzo6: number;

  fecha7: string;
  horaInicio7: string;
  horaFinal7: string;
  almuerzo7: number;

  horas_ordinarias1: number;
  horas_ordinarias2: number;
  horas_ordinarias3: number;
  horas_ordinarias4: number;
  horas_ordinarias5: number;
  horas_ordinarias6: number;
  horas_ordinarias7: number;

  horas_extras1: number;
  horas_extras2: number;
  horas_extras3: number;
  horas_extras4: number;
  horas_extras5: number;
  horas_extras6: number;
  horas_extras7: number;
}

export type vista_deducciones_particulares_type = {
  idpersona: number;
  idempleado: number;
  codigo_empleado: string;
  nombre_completo: string;
  iddeduccionesparticulares: number;
  descripcion: string;
  monto: number;
  periodopago_idperiodopago: string;
};

export interface Persona_interface {
  idpersona: number;
  apellido1: string;
  apellido2: string;
  condicion: string;
  direccion: string | null;
  correo_electronico: string | null;
  genero: string;
  nombre1: string;
  nombre2: string | null;
  nombre_completo: string;
  telefono: string | null;
  tipoasegurado: string | null;
  estado_civil_idestado_civil1: number;
  nacionalidad_id_nacionalidad: number;
}

export interface LibroSalarios_interface {
  idlibrosalarios: number;
  horas_dobles: number;
  horas_extras: number;
  horas_feriadosnobl: number;
  horas_feriadosobl: number;
  horas_ordinarias: number;
  horas_triples: number;
  monto_deducciones_asignadas: number;
  monto_deducciones_ley: number;
  monto_deducciones_prestamos: number;
  monto_dobles: number;
  monto_extras: number;
  monto_feriadonobl: number;
  monto_feriadosobl: number;
  monto_ordinario: number;
  monto_salario_bruto: number;
  monto_salario_neto: number;
  monto_triple: number;
  empleado_idempleado: number;
  periodopago_idperiodopago: string;
  empleado: Empleado_interface;
  LibroDeducciones: LibroDeducciones[];
  dias_TRA: number | null;
  dias_AUS: number | null;
  dias_DES: number | null;
  dias_FER: number | null;
  dias_VAC: number | null;
}

export type VistaPlanillasType = {
  periodo: string; // Suponiendo que el periodo es un string, si es un número, cambiar a number
  empleado_idempleado: number;
  nombre_completo: string;
  tipo_pago: "Hora" | "Mensual"; // Según los valores en la consulta
  salario: number;
  TRA: number; // Asistencias por trabajo
  AUS: number; // Asistencias por ausencias
  DES: number; // Descansos
  FER: number; // Feriados
  VAC: number; // Vacaciones
  horas_ord: number; // Horas ordinarias
  horas_ext: number; // Horas extras
  horas_dobles: number; // Horas dobles
  horas_triples: number; // Horas triples
  horas_feriado: number; // Horas en feriado
};

export type PeriodosPlanillasType = {
  periodo: string;
  fecha_inicio: string;
  fecha_final: string;
};

export type RegistoPagosGeneralType = {
  idregistropagos: number;
  fecha: string; // Se recomienda usar string en formato 'YYYY-MM-DD' si no necesitas manejarlo como string en TS
  horas_ordinarias: number;
  horas_extras: number;
  idsiglaasistencia: string;
  empleado_idempleado: number;
  periodopago_idperiodopago: string;
  tipo_pago: string;
  p_mes: string;
};
