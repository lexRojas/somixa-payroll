import { Nacionalidad } from "@prisma/client";
import { CRUD_Type } from "./tipos";

export const loadNacionalidad = async () => {
  const response = await fetch("/api/catalogos/nacionalidad");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

export const modificarNacionalidad = async (
  data: Nacionalidad,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch(
      `/api/catalogos/nacionalidad/${data.id_nacionalidad}`,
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

export const guardarNacionalidad = async (
  data: Nacionalidad,
): Promise<Nacionalidad | null> => {
  try {
    const response = await fetch(`/api/catalogos/nacionalidad`, {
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

export const borrarNacionalidad = async (id: number): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/catalogos/nacionalidad/${id}`, {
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
