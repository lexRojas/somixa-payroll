export interface Usuario {
  nombre: string;
  login: string;
  password: string;
  perfil: string;
  activo: boolean;
}

export interface Empleado {
  activo: boolean;
  codigo_empleado: string;
  cuenta_bancaria: string;
  desempeno: string;
  fecha_exclusion: Date;
  fecha_inclusion: Date;
  fecha_ingreso: Date;
  fecha_salida: Date;
  fecha_salida_esperada: Date;
  forma_de_pago: number;
  funcion: string;
  numero_transaccion: string;
  salario: number;
  tipo_contrato: string;
  tipo_cuenta: number;
  banco_idbanco: number;
  persona_idpersona: number;
  poliza_numero_poliza: string;
  proyecto_presupuesto: number;
  puesto_idpuesto: number;
  terminacion_idterminacion: number;
  unidad_pago: number;
}

export interface Vista_Empleados {
  idpersona: number;
  idempleado: number;
  codigo_empleado: string;
  nombre_completo: string;
  proyecto: string;
  idpuesto: number;
  descripcion: string;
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

  fecha1: Date;
  horaInicio1: string;
  horaFinal1: string;
  alumerzo1: number;

  fecha2: Date;
  horaInicio2: string;
  horaFinal2: string;
  alumerzo2: number;

  fecha3: Date;
  horaInicio3: string;
  horaFinal3: string;
  alumerzo3: number;

  fecha4: Date;
  horaInicio4: string;
  horaFinal4: string;
  alumerzo4: number;

  fecha5: Date;
  horaInicio5: string;
  horaFinal5: string;
  alumerzo5: number;

  fecha6: Date;
  horaInicio6: string;
  horaFinal6: string;
  alumerzo6: number;

  fecha7: Date;
  horaInicio7: string;
  horaFinal7: string;
  alumerzo7: number;

  horaInicio1_date?: Date;
  horaFinal1_date?: Date;
  horaInicio2_date?: Date;
  horaFinal2_date?: Date;
  horaInicio3_date?: Date;
  horaFinal3_date?: Date;
  horaInicio4_date?: Date;
  horaFinal4_date?: Date;
  horaInicio5_date?: Date;
  horaFinal5_date?: Date;
  horaInicio6_date?: Date;
  horaFinal6_date?: Date;
  horaInicio7_date?: Date;
  horaFinal7_date?: Date;

  horas_ordinarias1?: number;
  horas_ordinarias2?: number;
  horas_ordinarias3?: number;
  horas_ordinarias4?: number;
  horas_ordinarias5?: number;
  horas_ordinarias6?: number;
  horas_ordinarias7?: number;

  horas_extras1?: number;
  horas_extras2?: number;
  horas_extras3?: number;
  horas_extras4?: number;
  horas_extras5?: number;
  horas_extras6?: number;
  horas_extras7?: number;
}
