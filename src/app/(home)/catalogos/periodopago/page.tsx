'use client'

import { ChangeEvent, useEffect, useState } from "react";
import { TextInput, Spinner, HR, Button, Checkbox, } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";
import { useRouter } from "next/navigation";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { EstadoCivil, PeriodoPago, } from "@prisma/client";
import TablasFiltros from "@/components/TablaFiltros";
import { CRUD_Type } from "@/controller/tipos";
import { borrarEstadoCivil, guardarEstadoCivil, loadEstadoCivil, modificarEstadoCivil } from "@/controller/estado_civil";
import { borrarPeriodoPago, guardarPeriodoPago, loadPeriodoPago, modificarPeriodoPago } from "@/controller/periodo_pago";
import { converDateTo_yyyy_MM_dd, convertDateFrom, convertDateToYYYYMMDD } from "@/scripts/tools";


const roboto = Roboto_Condensed({
    style: 'normal',
    subsets: ['latin'],
    weight: '500'
})

export default function Page() {


    //Monto el navegador para ir a diferentes rutas
    const navegate = useRouter()

    //Defino el notificador 
    const notificador = new notify()

    //Defino campos para validacion y mensajes de error
    const blankForm = {
        idperiodopago: '',
        fechainicio: '',
        fechafinal: '',
        abierto: false
    }

    const blankErrorForm = {
        fechainicio: '',
        fechafinal: ''
    }

    const [loadingInfo, setLoadingInfo] = useState(false)
    const [dataForm, setDataForm] = useState(blankForm)
    const [errorForm, setErrorForm] = useState(blankErrorForm)
    const [data, setData] = useState<PeriodoPago[]>([])
    const [modifyStatus, setModifyStatus] = useState(false)

    useEffect(() => {
        const loadData = async () => {
            setLoadingInfo(true)
            const newData: PeriodoPago[] = await loadPeriodoPago()
            if (newData!) {
                setData(newData)
            } else {
                setData([])
            }
            setLoadingInfo(false)
        }
        loadData()
    }, [])


    const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, type, value } = e.target
        setDataForm(prevState => ({
            ...prevState,
            [name]: e.target instanceof HTMLInputElement && type == "checkbox"
                ? e.target.checked
                : value
        }))

    }



    const modifyItem = (item: PeriodoPago) => {
        setModifyStatus(true)


        setDataForm(prevState => ({
            ...prevState,
            idperiodopago: item.idperiodopago,
            fechainicio: converDateTo_yyyy_MM_dd(item.fechainicio),
            fechafinal: converDateTo_yyyy_MM_dd(item.fechafinal),
            abierto: item.abierto

        }))

        setErrorForm(blankErrorForm)


    }

    const deleteItem = async (item: PeriodoPago) => {

        const borrarDatos = await borrarPeriodoPago(item.idperiodopago)

        if (borrarDatos == CRUD_Type.OK) {
            const filterData = data.filter((value) => (value.idperiodopago != item.idperiodopago))
            setData(filterData)
            notificador.showToastSucces('Estado Civil eliminado')
            setDataForm(blankForm)
            setErrorForm(blankErrorForm)
        } else {
            notificador.showToastError('No fue posible borrar el dato.! ')
        }
    }

    const guardarDatos = async () => {

        //busco en mi objeto de error si hubo algun error <> ''
        const hasContent = Object.values(errorForm).some(value => value !== '');
        console.log(hasContent)

        if (hasContent) {
            notificador.showToastError('Hay errores que debe corregir..!')
            setModifyStatus(false)
            return;
        }

        if (modifyStatus) { // se esta modificando un item 

            const newItem: PeriodoPago = {
                idperiodopago: dataForm.idperiodopago,
                fechainicio: convertDateFrom(dataForm.fechainicio),
                fechafinal: convertDateFrom(dataForm.fechafinal),
                abierto: dataForm.abierto
            }
            const result = await modificarPeriodoPago(newItem)

            if (result == CRUD_Type.OK) {
                //modifico el data sin volver a consultar la DB 
                const updatedData = data.map(item =>
                    item.idperiodopago === dataForm.idperiodopago ? {
                        ...item,
                        fechainicio: convertDateFrom(dataForm.fechainicio),
                        fechafinal: convertDateFrom(dataForm.fechafinal),
                        abierto: dataForm.abierto
                    } : item
                );
                setData(updatedData)
                setModifyStatus(false)
                setDataForm(blankForm)
                setErrorForm(blankErrorForm)

                notificador.showToastSucces('Elemento modificado! ')
            } else {
                notificador.showToastError('No fue posible modificar elemento! ')
                return
            }

        } else {

            const newItem: PeriodoPago = {
                idperiodopago: dataForm.idperiodopago,
                fechainicio: convertDateFrom(dataForm.fechainicio),
                fechafinal: convertDateFrom(dataForm.fechafinal),
                abierto: dataForm.abierto
            }

            const result = await guardarPeriodoPago(newItem)

            if (result!) {
                console.log(result)
                //si se incluyo el data sin volver a consultar la DB 

                setData(prevState => [...prevState, result])
                notificador.showToastSucces('Elemento añadido! ')
            } else {
                notificador.showToastError('No fue posible añadir elemento! ')
            }
        }


    }
    const cancelarEdicion = () => {

        if (modifyStatus) { // se esta modificando un item 
            setModifyStatus(false)
            setDataForm(blankForm)
            setErrorForm(blankErrorForm)
        } else {
            navegate.push("/")
        }


    }



    return (
        <div className="flex flex-col max-w-2xl m-auto bg-white bg-opacity-60 sm:w-full rounded-md border-solid border-2 border-green-700">
            <ToastContainer />
            <div className="flex justify-center my-auto">
                <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>CATÁLOGO DE PERIODO DE PAGO</p>
                {loadingInfo && <div className="flex justify-center">
                    <Spinner aria-label="Cargando catalogos" size="xl" />
                </div>
                }
            </div>
            <HR className="bg-black my-0" />

            <div className="flex flex-col flex-wrap  border m-3 p-2 gap-2">

                <div className="w-[25%] ">
                    <p>ID Periodo Pago</p>
                    <TextInput
                        type="text"
                        value={dataForm.idperiodopago}
                        name="idperiodopago"
                        onChange={handleChanges}
                    />
                </div>
                <div className="flex flex-grow flex-col ">
                    <p>Fecha Inicio</p>
                    <TextInput
                        type="date"
                        value={dataForm.fechainicio}
                        name="fechainicio"
                        onChange={handleChanges}
                    />
                </div>

                <div className="flex flex-1 flex-col flex-grow">
                    <p>Fecha Final</p>
                    <TextInput
                        type="date"
                        value={dataForm.fechafinal}
                        name="fechafinal"
                        onChange={handleChanges}
                    />

                </div>



                <div className="flex flex-1 flex-col  flex-grow">
                    <p className="flex justify-center">Activa</p>
                    <div className="flex flex-col justify-center items-center flex-grow">
                        <Checkbox
                            name="abierto"
                            checked={dataForm.abierto}
                            onChange={handleChanges}
                            disabled
                        />
                        <span className="text-center text-xs text-blue-800 py-2 px-28 ">Para activar el periodo, debe hacerlo en la opcion correspondiente en el menú Procesos</span>
                    </div>
                </div>
            </div>

            <TablasFiltros
                data={data}
                fields={[
                    { field: 'idperiodopago', label: 'ID Periodo Pago', defaultfilter: true },
                    { field: 'fechainicio', label: 'Desde', defaultfilter: false },
                    { field: 'fechafinal', label: 'Hasta', defaultfilter: false },
                    { field: 'abierto', label: 'Activo', defaultfilter: false },
                ]}
                itemsPerPage={5}
                handleModifyItem={modifyItem}
                handleDeleteItem={deleteItem}
            />


            <HR className="bg-black my-0" />
            <div className="flex flex-row flex-grow  py-2 px-11 justify-center gap-2">
                <Button
                    className="flex-1"
                    disabled={loadingInfo}
                    onClick={guardarDatos}
                > {modifyStatus ? 'Modificar' : 'Guarda Nuevo'}
                </Button>
                <Button
                    className="flex-1"
                    onClick={cancelarEdicion}> {modifyStatus ? 'Cancelar edición' : 'Salir'} </Button>
            </div>

        </div >
    );
};


