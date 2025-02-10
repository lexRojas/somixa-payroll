export const loadPoliza = async () => {
  const response = await fetch("/api/poliza");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
