export const loadProyecto = async () => {
  const response = await fetch("/api/proyecto");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
