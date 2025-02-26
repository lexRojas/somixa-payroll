"use server";

import "dotenv/config";

/**
 * GENERA REPORTE DE CARBONE
 * @param REPORT_ID
 * @param data
 */
export async function generarReporte<T extends Record<string, unknown>>(
  REPORT_ID: string,
  data: T,
) {
  try {
    const CARBONE_API_KEY = process.env.NEXT_PUBLIC_CARBONE_API_KEY;

    // 1️⃣ Enviar solicitud para generar el reporte
    const response = await fetch(`https://api.carbone.io/render/${REPORT_ID}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${CARBONE_API_KEY}`,
      },
      body: JSON.stringify({ data: data, convertTo: "pdf" }),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(`Carbone Error (${response.status}): ${result.error}`);
    }

    const renderId = result.data.renderId;

    // 2️⃣ Construir la URL de descarga
    const downloadUrl = `https://api.carbone.io/render/${renderId}`;
    return downloadUrl;
  } catch (error) {
    console.log(error);
  }
}
