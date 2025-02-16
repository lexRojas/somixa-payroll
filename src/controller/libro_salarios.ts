import { LibroSalarios } from "@prisma/client";
import { CRUD_Type } from "./tipos";

//libroSalarios extendido con empleados y persona
export const loadLibroSalarios_tabla = async () => {
  const response = await fetch("/api/libro_salarios_tabla");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

//libroSalarios extendido con empleados y persona
export const loadLibroSalarios_tabla_empleado = async (
  idperiodopago: string,
  idempleado: number,
) => {
  const response = await fetch(
    `/api/libro_salarios_tabla/${idperiodopago}/${idempleado}`,
  );
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

//libroSalarios extendido con empleados y persona
export const loadLibroSalarios_planilla = async (idperiodopago: string) => {
  const response = await fetch(`/api/libro_salarios_planilla/${idperiodopago}`);
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

//guardar persona
export const guardarLibroSalarios = async (
  data: LibroSalarios,
): Promise<LibroSalarios | null> => {
  try {
    const response = await fetch("/api/libro_salarios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      return response.json();
    } else {
      return null;
    }
  } catch {
    return null;
  }
};

//modificar datos
export const borrarLibroSalarios_x_PeriodoPlanilla = async (
  idperiodopago: string,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/libro_salarios/${idperiodopago}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (response.ok) {
      return CRUD_Type.OK;
    } else {
      return CRUD_Type.ERROR;
    }
  } catch {
    return CRUD_Type.ERROR;
  }
};
