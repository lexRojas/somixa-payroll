import { DeduccionesParticulares } from "@prisma/client";
import { CRUD_Type } from "./tipos";

export const loadVistaDeduccionesPeriodo = async (periodo: string) => {
  const response = await fetch(`/api/vista_deducciones_periodo/${periodo}`);
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

export const loadVistaDeduccionesParticulares = async (
  periodo_pago: string,
) => {
  const response = await fetch(`/api/vista_deducciones/${periodo_pago}`);
  if (response.ok) {
    const data = await response.json();

    return data;
  }
};

//guardar persona
export const guardarDeduccionesParticulares = async (
  data: DeduccionesParticulares,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch("/api/deducciones_particulares", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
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
export const modificarDeduccionesParticulares = async (
  data: DeduccionesParticulares,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch(
      `/api/deducciones_particulares/${data.iddeduccionesparticulares}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );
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
export const borrarDeduccionesParticulares = async (
  iddeduccionesparticulares: number,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch(
      `/api/deducciones_particulares/${iddeduccionesparticulares}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    if (response.ok) {
      return CRUD_Type.OK;
    } else {
      return CRUD_Type.ERROR;
    }
  } catch {
    return CRUD_Type.ERROR;
  }
};
