'use client'

import { ChangeEvent, useEffect, useState } from "react";
import { TextInput, Spinner, HR, Button } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";
import { useRouter } from "next/navigation";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Asistencia } from "@prisma/client";
import { loadAsistencia } from "@/controller/asistencia";
import TablasFiltros from "@/components/TablaFiltros";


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
        id: 0,
        descripcion_larga: '',
        sigla: ''
    }


    const [loadingInfo, setLoadingInfo] = useState(false)
    const [dataForm, setDataForm] = useState(blankForm)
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



        return () => {

        }
    }, [])


    const handleChanges = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setDataForm(prevState => ({
            ...prevState,
            [name]: value
        }))

    }



    const modifyItem = (item: Asistencia) => {
        setModifyStatus(true)

        setDataForm(prevState => ({
            ...prevState,
            sigla: item.sigla!,
            descripcion_larga: item.descripcion_larga!
        }))


    }

    const deleteItem = (item: Asistencia) => {
        console.log(item)

    }

    const guardarDatos = () => {

        notificador.showToastSucces('Registros actualizados..')
        setModifyStatus(false)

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
                        onChange={handleChanges} />
                </div>

                <div className="flex flex-col flex-grow">
                    <p>Descripción</p>
                    <TextInput
                        type="text"
                        value={dataForm.descripcion_larga}
                        name="descripcion_larga"
                        onChange={handleChanges} />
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
            <div className="flex flex-row flex-grow  p-2 justify-evenly">
                <Button
                    className="flex"
                    disabled={loadingInfo}
                    onClick={guardarDatos}
                > {modifyStatus ? 'Guardar' : 'Nuevo'}
                </Button>
                <Button
                    className="flex"
                    onClick={() => navegate.push("/")}> Cancelar </Button>
            </div>

        </div >
    );
};


