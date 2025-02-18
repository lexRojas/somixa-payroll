import { Proyecto } from "@prisma/client";
import { CRUD_Type } from "./tipos";

export const loadProyecto = async () => {
  const response = await fetch("/api/catalogos/proyecto");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

export const modificarProyecto = async (data: Proyecto): Promise<CRUD_Type> => {
  try {
    const response = await fetch(
      `/api/catalogos/proyecto/${data.presupuesto}`,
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

export const guardarProyecto = async (
  data: Proyecto,
): Promise<Proyecto | null> => {
  try {
    const response = await fetch(`/api/catalogos/proyecto`, {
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

export const borrarProyecto = async (id: number): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/catalogos/proyecto/${id}`, {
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
