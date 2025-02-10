export const getConsecutivo = async (): Promise<number> => {
  const response = await fetch("/api/consecutivo");
  if (response.ok) {
    const data: number = await response.json();
    return data;
  } else {
    return -1;
  }
};
