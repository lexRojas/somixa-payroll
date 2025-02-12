import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const origin = req.nextUrl.origin;

  console.log("middleware...." + origin);
  // Excluir rutas estáticas y de la API
  if (
    pathname.startsWith("/_next/") || // Archivos estáticos de Next.js
    pathname.startsWith("/api/") || // Rutas de la API
    pathname.startsWith("/favicon.ico") // Favicon
  ) {
    if (pathname.startsWith("/api/")) {
      if (origin != "https://somixa.vercel.app/") {
        return NextResponse.redirect(new URL("/acceso_denegado", req.url));
      }
    } // Rutas de la API)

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
