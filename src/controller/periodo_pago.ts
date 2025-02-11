export const loadPeriodoPagoActivo = async () => {
  const response = await fetch("/api/periodo_pago_activo");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
