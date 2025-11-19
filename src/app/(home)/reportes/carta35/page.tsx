'use client'

import useInactivityLogout from "@/app/lib/hooks";
import ModalBrowser from "@/components/ModalBrowser";
import { loadDatosEmpresa } from "@/controller/datosempresa";
import { getEmpleadosArt35_interfase, serverAction_getEmpleadosArt35 } from "@/controller/serverAction";
import { convertDateToYYYYMMDD, getFormateDate, getToday } from "@/scripts/tools";
import { DatosEmpresa } from "@prisma/client";
import { Button, HR, Label, Spinner, TextInput } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";
import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import { MdOutlineSearch } from "react-icons/md";



const roboto = Roboto_Condensed({
    style: 'normal',
    subsets: ['latin'],
    weight: '500'
})



type datosReporteType =
    {
        REPORT_ID: string
        lugar: string
        personafirmacartas: string
        calidades: string
        puestopersonafc: string
        nombre_empleado: string
        cedula: string
        fecha_entrada: string
        fecha_salida: string
        puesto: string
        motivo: string
        fecha_emision: string
    }


export default function art35() {

    useInactivityLogout()

    const navegate = useRouter()



    //Defino campos para validacion y mensajes de error
    const blankForm = {
        id: 0,
        codigo_empleado: '',
        nombre_completo: '',
        fecha_entrada: '',
        fecha_salida: '',
        cedula: '',
        motivo: 'RESPONSABILIDAD PATRONAL',
        puesto: ''
    }



    const [loadingInfo, setLoadingInfo] = useState(false)
    const [dataForm, setDataForm] = useState(blankForm)
    const [openModal, setOpenModal] = useState(false)
    const [data, setData] = useState<getEmpleadosArt35_interfase[]>([])
    const [datosEmpresa, setDatosEmpresa] = useState<DatosEmpresa[]>()


    const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, type, value } = e.target
        setDataForm(prevState => ({
            ...prevState,
            [name]: e.target instanceof HTMLInputElement && type == "checkbox"
                ? e.target.checked
                : value
        }))



    }



    useEffect(() => {
        const loadData = async () => {

            setLoadingInfo(true)
            const newData: getEmpleadosArt35_interfase[] = await serverAction_getEmpleadosArt35()

            if (newData) {
                setData(newData)
            } else {
                setData([])
            }

            const datoEmpresa: DatosEmpresa[] = await loadDatosEmpresa()

            setDatosEmpresa(datoEmpresa)

            setLoadingInfo(false)

        }
        loadData()
    }, [])



    //Defino mi funcion de retorno del modal 
    const handleClose = () => setOpenModal(false);


    const handleResolve = (item: getEmpleadosArt35_interfase): void => {

        const newDataForm = {
            ...dataForm,
            codigo_empleado: item.codigo_empleado,
            nombre_completo: item.nombre_completo,
            fecha_entrada: item.fecha_ingreso,
            fecha_salida: convertDateToYYYYMMDD(new Date()),
            puesto: item.descripcion,
            cedula: item.idpersona.toString()
        }

        setDataForm(newDataForm)

        setOpenModal(false)



    }


    const gerReport = async () => {

        console.log('----------------------------------------------')
        console.log(datosEmpresa)
        console.log('----------------------------------------------')

        if (datosEmpresa) {

            const datosReporte: datosReporteType =
            {

                REPORT_ID: "ee2ed1bb3d3b119cc37a4a362de1deb9ef4502e745108b8a20eb9c11e3c0ba97",
                lugar: datosEmpresa[0].lugar,
                personafirmacartas: datosEmpresa[0].personafirmacartas,
                calidades: datosEmpresa[0].calidades,
                puestopersonafc: datosEmpresa[0].puestopersonafc,
                nombre_empleado: dataForm.nombre_completo,
                cedula: dataForm.cedula,
                fecha_entrada: getFormateDate(dataForm.fecha_entrada),
                fecha_salida: getFormateDate(dataForm.fecha_salida),
                puesto: dataForm.puesto,
                motivo: dataForm.motivo,
                fecha_emision: getToday()
            }

            console.log(datosReporte)

            const response = await fetch(`/api/reportes`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(datosReporte),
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

        } else {
            console.log("no hay datos empresa...")
        }


    }

    async function generarRPT() {

        gerReport()

    }

    return (

        <div className="flex flex-col max-w-2xl m-auto bg-white bg-opacity-60 sm:w-full rounded-md border-solid border-2 border-green-700">

            <div className="flex justify-center my-auto">
                <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>GENERADOR DE CARTA ARTICULO 35</p>
                {loadingInfo && <div className="flex justify-center">
                    <Spinner aria-label="Cargando catalogos" size="xl" />
                </div>
                }
            </div>
            <HR className="bg-black my-0" />

            <div className="flex flex-col border m-3 p-2 gap-2">

                <div className="mt-2 flex flex-col basis-1/3">
                    <Label value="Codigo Empleado" />
                    <div className="flex flex-row gap-x-2">
                        <TextInput
                            value={dataForm.codigo_empleado}
                            disabled
                        />
                        <div >
                            <Button className="py-1.5" onClick={() => setOpenModal(true)}><MdOutlineSearch />  </Button>
                        </div>
                    </div>

                </div>

                <div className="flex flex-col ">
                    <p>Nombre del Trabajador</p>
                    <TextInput
                        type="text"
                        value={dataForm.nombre_completo}
                        name="nombre_completo"
                        maxLength={3}
                        onChange={handleChanges} />
                </div>

                <div className="flex flex-row gap-2">
                    <div className="flex flex-col flex-1 ">
                        <p>Fecha Ingreso</p>
                        <TextInput
                            type="date"
                            value={dataForm.fecha_entrada}
                            name="fecha_entrada"
                            onChange={handleChanges}
                        />
                    </div>
                    <div className="flex flex-col flex-1">
                        <p>Fecha Salida</p>
                        <TextInput
                            type="date"
                            value={dataForm.fecha_salida}
                            name="fecha_salida"
                            onChange={handleChanges}
                        />
                    </div>
                </div>


            </div>
            <HR className="bg-black my-0" />
            <div className="flex flex-row justify-around p-4 ">
                <Button onClick={generarRPT}> Generar Carta </Button>
                <Button onClick={() => navegate.push("/")}> Cancelar  </Button>
            </div>

            {openModal && <ModalBrowser
                onClose={handleClose}
                handleSelection={handleResolve}
                show={openModal}
                data={data}
                fields={[{ field: "codigo_empleado", label: "Codigo Empleado", defaultfilter: false },
                { field: "nombre_completo", label: "Nombre Completo", defaultfilter: true },
                { field: "descripcion", label: "Puesto", defaultfilter: false },
                ]}
                itemsPerPage={5}

            />}
        </div>
    )
}