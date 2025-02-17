import { Asistencia } from "@prisma/client";
import { CRUD_Type } from "./tipos";

export const loadAsistencia = async (): Promise<Asistencia[]> => {
  const response = await fetch("/api/catalogos/asistencia");
  if (response.ok) {
    const data = await response.json();
    return data;
  } else {
    return [];
  }
};

export const modificarAsistencia = async (
  data: Asistencia,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/catalogos/asistencia/${data.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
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

export const guardarAsistencia = async (
  data: Asistencia,
): Promise<Asistencia | null> => {
  try {
    const response = await fetch(`/api/catalogos/asistencia`, {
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

export const borrarAsistencia = async (id: number): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/catalogos/asistencia/${id}`, {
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
