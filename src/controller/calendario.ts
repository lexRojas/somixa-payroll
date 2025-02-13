export const loadCalendarioXPeriodoPago = async (idperiodopago: string) => {
  const response = await fetch(`/api/calendario/${idperiodopago}`);
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
