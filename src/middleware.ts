import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Permitir POST /login (evita bucle infinito)
  if (req.method === "POST" && pathname === "/login") {
    return NextResponse.next();
  }

  // Excluir rutas estáticas y API
  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/api/") ||
    pathname.startsWith("/favicon.ico")
  ) {
    return NextResponse.next();
  }

  // Rutas públicas
  if (
    pathname === "/close" ||
    pathname === "/login" ||
    pathname === "/enroll"
  ) {
    return NextResponse.next();
  }

  const hasCookie = req.cookies.has("access_token");

  if (!hasCookie) {
    console.log("me devolvi...");
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Validar el JWT
  try {
    const token = req.cookies.get("access_token")?.value;
    const JWT_SECRET = process.env.JWT_SECRET!;
    await jwtVerify(token!, new TextEncoder().encode(JWT_SECRET));
    return NextResponse.next();
  } catch (err) {
    console.error("JWT expiró", err);

    // Borrar el cookie "access_token"
    const response = NextResponse.redirect(new URL("/close", req.url));
    response.cookies.set("access_token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      expires: new Date(0), // Establecer la expiración en el pasado
    });

    return response;
  }
}

export const config = {
  runtime: "nodejs",
  matcher: [
    "/((?!api|_next|__nextjs|static|favicon.ico|login$|enroll$|close$).*)",
  ],
};
