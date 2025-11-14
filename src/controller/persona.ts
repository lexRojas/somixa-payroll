import { Persona } from "@prisma/client";
import { CRUD_Type } from "./tipos";

//guardar persona
export const guardarPersona = async (persona: Persona): Promise<CRUD_Type> => {
  try {
    const response = await fetch("/api/persona", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(persona),
    });
    if (response.ok) {
      return CRUD_Type.OK;
    } else {
      if (response.status == 409) {
        return CRUD_Type.DUPLICATE;
      } else {
        console.log(response.status);
        return CRUD_Type.ERROR;
      }
    }
  } catch (error) {
    console.log(error);

    return CRUD_Type.ERROR;
  }
};

//modificar datos
export const modificarPersona = async (
  persona: Persona,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/persona/${persona.idpersona}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(persona),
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
    const response = await fetch(`/api/persona/${id}`, {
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
