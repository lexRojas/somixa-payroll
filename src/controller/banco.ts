export const loadBanco = async () => {
  const response = await fetch("/api/catalogos/banco");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
