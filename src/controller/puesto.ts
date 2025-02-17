export const loadPuesto = async () => {
  const response = await fetch("/api/catalogos/puesto");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
