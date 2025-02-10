export const loadPuesto = async () => {
  const response = await fetch("/api/puesto");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
