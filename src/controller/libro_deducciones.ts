import { LibroDeducciones } from "@prisma/client";
import { CRUD_Type } from "./tipos";

//guardar persona
export const guardarLibroDeducciones = async (
  data: LibroDeducciones,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch("/api/libro_deducciones", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    console.log(JSON.stringify(data));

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
export const borrarLibroDeducciones_x_PeriodoPlanilla = async (
  idperiodopago: string,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/libro_deducciones/${idperiodopago}`, {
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
