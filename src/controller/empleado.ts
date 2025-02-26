import { Empleado } from "@prisma/client";
import { CRUD_Type } from "./tipos";

export const loadVistaEmpleados = async () => {
  const response = await fetch("/api/vista_empleados");
  if (response.ok) {
    const data = await response.json();
    return data;
  } else {
    return [];
  }
};

export const loadEmpleadoActivos = async () => {
  const response = await fetch(`/api/empleados_activos`);
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

//guardar persona
export const guardarEmpleado = async (
  empleado: Empleado,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch("/api/empleado", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(empleado),
    });

    console.log(JSON.stringify(empleado));
    if (response.ok) {
      return CRUD_Type.OK;
    } else {
      if (response.status == 409) {
        return CRUD_Type.DUPLICATE;
      } else {
        return CRUD_Type.ERROR;
      }
    }
  } catch {
    return CRUD_Type.ERROR;
  }
};

//modificar datos
export const modificarEmpleado = async (
  empleado: Empleado,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/empleado/${empleado.idempleado}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(empleado),
    });
    if (response.ok) {
      return CRUD_Type.OK;
    } else {
      if (response.status == 404) {
        return CRUD_Type.NOT_EXIST;
      } else {
        return CRUD_Type.ERROR;
      }
    }
  } catch {
    return CRUD_Type.ERROR;
  }
};

// Borrar datos
export const borrarPersona = async (id: number): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/empleado/${id}`, {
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
