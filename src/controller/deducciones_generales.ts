export const loadDeduccionesGenerales = async () => {
  const response = await fetch(`/api/deducciones_generales`);
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
