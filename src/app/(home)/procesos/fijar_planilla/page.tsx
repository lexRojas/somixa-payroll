'use client'

import { Spinner, HR, Button, Table } from "flowbite-react";
import { useRouter } from "next/navigation";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Roboto_Condensed } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { PeriodoPago } from "@prisma/client";
import { activarPeriodoPago, loadPeriodoPago, loadPeriodoPagoActivo } from "@/controller/periodo_pago";
import { CRUD_Type } from "@/controller/tipos";
import notify from "@/scripts/notify";
import { getFormateDate } from "@/scripts/tools";
import useInactivityLogout from "@/app/lib/hooks";


//Cargo el tipo de letra del titulo 
const roboto = Roboto_Condensed({

    style: 'normal',
    subsets: ['latin'],
    weight: '500'
})


export default function periodo() {

    useInactivityLogout()

    const navegate = useRouter()
    const [loadingInfo, setLoadingInfo] = useState(false)
    const [periodosPago, setPeriodosPago] = useState<PeriodoPago[]>()
    const [periodosPagoActivo, setPeriodosPagoActivo] = useState<PeriodoPago>()
    const [selected, setSelected] = useState<string | null>(null);
    const [isTableRendered, setIsTableRendered] = useState(false); // 🔹 Estado para controlar si la tabla se renderizó
    const rowRefs = useRef<{ [key: string]: HTMLTableRowElement | null }>({});

    //Defino el notificador 
    const notificador = new notify()


    useEffect(() => {

        setLoadingInfo(true)
        const loadData = async () => {
            const newPeriodosPago = await loadPeriodoPago()
            const newPeriodoPagoActivo = await loadPeriodoPagoActivo()

            setPeriodosPago(newPeriodosPago)

            setSelected(newPeriodoPagoActivo.idperiodopago)
            setPeriodosPagoActivo(newPeriodoPagoActivo)

            setLoadingInfo(false)
        }

        loadData()




        return () => {

        }
    }, [])

    useEffect(() => {
        if (isTableRendered) {
            scrollToRow(periodosPagoActivo!.idperiodopago)
        }
    }, [isTableRendered]); // 🔹 Se ejecuta cuando `isTableRendered` cambia a true


    const handleSelect = async (value: PeriodoPago) => {
        setSelected(value.idperiodopago);
        const response = await activarPeriodoPago(value)

        if (response == CRUD_Type.OK) {

            notificador.showToastSucces("Periodo de pago activado!")
        } else {
            notificador.showToastError("No fue posible activar el periodo.!")
        }


    };

    const scrollToRow = (id: string) => {
        rowRefs.current[id]?.scrollIntoView({
            behavior: "smooth", // Hace que el desplazamiento sea animado
            block: "center", // Centra la fila en la vista
        });
    };

    return (

        <div className="flex flex-col max-w-2xl sm:m-auto bg-white bg-opacity-60 sm:w-full mx-2 rounded-md border-solid border-2 border-green-700 ">
            <ToastContainer />
            <div className="flex">
                <div className="flex flex-grow justify-center my-auto items-center">
                    <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>FIJAR PERIODO PLANILLAS</p>
                    {loadingInfo && <div className="flex justify-center ">
                        <Spinner aria-label="Cargando catalogos" size="md" />
                    </div>
                    }
                </div>
            </div>

            <HR className="bg-black my-0" />



            <div className="flex flex-col gap-0 mt-1 p-2  ">

                <div className="pt-0 overflow-automt-3 overflow-scroll max-h-96">
                    {periodosPago && <Table hoverable>
                        <Table.Head className=" sticky top-0 z-10">
                            <Table.HeadCell className="p-4">
                                Activar
                            </Table.HeadCell>
                            <Table.HeadCell>Perido</Table.HeadCell>
                            <Table.HeadCell>Fecha Inicio</Table.HeadCell>
                            <Table.HeadCell>Fecha Final</Table.HeadCell>
                        </Table.Head>
                        <Table.Body className="divide-y">
                            {periodosPago.map((value, idx) => (
                                <Table.Row
                                    ref={(el) => {
                                        if (el) rowRefs.current[value.idperiodopago] = el; // 🔹 Ahora no retorna nada
                                        if (idx === periodosPago.length - 1) setIsTableRendered(true);
                                    }}
                                    key={idx}
                                    className="bg-white dark:border-gray-700 dark:bg-gray-800">
                                    <Table.Cell>
                                        <input
                                            type="radio"
                                            name="productSelection"
                                            value={value.idperiodopago}
                                            checked={selected === value.idperiodopago}
                                            onChange={() =>
                                                handleSelect(value)}
                                            className="w-4 h-4"
                                        />

                                    </Table.Cell>
                                    <Table.Cell> {value.idperiodopago}</Table.Cell>
                                    <Table.Cell>{getFormateDate(value.fechainicio!)}</Table.Cell>
                                    <Table.Cell>{getFormateDate(value.fechafinal!)}</Table.Cell>
                                </Table.Row>
                            ))}
                        </Table.Body>
                    </Table>
                    }
                </div>
            </div>

            <HR className="my-0 bg-black" />

            <div className="flex flex-row p-4 gap-3 justify-center">
                <Button onClick={() => navegate.push("/")}> Cancelar </Button>
            </div>

        </div>
    )


}

