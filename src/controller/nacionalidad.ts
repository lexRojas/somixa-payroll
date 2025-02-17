export const loadNacionalidad = async () => {
  const response = await fetch("/api/catalogos/nacionalidad");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
