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
