'use client'

import { ChangeEvent, useEffect, useState } from "react";
import { TextInput, Spinner, HR, Button, Checkbox, Select } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";
import { useRouter } from "next/navigation";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Nacionalidad } from "@prisma/client";
import TablasFiltros from "@/components/TablaFiltros";
import { CRUD_Type } from "@/controller/tipos";
import paises from "@/app/lib/paises";
import { borrarNacionalidad, guardarNacionalidad, loadNacionalidad, modificarNacionalidad } from "@/controller/nacionalidad";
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
        id_nacionalidad: 0,
        estado: true,
        nacionalidad: '',
        pais: ''
    }

    const blankErrorForm = {
        nacionalidad: '',
        pais: ''
    }

    const [loadingInfo, setLoadingInfo] = useState(false)
    const [dataForm, setDataForm] = useState(blankForm)
    const [errorForm, setErrorForm] = useState(blankErrorForm)
    const [data, setData] = useState<Nacionalidad[]>([])
    const [modifyStatus, setModifyStatus] = useState(false)

    useEffect(() => {
        const loadData = async () => {
            setLoadingInfo(true)
            const newData: Nacionalidad[] = await loadNacionalidad()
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


        if (name == 'pais') {
            const gentilicio = paises.find(item => (item.pais == value))
            console.log(gentilicio)
            setDataForm(prevState => ({
                ...prevState,
                nacionalidad: gentilicio ? gentilicio.gentilicio : ''
            }))
        }

    }



    const modifyItem = (item: Nacionalidad) => {
        setModifyStatus(true)


        setDataForm(prevState => ({
            ...prevState,
            id_nacionalidad: item.id_nacionalidad,
            nacionalidad: item.nacionalidad,
            pais: item.pais!,
            estado: item.estado!,
        }))

        setErrorForm(blankErrorForm)


    }

    const deleteItem = async (item: Nacionalidad) => {

        const borrarDatos = await borrarNacionalidad(item.id_nacionalidad)

        if (borrarDatos == CRUD_Type.OK) {
            const filterData = data.filter((value) => (value.id_nacionalidad != item.id_nacionalidad))
            setData(filterData)
            notificador.showToastSucces('Nacionalidad eliminada')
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

            const newItem: Nacionalidad = dataForm
            const result = await modificarNacionalidad(newItem)

            if (result == CRUD_Type.OK) {
                //modifico el data sin volver a consultar la DB 
                const updatedData = data.map(item =>
                    item.id_nacionalidad === dataForm.id_nacionalidad ? {
                        ...item,
                        pais: dataForm.pais,
                        nacionalidad: dataForm.nacionalidad,
                        estado: dataForm.estado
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

            const newItem: Nacionalidad = dataForm
            const result = await guardarNacionalidad(newItem)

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
                <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>CATÁLOGO DE NACIONALIDAD</p>
                {loadingInfo && <div className="flex justify-center">
                    <Spinner aria-label="Cargando catalogos" size="xl" />
                </div>
                }
            </div>
            <HR className="bg-black my-0" />

            <div className="flex flex-col flex-wrap  border m-3 p-2 gap-2">

                <div className="w-[25%] ">
                    <p>ID Nacionalidad</p>
                    <TextInput
                        type="text"
                        value={dataForm.id_nacionalidad}
                        name="id_nacionalidad"
                        onChange={handleChanges}
                        disabled />
                </div>

                <div className="flex flex-1 flex-col flex-grow">
                    <p>Lista de Paises</p>
                    <Select
                        name="pais"
                        value={dataForm.pais}
                        onChange={handleChanges}
                    >
                        {paises.map((item, idx) => (
                            <option key={idx} value={item.pais}>{item.pais} </option>
                        ))}

                    </Select>
                </div>


                <div className="flex flex-grow flex-col ">
                    <p>Nacionalidad</p>
                    <TextInput
                        type="text"
                        value={dataForm.nacionalidad}
                        name="nacionalidad"
                        onChange={handleChanges}
                        disabled
                    />
                </div>

                <div className="flex flex-1 flex-col  flex-grow">
                    <p className="flex justify-center">Activa</p>
                    <div className="flex justify-center items-center flex-grow">
                        <Checkbox
                            name="estado"
                            checked={dataForm.estado}
                            onChange={handleChanges}

                        />
                    </div>
                </div>
            </div>

            <TablasFiltros
                data={data}
                fields={[
                    { field: 'id_nacionalidad', label: 'ID', defaultfilter: false },
                    { field: 'pais', label: 'País', defaultfilter: true },
                    { field: 'nacionalidad', label: 'Nacionalidad', defaultfilter: true },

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


