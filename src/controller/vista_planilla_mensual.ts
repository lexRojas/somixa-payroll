export const loadVistaPlanillaMensual = async (periodo: string) => {
  try {
    const response = await fetch(`/api/vista_planilla_mensual/${periodo}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      return [];
    }
  } catch {
    return [];
  }
};
