export const loadBanco = async () => {
  const response = await fetch("/api/banco");
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
