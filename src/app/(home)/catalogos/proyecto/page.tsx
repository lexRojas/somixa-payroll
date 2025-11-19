'use client'

import { ChangeEvent, useEffect, useState } from "react";
import { TextInput, Spinner, HR, Button } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";
import { useRouter } from "next/navigation";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Proyecto } from "@prisma/client";
import { borrarProyecto, guardarProyecto, loadProyecto, modificarProyecto } from "@/controller/proyecto";
import TablasFiltros from "@/components/TablaFiltros";
import { CRUD_Type } from "@/controller/tipos";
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
        presupuesto: 0, //ID
        proyecto: '',

    }

    const blankErrorForm = {
        presupuesto: '',
        proyecto: ''
    }

    const [loadingInfo, setLoadingInfo] = useState(false)
    const [dataForm, setDataForm] = useState(blankForm)
    const [errorForm, setErrorForm] = useState(blankErrorForm)
    const [data, setData] = useState<Proyecto[]>([])
    const [modifyStatus, setModifyStatus] = useState(false)

    useEffect(() => {
        const loadData = async () => {
            setLoadingInfo(true)
            const newData: Proyecto[] = await loadProyecto()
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

        if (value.length == 0) {
            setErrorForm(prevState => ({
                ...prevState,
                [name]: 'No puede dejarse en blanco'
            }))
        } else {
            setErrorForm(prevState => ({
                ...prevState,
                [name]: ''
            }))
        }

    }



    const modifyItem = (item: Proyecto) => {
        setModifyStatus(true)


        setDataForm(prevState => ({
            ...prevState,
            presupuesto: item.presupuesto,
            proyecto: item.proyecto!,
        }))

        setErrorForm(blankErrorForm)


    }

    const deleteItem = async (item: Proyecto) => {

        const borrarDatos = await borrarProyecto(item.presupuesto)

        if (borrarDatos == CRUD_Type.OK) {
            const filterData = data.filter((value) => (value.presupuesto != item.presupuesto))
            setData(filterData)
            notificador.showToastSucces('Proyecto eliminada')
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

            const newItem: Proyecto = dataForm
            const result = await modificarProyecto(newItem)

            if (result == CRUD_Type.OK) {
                //modifico el data sin volver a consultar la DB 
                const updatedData = data.map(item =>
                    item.presupuesto === dataForm.presupuesto ? { ...item, proyecto: dataForm.proyecto } : item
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

            const newItem: Proyecto = dataForm
            const result = await guardarProyecto(newItem)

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
                <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>CATÁLOGO DE PROYECTOS</p>
                {loadingInfo && <div className="flex justify-center">
                    <Spinner aria-label="Cargando catalogos" size="xl" />
                </div>
                }
            </div>
            <HR className="bg-black my-0" />

            <div className="flex flex-row flex-wrap  border m-3 p-2 gap-2">

                <div className="flex flex-col ">
                    <p>ID Proyecto</p>
                    <TextInput
                        type="text"
                        value={dataForm.presupuesto}
                        name="presupuesto"
                        onChange={handleChanges}
                        color={errorForm.presupuesto ? 'failure' : undefined}
                        helperText={errorForm.presupuesto}
                        disabled />
                </div>

                <div className="flex flex-col flex-grow">
                    <p>Nombre de Proyecto</p>
                    <TextInput
                        type="text"
                        value={dataForm.proyecto}
                        name="proyecto"
                        onChange={handleChanges}
                        color={errorForm.proyecto ? 'failure' : undefined}
                        helperText={errorForm.proyecto}
                    />
                </div>
            </div>

            <TablasFiltros
                data={data}
                fields={[
                    { field: 'presupuesto', label: 'ID Proyecto', defaultfilter: false },
                    { field: 'proyecto', label: 'Nombre del Proyecto', defaultfilter: true },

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


