import { EstadoCivil } from "@prisma/client";
import { CRUD_Type } from "./tipos";

export const loadEstadoCivil = async () => {
  const response = await fetch("/api/catalogos/estado_civil");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

export const modificarEstadoCivil = async (
  data: EstadoCivil,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch(
      `/api/catalogos/estado_civil/${data.idestado_civil}`,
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

export const guardarEstadoCivil = async (
  data: EstadoCivil,
): Promise<EstadoCivil | null> => {
  try {
    const response = await fetch(`/api/catalogos/estado_civil`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      return null;
    }
  } catch {
    return null;
  }
};

export const borrarEstadoCivil = async (id: number): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/catalogos/estado_civil/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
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
