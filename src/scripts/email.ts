import nodemailer from "nodemailer";

/**
 * Envía un correo con contenido HTML a una lista de destinatarios.
 * @param toEmails Lista de correos a los que se enviará el mensaje.
 * @param subject Asunto del correo.
 * @param htmlBody Contenido HTML del correo.
 * @returns Promesa que resuelve si el correo fue enviado correctamente.
 */
export async function sendEmail(
  toEmails: string[],
  subject: string,
  htmlBody: string,
): Promise<void> {
  try {
    // Configuración del transporte
    // (SMTP)

    console.log(process.env.EMAIL_USER);

    const transporter = nodemailer.createTransport({
      service: "gmail", // Puedes cambiarlo según tu proveedor
      auth: {
        user: process.env.EMAIL_USER, // Tu correo
        pass: process.env.EMAIL_PASS, // Tu contraseña o App Password
      },
    });

    // Opciones del correo
    const mailOptions = {
      from: `"Soporte" <${process.env.EMAIL_USER}>`, // Remitente
      to: toEmails.join(","), // Convertir array a string separado por comas
      subject: subject,
      html: htmlBody,
    };

    // Enviar el correo
    const info = await transporter.sendMail(mailOptions);
    console.log("Correo enviado:", info.messageId);
  } catch (error) {
    console.error("Error enviando correo:", error);
  }
}

// Ejemplo de uso
const recipients = ["ejemplo1@email.com", "ejemplo2@email.com"];
const emailSubject = "Prueba de Correo";
const emailHtml = `<h1>¡Hola!</h1><p>Este es un mensaje de prueba con HTML.</p>`;

// Llamar a la función
sendEmail(recipients, emailSubject, emailHtml)
  .then(() => console.log("Correo enviado con éxito"))
  .catch((err) => console.error("Error al enviar el correo", err));
