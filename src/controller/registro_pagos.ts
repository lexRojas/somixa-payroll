import { registro_pagos_interfase } from "@/modelos/modelos";
import { CRUD_Type } from "./tipos";

export const guardarRegistroPagos = async (
  registro_pagos: registro_pagos_interfase,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch("/api/registro_pagos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(registro_pagos),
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

export const loadRegistroPagos = async (
  idempleado: number,
  idperiodopago: string,
) => {
  const response = await fetch(
    `/api/registro_pagos/${idempleado}/${idperiodopago}`,
  );
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

export const loadRegistroPagosSemanal = async (idperiodopago: string) => {
  const response = await fetch(`/api/registro_pagos_periodo/${idperiodopago}`);
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

export const loadRegistroPagosGeneral = async (idperiodopago: string) => {
  const response = await fetch(`/api/registro_pagos_general/${idperiodopago}`);
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
