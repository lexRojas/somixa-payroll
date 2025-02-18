import { Poliza } from "@prisma/client";
import { CRUD_Type } from "./tipos";

export const loadPoliza = async () => {
  const response = await fetch("/api/catalogos/poliza");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

export const modificarPoliza = async (data: Poliza): Promise<CRUD_Type> => {
  try {
    const response = await fetch(
      `/api/catalogos/poliza/${data.numero_poliza}`,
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

export const guardarPoliza = async (data: Poliza): Promise<Poliza | null> => {
  try {
    const response = await fetch(`/api/catalogos/poliza`, {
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

export const borrarPoliza = async (id: string): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/catalogos/poliza/${id}`, {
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
