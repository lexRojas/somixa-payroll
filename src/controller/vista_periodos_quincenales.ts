export const loadVistaPeriodosQuincenales = async () => {
  try {
    const response = await fetch(`/api/periodos_quincenales`, {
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
