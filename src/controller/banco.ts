import { Banco } from "@prisma/client";
import { CRUD_Type } from "./tipos";

export const loadBanco = async () => {
  const response = await fetch("/api/catalogos/banco");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

export const modificarBanco = async (data: Banco): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/catalogos/banco/${data.idbanco}`, {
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

export const guardarBanco = async (data: Banco): Promise<Banco | null> => {
  try {
    const response = await fetch(`/api/catalogos/banco`, {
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

export const borrarBanco = async (id: number): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/catalogos/banco/${id}`, {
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
