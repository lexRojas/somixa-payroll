'use client'

import { serverAction_getDetallePagosDiarios } from "@/controller/serverAction"

export default function page() {



    const generarReporte = async () => {



        const datos = await serverAction_getDetallePagosDiarios(2025, 4)


        if (datos) {

            console.log(datos)

            const response = await fetch(`/api/reportes_test`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ REPORT_ID: '43f8bf662e0358152e9e6d3f2c384908e79a3699b36f88ac513a3f1eceaed798', data: datos }),

            });



            const mblob = await response.blob()


            // Crear una URL temporal para el blob recibido
            const url = window.URL.createObjectURL(mblob);
            // Crear un elemento <a> para iniciar la descarga
            const a = document.createElement("a");
            a.href = url;
            a.download = "reporte.pdf"; // Nombre del archivo a descargar
            document.body.appendChild(a);
            a.click();
            // Limpiar: remover el elemento y liberar la URL creada
            a.remove();
            window.URL.revokeObjectURL(url);

        }
    }


    return (

        <div>
            <h1>Test de reporte            </h1>

            <button type="button"
                onClick={generarReporte}

            >Click</button>


        </div>
    )
}