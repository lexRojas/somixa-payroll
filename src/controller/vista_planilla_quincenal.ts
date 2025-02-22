export const loadVistaPlanillaQuincenal = async (periodo: string) => {
  try {
    const response = await fetch(
      `/api/vista_planilla_quincenal/${periodo}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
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
