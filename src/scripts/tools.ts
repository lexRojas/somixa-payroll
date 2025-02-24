export function dateFromISOString(fecha: string): Date {
  // Obtener el día, mes y año

  const dia = parseInt(fecha.split("-")[2]);
  const mes = parseInt(fecha.split("-")[1]) - 1;
  const anio = parseInt(fecha.split("-")[0]);

  // Formatear la fecha en el formato 'dd-mm-YYYY'
  const fechaFormateada = new Date(anio, mes, dia);

  return fechaFormateada;
}

export function convertDateToDDMMYYYY(fecha: Date): string {
  const newDate = new Date(fecha);

  // Obtener el día, mes y año

  const dia = newDate.getUTCDate();
  const mes = newDate.getMonth() + 1; // Los meses comienzan en 0
  const anio = newDate.getFullYear();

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

  // Formatear la fecha en el formato 'YYY-mm-dd'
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

/**
 *
 * @param fecha YYYY-MM-DD
 * @returns DATE
 */
export function convertDateFromString(fecha: string): Date {
  const yy = parseInt(fecha.split("-")[0]);
  const mm = parseInt(fecha.split("-")[1]) - 1;
  const dd = parseInt(fecha.split("-")[2]);

  // Formatear la fecha en el formato 'dd-mm-YYYY'
  const fechaFormateada = new Date(yy, mm, dd);

  return fechaFormateada;
}

export function getFormateDate(fecha: string): string {
  if (fecha) {
    const yy = fecha.split("-")[0];
    const mm = fecha.split("-")[1].padStart(2, "0");
    const dd = fecha.split("-")[2].padStart(2, "0");

    // Formatear la fecha en el formato 'dd-mm-YYYY'
    const fechaFormateada = `${dd}-${mm}-${yy}`;

    return fechaFormateada;
  } else {
    return "00-00-0000";
  }
}

export function formatDateDDMM(date: Date): string {
  const day = date.getDate().toString().padStart(2, "0"); // Asegura que el día tiene dos dígitos
  const monthNames = [
    "Ene",
    "Feb",
    "Mar",
    "Abr",
    "May",
    "Jun",
    "Jul",
    "Ago",
    "Sep",
    "Oct",
    "Nov",
    "Dic",
  ];
  const month = monthNames[date.getMonth()]; // Obtiene el nombre del mes

  return `${day}-${month}`;
}

export function formatTime(date: Date) {
  const hours = String(date.getHours()).padStart(2, "0"); // Asegura que tenga 2 dígitos
  const minutes = String(date.getMinutes()).padStart(2, "0"); // Asegura que tenga 2 dígitos
  return `${hours}:${minutes}`;
}

export function convertirAHoraCompleta(fecha: Date, hora_: string) {
  const [hora, min] = hora_.split(":"); // Separa la hora y los minutos

  const año = fecha.getUTCFullYear(); // Año UTC
  const mes = fecha.getUTCMonth(); // Mes UTC (0-11)
  const dia = fecha.getUTCDate(); // Día UTC
  const horas = Number.parseInt(hora); // Hora (14:00)
  const minutos = Number.parseInt(min); // Minutos (30)

  const nueva_fecha = new Date(año, mes, dia, horas, minutos);
  return new Date(nueva_fecha);
}

export function calcularDiferenciaEnHoras(
  hora_inicio: string,
  hora_final: string,
): number {
  const [hh_inicio, mm_inicio] = hora_inicio.split(":"); // Separa la hora y los minutos
  const [hh_final, mm_final] = hora_final.split(":"); // Separa la hora y los minutos

  const hh_inicio_num = Number.parseInt(hh_inicio);
  const mm_inicio_num = Number.parseInt(mm_inicio);

  const hh_final_num = Number.parseInt(hh_final);
  const mm_final_num = Number.parseInt(mm_final);

  const resultado =
    (hh_final_num * 60 + mm_final_num - (hh_inicio_num * 60 + mm_inicio_num)) /
    60;

  return resultado;
}

/**
 * @description Toma los datos de date de Prima y los convierte a fecha sin importat UTC
 * @param fecha
 * @returns fecha tipo Date sin UTC
 */
export function extraerFechaFromPrismaDate(fecha: Date) {
  // Obtener el día, mes y año
  const dd = fecha.getUTCDate();
  const mm = fecha.getMonth(); // Los meses comienzan en 0
  const yy = fecha.getFullYear();

  return new Date(yy, mm, dd);
}

export function extraerFechaToStr(fecha: Date): string {
  // Obtener el día, mes y año

  const newDate: Date = new Date(fecha);

  const dd = newDate.getUTCDate();
  const mm = newDate.getMonth() + 1; // Los meses comienzan en 0
  const yy = newDate.getFullYear();

  const fecha_str = `${dd.toString().padStart(2, "0")}-${mm.toString().padStart(2, "0")}-${yy}`;

  return fecha_str;
}

export function converDateTo_yyyy_MM_dd(fecha: Date): string {
  const newDate: Date = new Date(fecha);

  const dd = newDate.getUTCDate();
  const mm = newDate.getMonth() + 1; // Los meses comienzan en 0
  const yy = newDate.getFullYear();

  const fecha_str = `${yy}-${mm.toString().padStart(2, "0")}-${dd.toString().padStart(2, "0")}`;

  return fecha_str;
}

export const isString = (value: unknown): value is string =>
  typeof value === "string";
export const isBoolean = (value: unknown): value is boolean =>
  typeof value === "boolean";

export const isNumber = (value: unknown): value is number =>
  typeof value === "number";
