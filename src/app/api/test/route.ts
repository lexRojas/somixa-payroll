import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const data = await prisma.test.findFirst({
    where: { id: 1 },
  });

  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { fecha, fecha2, valor, fecha_str } = body;

    const data = await prisma.test.create({
      data: {
        fecha: fecha,
        fecha2: fecha2,
        valor: valor,
        fecha_str: fecha_str,
      },
    });

    console.log(data);
    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ error: error });
  }
}
