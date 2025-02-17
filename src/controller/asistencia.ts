import { Asistencia } from "@prisma/client";

export const loadAsistencia = async (): Promise<Asistencia[]> => {
  const response = await fetch("/api/catalogos/asistencia");
  if (response.ok) {
    const data = await response.json();
    return data;
  } else {
    return [];
  }
};
