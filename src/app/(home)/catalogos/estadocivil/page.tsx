'use client'

import { ChangeEvent, useEffect, useState } from "react";
import { TextInput, Spinner, HR, Button, Checkbox, } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";
import { useRouter } from "next/navigation";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { EstadoCivil, } from "@prisma/client";
import TablasFiltros from "@/components/TablaFiltros";
import { CRUD_Type } from "@/controller/tipos";
import { borrarEstadoCivil, guardarEstadoCivil, loadEstadoCivil, modificarEstadoCivil } from "@/controller/estado_civil";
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
        idestado_civil: 0,
        descripcion_corta: '',
        descripcion_larga: '',
        estado: true
    }

    const blankErrorForm = {
        descripcion_corta: '',
        descripcion_larga: '',
    }

    const [loadingInfo, setLoadingInfo] = useState(false)
    const [dataForm, setDataForm] = useState(blankForm)
    const [errorForm, setErrorForm] = useState(blankErrorForm)
    const [data, setData] = useState<EstadoCivil[]>([])
    const [modifyStatus, setModifyStatus] = useState(false)

    useEffect(() => {
        const loadData = async () => {
            setLoadingInfo(true)
            const newData: EstadoCivil[] = await loadEstadoCivil()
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



    const modifyItem = (item: EstadoCivil) => {
        setModifyStatus(true)


        setDataForm(prevState => ({
            ...prevState,
            idestado_civil: item.idestado_civil,
            descripcion_corta: item.descripcion_corta,
            descripcion_larga: item.descripcion_larga,
            estado: item.estado,
        }))

        setErrorForm(blankErrorForm)


    }

    const deleteItem = async (item: EstadoCivil) => {

        const borrarDatos = await borrarEstadoCivil(item.idestado_civil)

        if (borrarDatos == CRUD_Type.OK) {
            const filterData = data.filter((value) => (value.idestado_civil != item.idestado_civil))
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

            const newItem: EstadoCivil = dataForm
            const result = await modificarEstadoCivil(newItem)

            if (result == CRUD_Type.OK) {
                //modifico el data sin volver a consultar la DB 
                const updatedData = data.map(item =>
                    item.idestado_civil === dataForm.idestado_civil ? {
                        ...item,
                        descripcion_corta: dataForm.descripcion_corta,
                        descripcion_larga: dataForm.descripcion_larga,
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

            const newItem: EstadoCivil = dataForm
            const result = await guardarEstadoCivil(newItem)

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
                <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>CATÁLOGO DE ESTADO CIVIL</p>
                {loadingInfo && <div className="flex justify-center">
                    <Spinner aria-label="Cargando catalogos" size="xl" />
                </div>
                }
            </div>
            <HR className="bg-black my-0" />

            <div className="flex flex-col flex-wrap  border m-3 p-2 gap-2">

                <div className="w-[25%] ">
                    <p>ID EstadoCivil</p>
                    <TextInput
                        type="text"
                        value={dataForm.idestado_civil}
                        name="idestado_civil"
                        onChange={handleChanges}
                        disabled />
                </div>
                <div className="flex flex-grow flex-col ">
                    <p>Descripción Corta</p>
                    <TextInput
                        type="text"
                        value={dataForm.descripcion_corta}
                        name="descripcion_corta"
                        onChange={handleChanges}
                    />
                </div>

                <div className="flex flex-1 flex-col flex-grow">
                    <p>Descripción Larga</p>
                    <TextInput
                        type="text"
                        value={dataForm.descripcion_larga}
                        name="descripcion_larga"
                        onChange={handleChanges}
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
                    { field: 'idestado_civil', label: 'ID', defaultfilter: false },
                    { field: 'descripcion_corta', label: 'Descripción Corta', defaultfilter: true },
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


