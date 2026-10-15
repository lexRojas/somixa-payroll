// REQ-LIQ-016 / REQ-LIQ-017: descarga del PDF de liquidación vía
// POST /api/carbone. Reutilizado por la pantalla de Terminaciones y por
// Ver Liquidaciones (procesar, aprobar y botón Ver).

export type ResultadoPDF = {
  ok: boolean;
  error?: string;
};

export async function descargarPDF(payload: unknown): Promise<ResultadoPDF> {
  try {
    const response = await fetch("/api/carbone", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get("content-type") ?? "";

    // Si la respuesta no es un PDF (error 401/500 de la API) no se descarga
    // nada: antes se guardaba el JSON de error como "reporte.pdf".
    if (!response.ok || !contentType.includes("application/pdf")) {
      return {
        ok: false,
        error: "No se pudo generar el PDF de la liquidación.",
      };
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "liquidacion.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);

    return { ok: true };
  } catch {
    return { ok: false, error: "Error de conexión al generar el PDF." };
  }
}
