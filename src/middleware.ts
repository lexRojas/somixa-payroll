import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const origin = req.headers.get("origin") || req.headers.get("referer");

  // Verificar si el origen es permitido
  if (origin !== "https://somixa.vercel.app") {
    return new NextResponse("Acceso denegado", { status: 403 });
  }

  // Crear una respuesta con las cabeceras CORS necesarias
  const res = NextResponse.next();
  res.headers.set("Access-Control-Allow-Origin", origin || "*");
  res.headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization",
  );
  res.headers.set("Access-Control-Allow-Credentials", "true");

  // Responder a las solicitudes OPTIONS para la pre-solicitud CORS
  if (req.method === "OPTIONS") {
    return new NextResponse(null, { status: 200 });
  }

  // Excluir rutas estáticas y de la API
  if (
    pathname.startsWith("/_next/") || // Archivos estáticos de Next.js
    pathname.startsWith("/api/") || // Rutas de la API
    pathname.startsWith("/favicon.ico") // Favicon
  ) {
    return NextResponse.next();
  }

  const cookieStore = await cookies();
  const hasCookie = cookieStore.has("access_token");

  if (pathname === "/login") {
    return NextResponse.next();
  } else {
    if (hasCookie) {
      const token = cookieStore.get("access_token");
      const JWT_SECRET = process.env.JWT_SECRET;

      try {
        await jwtVerify(token!.value, new TextEncoder().encode(JWT_SECRET!));
      } catch (e) {
        console.error({ mensaje: "jwt expiro", error: e });
        return NextResponse.redirect(new URL("/login", req.url));
      }

      return NextResponse.next();
    } else {
      console.log("me devolvi... ");
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }
}

// Define qué rutas deben pasar por este middleware
export const config = {
  runtime: "nodejs", // desactiva el Edge Runtime
  matcher: ["/:path*"],
};
