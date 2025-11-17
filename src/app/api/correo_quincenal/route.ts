"use server";

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import "dotenv/config";
import prisma from "@/app/lib/prisma";
import BoletaPago_static_quincenal from "@/components/BoletaPago_static_quincenal";
import { render } from "@react-email/render";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const { subject, idperiodopago, idempleado } = body;

  if (!subject || !idperiodopago || !idempleado) {
    return NextResponse.json({ error: "Faltan parámetros requeridos" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail", // Cambia si usas otro servicio
      auth: {
        user: process.env.EMAIL_USER, // Usa variables de entorno
        pass: process.env.EMAIL_PASS, // Usa una contraseña de aplicación
      },
    });

    const data = await prisma.libroSalarios.findFirst({
      where: {
        periodopago_idperiodopago: idperiodopago,
        empleado_idempleado: idempleado,
      },
      include: {
        empleado: {
          include: { persona: true, proyecto: true, puesto: true },
        },
        LibroDeducciones: true,
      },
    });

    const htmlContent = await BoletaPago_static_quincenal({
      libroSalario: data,
    });

    const textHTML = await render(htmlContent, {
      pretty: true,
    });

    const correo = data!.empleado.persona?.correo_electronico;

    if (correo) {
      const mailOptions = {
        from: `"Sistema Planillas SOMIXA" <${process.env.EMAIL_USER}>`,
        to: [correo], // Convertimos la lista de emails en string
        subject: subject,
        html: textHTML,
      };

      const info = await transporter.sendMail(mailOptions);

      return NextResponse.json({
        message: "Correo enviado",
        messageId: info.messageId,
      });
    }

    return NextResponse.json({
      message: "No se encontro direccion de correo",
      messageId: 0,
    });
  } catch (error) {
    console.error("Error enviando correo:", error);
    return NextResponse.json({ error: "Error al enviar el correo" });
  }
}
