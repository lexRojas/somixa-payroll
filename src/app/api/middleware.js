// pages/api/usuarios.js

import Cors from "cors";

// Inicializar el middleware de CORS
const cors = Cors({
  methods: ["GET", "POST", "PUT", "DELETE"], // Métodos permitidos
  origin: "https://somixa.vercel.app", // Permitir solo solicitudes de tu dominio
});

const runCors = (req, res, next) => {
  cors(req, res, (result) => {
    if (result instanceof Error) {
      return res.status(500).json({ message: "Error de CORS" });
    }
    next();
  });
};

// Función para manejar las solicitudes
export default async function handler(req, res) {
  await new Promise((resolve) => runCors(req, res, resolve));

  if (req.method === "GET") {
    res.status(200).json({ message: "Acceso permitido" });
  } else {
    res.status(405).json({ message: "Método no permitido" });
  }
}
