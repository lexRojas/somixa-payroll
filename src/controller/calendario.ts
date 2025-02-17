export const loadCalendarioXPeriodoPago = async (idperiodopago: string) => {
  const response = await fetch(`/api/catalogos/calendario/${idperiodopago}`);
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
