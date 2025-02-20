import { PeriodoPago } from "@prisma/client";
import { CRUD_Type } from "./tipos";

export const loadPeriodoPagoActivo = async () => {
  const response = await fetch("/api/periodo_pago_activo");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

export const loadPeriodoPago = async () => {
  const response = await fetch("/api/periodo_pago");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};

export const activarPeriodoPago = async (
  data: PeriodoPago,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch("/api/activar_periodo_pago", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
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

export const modificarPeriodoPago = async (
  data: PeriodoPago,
): Promise<CRUD_Type> => {
  try {
    const response = await fetch(
      `/api/periodo_pago/${data.idperiodopago}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );
    console.log(JSON.stringify(data))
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

export const guardarPeriodoPago = async (
  data: PeriodoPago,
): Promise<PeriodoPago | null> => {
  try {
    const response = await fetch(`/api/periodo_pago`, {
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

export const borrarPeriodoPago = async (id: string): Promise<CRUD_Type> => {
  try {
    const response = await fetch(`/api/periodo_pago/${id}`, {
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
