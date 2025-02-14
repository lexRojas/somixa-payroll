'use client'

import BoletaPago from "@/components/BoletaPago"
import { loadLibroSalarios_tabla_empleado } from "@/controller/libro_salarios"
import { LibroSalarios_interface } from "@/modelos/modelos"
import { converPDF } from "@/scripts/converPDF"
import { Button } from "flowbite-react"
import { useEffect, useRef, useState } from "react"


export default function first() {

    const [libroSalario, setLibroSalario] = useState<LibroSalarios_interface>()
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        loadData()

    }, [])


    const loadData = async () => {
        const libroSalarios_tabla: LibroSalarios_interface = await loadLibroSalarios_tabla_empleado("PLA0725", 79)

        console.log(libroSalarios_tabla)

        setLibroSalario(libroSalarios_tabla)
    }

    const generarBoletasPago = () => {


        converPDF(containerRef, "boleta_pago")


    }


    return (
        <div>
            <div ref={containerRef}>
                {libroSalario && <BoletaPago libroSalario={libroSalario} />}
            </div>
            <Button onClick={generarBoletasPago}                >
                Generar PDF</Button>
        </div>
    )

}