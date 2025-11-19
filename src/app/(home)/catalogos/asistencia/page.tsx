'use client'

import { ChangeEvent, useEffect, useState } from "react";
import { TextInput, Spinner, HR, Button } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";
import { useRouter } from "next/navigation";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Asistencia } from "@prisma/client";
import { borrarAsistencia, guardarAsistencia, loadAsistencia, modificarAsistencia } from "@/controller/asistencia";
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
        id: 0,
        descripcion_larga: '',
        sigla: ''
    }

    const blankErrorForm = {
        descripcion_larga: '',
        sigla: ''
    }

    const [loadingInfo, setLoadingInfo] = useState(false)
    const [dataForm, setDataForm] = useState(blankForm)
    const [errorForm, setErrorForm] = useState(blankErrorForm)
    const [data, setData] = useState<Asistencia[]>([])
    const [modifyStatus, setModifyStatus] = useState(false)

    useEffect(() => {
        const loadData = async () => {
            setLoadingInfo(true)
            const newAsistencias: Asistencia[] = await loadAsistencia()
            if (newAsistencias!) {
                setData(newAsistencias)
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



    const modifyItem = (item: Asistencia) => {
        setModifyStatus(true)


        setDataForm(prevState => ({
            ...prevState,
            id: item.id,
            sigla: item.sigla!,
            descripcion_larga: item.descripcion_larga!
        }))

        setErrorForm(blankErrorForm)


    }

    const deleteItem = async (item: Asistencia) => {

        const borrarDatos = await borrarAsistencia(item.id)

        if (borrarDatos == CRUD_Type.OK) {
            const filterData = data.filter((value) => (value.id != item.id))
            setData(filterData)
            notificador.showToastSucces('Asistencia eliminada')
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

            const newItem: Asistencia = dataForm
            const result = await modificarAsistencia(newItem)

            if (result == CRUD_Type.OK) {
                //modifico el data sin volver a consultar la DB 
                const updatedData = data.map(item =>
                    item.id === dataForm.id ? { ...item, descripcion_larga: dataForm.descripcion_larga } : item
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

            const newItem: Asistencia = dataForm
            const result = await guardarAsistencia(newItem)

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
                <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>CATÁLOGO DE ASISTENCIAS</p>
                {loadingInfo && <div className="flex justify-center">
                    <Spinner aria-label="Cargando catalogos" size="xl" />
                </div>
                }
            </div>
            <HR className="bg-black my-0" />

            <div className="flex flex-row flex-wrap  border m-3 p-2 gap-2">

                <div className="flex flex-col ">
                    <p>Sigla</p>
                    <TextInput
                        type="text"
                        value={dataForm.sigla}
                        name="sigla"
                        maxLength={3}
                        onChange={handleChanges}
                        color={errorForm.sigla ? 'failure' : undefined}
                        helperText={errorForm.sigla} />
                </div>

                <div className="flex flex-col flex-grow">
                    <p>Descripción</p>
                    <TextInput
                        type="text"
                        value={dataForm.descripcion_larga}
                        name="descripcion_larga"
                        onChange={handleChanges}
                        color={errorForm.descripcion_larga ? 'failure' : undefined}
                        helperText={errorForm.descripcion_larga}
                    />
                </div>
            </div>

            <TablasFiltros
                data={data}
                fields={[
                    { field: 'id', label: 'ID', defaultfilter: false },
                    { field: 'sigla', label: 'Sigla', defaultfilter: false },
                    { field: 'descripcion_larga', label: 'Descripcion Larga', defaultfilter: true },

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


