import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import type { RefObject } from "react";

// Definir el tipo del parámetro `component`, que es una referencia a un elemento HTML
export const converPDF = (
  component: RefObject<HTMLElement|null>,
  nameFile: string,
): void => {
  const input = component.current;

  // Verificamos si el componente existe para evitar posibles errores
  if (!input) {
    console.error("El componente no está disponible");
    return;
  }

  html2canvas(input, { scale: 1 }).then((canvas: HTMLCanvasElement) => {
    const imgData = canvas.toDataURL("image/jpeg", 1);
    const pdf = new jsPDF();

    const xOffset = 10;
    const yOffset = 10;
    const imgWidth = pdf.internal.pageSize.getWidth() * 0.9; // Ancho de la página menos márgenes
    const imgHeight = 150; // Mantener la proporción de la imagen

    console.log(imgWidth);
    console.log(imgHeight);

    // Agregar la imagen al PDF
    pdf.addImage(imgData, "PNG", xOffset, yOffset, imgWidth, imgHeight);

    pdf.addImage({
      imageData: imgData,
      format: "PNG",
      x: xOffset,
      y: yOffset,
      width: imgWidth,
      height: imgHeight,
    });
    // Añadir la imagen al PDF

    // Guardar el archivo PDF con el nombre 'boleta.pdf'
    pdf.save(nameFile);
  });
};
