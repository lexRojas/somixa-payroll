export const loadEstadoCivil = async () => {
  const response = await fetch("/api/estado_civil");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
