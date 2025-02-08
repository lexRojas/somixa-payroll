import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ idpersona: number }> },
): Promise<NextResponse> {
  try {
    const { idpersona } = await params;

    if (!idpersona) {
      return NextResponse.json({ error: "Faltan ID" }, { status: 400 });
    }
    console.log(idpersona);
    const compras = await prisma.persona.delete({
      where: { idpersona: Number(idpersona.toString()) },
    });

    return NextResponse.json(compras, { status: 200 });
  } catch (e) {
    console.error({ mensaje: "Error en el servidor:" + e });
    return NextResponse.json({ error: "Error ->" + e }, { status: 500 });
  }
}
