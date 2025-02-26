import { NextResponse } from "next/server";

const CARBONE_API_KEY = process.env.CARBONE_API_KEY_TEST;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log(body);
    const {
      REPORT_ID,
      lugar,
      personafirmacartas,
      calidades,
      puestopersonafc,
      nombre_empleado,
      cedula,
      fecha_entrada,
      fecha_salida,
      puesto,
      motivo,
      fecha_emision,
    } = body;

    const newData = {
      lugar: lugar,
      personafirmacartas: personafirmacartas,
      calidades: calidades,
      puestopersonafc: puestopersonafc,
      nombre_empleado: nombre_empleado,
      cedula: cedula,
      fecha_entrada: fecha_entrada,
      fecha_salida: fecha_salida,
      puesto: puesto,
      motivo: motivo,
      fecha_emision: fecha_emision,
    };

    const RPTID = REPORT_ID;

    // 1️⃣ Solicitar a Carbone la generación del reporte
    const renderResponse = await fetch(
      `https://api.carbone.io/render/${RPTID}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${CARBONE_API_KEY}`,
        },
        body: JSON.stringify({ data: newData, convertTo: "pdf" }),
      },
    );

    const renderResult = await renderResponse.json();
    if (!renderResponse.ok) {
      throw new Error(
        `Carbone Error (${renderResponse.status}): ${renderResult.error}`,
      );
    }

    const renderId = renderResult.data.renderId;
    // 2️⃣ Construir la URL de descarga del PDF
    const downloadUrl = `https://api.carbone.io/render/${renderId}`;

    // 3️⃣ Solicitar el PDF generado
    const pdfResponse = await fetch(downloadUrl, {
      headers: {
        Authorization: `Bearer ${CARBONE_API_KEY}`,
      },
    });

    if (!pdfResponse.ok) {
      const errorText = await pdfResponse.text();
      throw new Error(
        `Error al descargar el PDF: ${pdfResponse.status} ${errorText}`,
      );
    }

    // Obtenemos el PDF como buffer
    const pdfBuffer = await pdfResponse.arrayBuffer();

    // Configuramos las cabeceras para el archivo PDF
    const headers = new Headers();
    headers.set("Content-Type", "application/pdf");
    headers.set("Content-Disposition", 'attachment; filename="reporte.pdf"');

    // Retornamos la respuesta con el PDF
    return new NextResponse(Buffer.from(pdfBuffer), {
      status: 200,
      headers,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: error || "Internal Server Error" },
      { status: 500 },
    );
  }
}
