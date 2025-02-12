// pages/api/usuarios.ts

import { NextApiRequest, NextApiResponse } from "next";

// Middleware de CORS
const cors = (req: NextApiRequest, res: NextApiResponse) => {
  const origin = req.headers.origin || req.headers.referer;

  // Verificar si la solicitud proviene del dominio permitido
  if (origin !== "https://somixa.vercel.app") {
    return res.status(403).json({ message: "Acceso denegado" });
  }

  // Añadir las cabeceras de CORS necesarias para permitir la solicitud
  res.setHeader("Access-Control-Allow-Origin", origin); // Permitir el dominio
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS"); // Métodos permitidos
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization"); // Encabezados permitidos
  res.setHeader("Access-Control-Allow-Credentials", "true"); // Permitir credenciales (si es necesario)

  // Si es una solicitud OPTIONS, responder con status 200
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
};

export async function GET(req: NextApiRequest, res: NextApiResponse) {
  // Ejecutar el middleware de CORS
  console.log("get......");
  cors(req, res);

  // Lógica para el método GET
  return res.status(200).json({ message: "Acceso permitido para GET" });
}

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  // Ejecutar el middleware de CORS
  cors(req, res);

  // Lógica para el método POST
  return res.status(200).json({ message: "Datos recibidos correctamente" });
}

export async function PUT(req: NextApiRequest, res: NextApiResponse) {
  // Ejecutar el middleware de CORS
  cors(req, res);

  // Lógica para el método PUT
  return res.status(200).json({ message: "Datos actualizados correctamente" });
}

export async function DELETE(req: NextApiRequest, res: NextApiResponse) {
  // Ejecutar el middleware de CORS
  cors(req, res);

  // Lógica para el método DELETE
  return res.status(200).json({ message: "Elemento eliminado correctamente" });
}
