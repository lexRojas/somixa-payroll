import "server-only";

import { jwtVerify } from "jose";
import { cookies } from "next/headers";

export async function obtenerUsuarioSesion(): Promise<string | null> {
  const token = (await cookies()).get("access_token")?.value;
  const secreto = process.env.JWT_SECRET;

  if (!token || !secreto) return null;

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secreto),
    );
    return typeof payload.usuario === "string" && payload.usuario.length > 0
      ? payload.usuario
      : null;
  } catch {
    return null;
  }
}
