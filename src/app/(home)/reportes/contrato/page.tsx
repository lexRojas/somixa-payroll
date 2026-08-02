'use client'

import useInactivityLogout from "@/app/lib/hooks";
import ModalBrowser from "@/components/ModalBrowser";
import { loadDatosEmpresa } from "@/controller/datosempresa";
import { serverAction_getMaestroEmpleados, serverAction_getVistaEmpleados } from "@/controller/serverAction";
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
        lugar: string
        personafirmacartas: string
        calidades: string
        puestopersonafc: string
        codigo_empleado: string
        fecha_ingreso: string
        fecha_salida: string
        forma_de_pago: number
        forma_pago: string
        idempleado: number
        idpersona: string
        nombre_completo: string
        puesto: string
        salario: number
        fecha_firma: string
        unidad_pago: string
        tipo_jornada: string
    }

export type Vista_Empleados = {
    idpersona: string;
    idempleado: number;
    codigo_empleado: string;
    nombre_completo: string;
    proyecto: string;
    idpuesto: number;
    descripcion: string;
    fecha_ingreso: string;
    [key: string]: unknown;
};


export default function home() {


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
    const [data, setData] = useState<Vista_Empleados[]>([])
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
            const newData = await serverAction_getVistaEmpleados()

            if (newData) {
                setData(
                    newData.map(item => ({
                        idpersona: item.idpersona,
                        idempleado: item.idempleado,
                        codigo_empleado: item.codigo_empleado,
                        nombre_completo: item.nombre_completo,
                        proyecto: item.proyecto,
                        // Asegurarse de que idpuesto y descripcion existan en el objeto;
                        idpuesto: item.idpuesto || 0,
                        descripcion: item.descripcion || '',
                        fecha_ingreso: item.fecha_ingreso ? convertDateToYYYYMMDD(new Date(item.fecha_ingreso)) : '',
                        // Si fecha_ingreso no está definido, asignar una cadena vacía      
                    }))
                )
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


    const handleResolve = (item: Vista_Empleados): void => {

        const newDataForm = {
            ...dataForm,
            codigo_empleado: item.codigo_empleado,
            nombre_completo: item.nombre_completo,
            fecha_entrada: item.fecha_ingreso,
            puesto: item.descripcion,
            cedula: item.idpersona.toString()
        }

        setDataForm(newDataForm)

        setOpenModal(false)



    }

    const DateToYYYYMMDD = (fecha: Date): string => {
        const mi_fecha = new Date(fecha);

        // Obtener el día, mes y año
        const dia = String(mi_fecha.getDate()).padStart(2, "0"); // Asegura que el día tenga dos dígitos
        const mes = String(mi_fecha.getMonth() + 1).padStart(2, "0"); // Los meses en JavaScript son 0-11, por eso sumamos 1
        const anio = mi_fecha.getFullYear();

        // Formatear la fecha en el formato 'YYYmmdd'
        const fechaFormateada = `${anio}${mes}${dia}`;

        return fechaFormateada;
    }


    const gerReport = async () => {


        if (datosEmpresa) {

            const datos = await serverAction_getMaestroEmpleados(dataForm.codigo_empleado)

            const datosReporte = {
                lugar: datosEmpresa[0].lugar,
                personafirmacartas: datosEmpresa[0].personafirmacartas,
                calidades: datosEmpresa[0].calidades,
                puestopersonafc: datosEmpresa[0].puestopersonafc,
                codigo_empleado: datos[0].codigo_empleado ?? '',
                fecha_ingreso: dataForm.fecha_entrada,
                fecha_salida: getFormateDate(getToday()),
                forma_de_pago: datos[0].forma_de_pago,
                forma_pago: datos[0].forma_pago,
                idempleado: datos[0].idempleado,
                idpersona: datos[0].idpersona,
                nombre_completo: datos[0].nombre_completo,
                puesto: datos[0].puesto,
                salario: datos[0].salario,
                fecha_firma: DateToYYYYMMDD(new Date),
                unidad_pago: datos[0].unidad_pago,
                tipo_jornada: datos[0].tipo_jornada,
            } as datosReporteType


            if (datosReporte) {

                const response = await fetch(`/api/contrato`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ REPORT_ID: '542139a1c852a5c597a060deb4c7aee3c9cbafb42ca10f0d48c7b2ebee550f90 ', data: datosReporte }),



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
                <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>GENERADOR DE CONTRATOS</p>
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

                <div className="flex flex-col  md:flex-row gap-2">
                    <div className="flex flex-col ">
                        <p>Identificación</p>
                        <TextInput
                            type="text"
                            value={dataForm.cedula}
                            name="cedula"
                            maxLength={3}
                            onChange={handleChanges} />
                    </div>
                    <div className="flex flex-col flex-1">
                        <p>Nombre del Trabajador</p>
                        <TextInput
                            type="text"
                            value={dataForm.nombre_completo}
                            name="nombre_completo"
                            maxLength={3}
                            onChange={handleChanges} />
                    </div>

                </div>

                <div className="flex flex-col  md:flex-row gap-2">
                    <div className="flex flex-col ">
                        <p>Fecha Ingreso</p>
                        <TextInput
                            type="date"
                            value={dataForm.fecha_entrada}
                            name="fecha_entrada"
                            onChange={handleChanges}
                        />
                    </div>
                    <div className="flex flex-col  flex-1">
                        <p>Puesto</p>
                        <TextInput
                            type="string"
                            value={dataForm.puesto}
                            name="puesto"
                            onChange={handleChanges}
                        />
                    </div>


                </div>


            </div>
            <HR className="bg-black my-0" />
            <div className="flex flex-row justify-around p-4 ">
                <Button onClick={generarRPT}> Generar Contrato </Button>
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