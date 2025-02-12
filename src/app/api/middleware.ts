// pages/api/usuarios.ts

import { NextApiRequest, NextApiResponse } from "next";
import Cors from "cors";

// Inicializar el middleware de CORS
const cors = Cors({
  methods: ["GET", "POST", "PUT", "DELETE"], // Métodos permitidos
  origin: "https://somixa.vercel.app", // Permitir solo solicitudes de tu dominio
});

// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
const runCors = (req: NextApiRequest, res: NextApiResponse, next: Function) => {
  cors(req, res, (result) => {
    if (result instanceof Error) {
      return res.status(500).json({ message: "Error de CORS" });
    }
    next();
  });
};

// Función para manejar las solicitudes
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  // Ejecutar CORS
  await new Promise((resolve) => runCors(req, res, resolve));

  // Verificación del origen
  const origin = req.headers.origin || req.headers.referer;

  if (origin !== "https://somixa.vercel.app") {
    return res.status(403).json({ message: "Acceso denegado" });
  }

  if (req.method === "GET") {
    return res.status(200).json({ message: "Acceso permitido" });
  } else {
    return res.status(405).json({ message: "Método no permitido" });
  }
}
