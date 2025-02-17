export const loadProyecto = async () => {
  const response = await fetch("/api/catalogos/proyecto");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
