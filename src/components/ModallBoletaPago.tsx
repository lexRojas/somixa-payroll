
"use client";

import { loadLibroSalarios_tabla_empleado } from "@/controller/libro_salarios";
import { LibroSalarios_interface } from "@/modelos/modelos";
import { Button, Modal } from "flowbite-react";
import { useEffect, useRef, useState } from "react";
import BoletaPago from "./BoletaPago";
import { converPDF } from "@/scripts/converPDF";

type ModalBoletaPagoProps = {
    onClose: () => void;
    show: boolean;
    idempleado: number;
    idperiodopago: string;
};


export function ModalBoletaPago(props: ModalBoletaPagoProps) {

    const { onClose, show, idempleado, idperiodopago } = props
    const [libroSalario, setLibroSalario] = useState<LibroSalarios_interface | null>(null)
    const containerRef = useRef<HTMLDivElement>(null)


    useEffect(() => {
        const loadData = async () => {
            const libroSalarios_tabla: LibroSalarios_interface = await loadLibroSalarios_tabla_empleado(idperiodopago, idempleado)
            setLibroSalario(libroSalarios_tabla)
        }
        loadData()
    }, [])




    function generarPDF(): void {

        const nameFile = `BOLETA-${libroSalario?.periodopago_idperiodopago}-${libroSalario?.empleado.persona.nombre_completo}`

        converPDF(containerRef, nameFile)
    }

    return (
        <>

            <Modal show={show} size="4xl" onClose={onClose} popup>
                <Modal.Header />
                <Modal.Body>
                    <div className="text-center">


                        <div ref={containerRef}>
                            {libroSalario && <BoletaPago libroSalario={libroSalario} />}
                        </div>


                        <div className="flex justify-center gap-4 mt-5">
                            <Button color="failure" onClick={generarPDF} >
                                Generar PDF
                            </Button>
                            <Button color="gray" onClick={() => onClose()} >
                                SALIR
                            </Button>
                        </div>
                    </div>
                </Modal.Body>

            </Modal>
        </>
    );
}
