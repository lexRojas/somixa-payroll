export function convertDateToDDMMYYYY(fecha: Date): string {
  const mi_fecha = new Date(fecha);

  // Obtener el día, mes y año
  const dia = String(mi_fecha.getDate()).padStart(2, "0"); // Asegura que el día tenga dos dígitos
  const mes = String(mi_fecha.getMonth() + 1).padStart(2, "0"); // Los meses en JavaScript son 0-11, por eso sumamos 1
  const anio = mi_fecha.getFullYear();

  // Formatear la fecha en el formato 'dd-mm-YYYY'
  const fechaFormateada = `${dia}-${mes}-${anio}`;

  return fechaFormateada;
}

export function convertDateToYYYYMMDD(fecha: Date): string {
  const mi_fecha = new Date(fecha);

  // Obtener el día, mes y año
  const dia = String(mi_fecha.getDate()).padStart(2, "0"); // Asegura que el día tenga dos dígitos
  const mes = String(mi_fecha.getMonth() + 1).padStart(2, "0"); // Los meses en JavaScript son 0-11, por eso sumamos 1
  const anio = mi_fecha.getFullYear();

  // Formatear la fecha en el formato 'dd-mm-YYYY'
  const fechaFormateada = `${anio}-${mes}-${dia}`;

  return fechaFormateada;
}

export function daysBeetwenDates(fecha1: string, fecha2: string): number {
  const date1 = new Date(fecha1);
  const date2 = new Date(fecha2);

  // Obtener la diferencia en milisegundos
  const diferencia = date2.getTime() - date1.getTime();

  // Convertir la diferencia a días (1 día = 86400000 ms)
  const dias = diferencia / (1000 * 3600 * 24);

  return dias; // Resultado: 9
}

export function convertDateFrom(fecha: string): Date {
  const mi_fecha = new Date(fecha);
  return mi_fecha;
}
