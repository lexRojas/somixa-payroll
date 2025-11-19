'use client'

import { ChangeEvent, useEffect, useState } from "react";
import { TextInput, Spinner, HR, Button, } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";
import { useRouter } from "next/navigation";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { DatosEmpresa, } from "@prisma/client";
import TablasFiltros from "@/components/TablaFiltros";
import { CRUD_Type } from "@/controller/tipos";
import { borrarDatosEmpresa, guardarDatosEmpresa, loadDatosEmpresa, modificarDatosEmpresa } from "@/controller/datosempresa";
import useInactivityLogout from "@/app/lib/hooks";


const roboto = Roboto_Condensed({
    style: 'normal',
    subsets: ['latin'],
    weight: '500'
})

export default function Page() {

    useInactivityLogout()

    //Monto el navegador para ir a diferentes rutas
    const navegate = useRouter()

    //Defino el notificador 
    const notificador = new notify()

    //Defino campos para validacion y mensajes de error
    const blankForm = {
        id: 0,
        lugar: '',
        personafirmacartas: '',
        puestopersonafc: '',
        calidades: ''
    }

    const blankErrorForm = {
        lugar: '',
        personafirmacartas: '',
        puestopersonafc: ''
    }

    const [loadingInfo, setLoadingInfo] = useState(false)
    const [dataForm, setDataForm] = useState(blankForm)
    const [errorForm, setErrorForm] = useState(blankErrorForm)
    const [data, setData] = useState<DatosEmpresa[]>([])
    const [modifyStatus, setModifyStatus] = useState(false)

    useEffect(() => {
        const loadData = async () => {
            setLoadingInfo(true)
            const newData: DatosEmpresa[] = await loadDatosEmpresa()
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



    const modifyItem = (item: DatosEmpresa) => {
        setModifyStatus(true)


        setDataForm(prevState => ({
            ...prevState,
            id: item.id,
            lugar: item.lugar,
            personafirmacartas: item.personafirmacartas,
            puestopersonafc: item.puestopersonafc,
            calidades: item.calidades
        }))

        setErrorForm(blankErrorForm)


    }

    const deleteItem = async (item: DatosEmpresa) => {

        const borrarDatos = await borrarDatosEmpresa(item.id)

        if (borrarDatos == CRUD_Type.OK) {
            const filterData = data.filter((value) => (value.id != item.id))
            setData(filterData)
            notificador.showToastSucces('Datos de empresa eliminado')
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

            const newItem: DatosEmpresa = dataForm
            const result = await modificarDatosEmpresa(newItem)

            if (result == CRUD_Type.OK) {
                //modifico el data sin volver a consultar la DB 
                const updatedData = data.map(item =>
                    item.id === dataForm.id ? {
                        ...item,
                        lugar: dataForm.lugar,
                        personafirmacartas: dataForm.personafirmacartas,
                        puestopersonafc: dataForm.puestopersonafc,
                        calidades: dataForm.calidades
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

            const newItem: DatosEmpresa = dataForm
            const result = await guardarDatosEmpresa(newItem)

            if (result!) {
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
                <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>CATÁLOGO DE DATOS EMPRESA</p>
                {loadingInfo && <div className="flex justify-center">
                    <Spinner aria-label="Cargando catalogos" size="xl" />
                </div>
                }
            </div>
            <HR className="bg-black my-0" />

            <div className="flex flex-col flex-wrap  border m-3 p-2 gap-2">

                <div className="w-[25%] ">
                    <p>ID</p>
                    <TextInput
                        type="number"
                        value={dataForm.id}
                        name="id"
                        onChange={handleChanges}
                        disabled />
                </div>
                <div className="flex flex-grow flex-col ">
                    <p>Defina el lugar (para generar documentos) </p>
                    <TextInput
                        type="text"
                        value={dataForm.lugar}
                        name="lugar"
                        onChange={handleChanges}
                    />
                </div>

                <div className="flex flex-1 flex-col flex-grow">
                    <p>Persona que Firma</p>
                    <TextInput
                        type="text"
                        value={dataForm.personafirmacartas}
                        name="personafirmacartas"
                        onChange={handleChanges}
                    />

                </div>

                <div className="flex flex-1 flex-col flex-grow">
                    <p>Calidades</p>
                    <TextInput
                        type="text"
                        value={dataForm.calidades}
                        name="calidades"
                        onChange={handleChanges}
                    />

                </div>

                <div className="flex flex-1 flex-col flex-grow">
                    <p>Puesto de persona que Firma</p>
                    <TextInput
                        type="text"
                        value={dataForm.puestopersonafc}
                        name="puestopersonafc"
                        onChange={handleChanges}
                    />

                </div>

            </div>

            <TablasFiltros
                data={data}
                fields={[
                    { field: 'id', label: 'ID', defaultfilter: false },
                    { field: 'lugar', label: 'Lugar', defaultfilter: false },
                    { field: 'personafirmacartas', label: 'Persona que firma', defaultfilter: true },
                    { field: 'puestopersonafc', label: 'Puesto', defaultfilter: false },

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


