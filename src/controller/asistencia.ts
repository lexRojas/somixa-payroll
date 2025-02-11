export const loadAsistencia = async () => {
  const response = await fetch("/api/asistencia");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
