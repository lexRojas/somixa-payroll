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
