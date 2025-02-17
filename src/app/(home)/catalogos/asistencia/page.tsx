'use client'

import { ChangeEvent, useEffect, useState } from "react";
import { Table, Pagination, Flowbite, TextInput, Spinner, HR, Button } from "flowbite-react";
import { customThemePagination, customThemeTableHead } from "@/scripts/themes";
import { IconDelete, IconEdit } from "@/components/icons/Icons";
import { Roboto_Condensed } from "next/font/google";
import { useRouter } from "next/navigation";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Asistencia } from "@prisma/client";
import { loadAsistencia } from "@/controller/asistencia";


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


    const itemsPerPage = 5; // Mostrar 10 registros por página
    const [currentPage, setCurrentPage] = useState(1);
    const [loadingInfo, setLoadingInfo] = useState(false)
    const [dataForm, setDataForm] = useState(blankForm)
    const [data, setData] = useState<Asistencia[]>([])
    const [modifyStatus, setModifyStatus] = useState(false)

    // Calcular los datos a mostrar en la página actual
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentData = data.slice(indexOfFirstItem, indexOfLastItem);

    // Calcular el número total de páginas
    const totalPages = Math.ceil(data!.length / itemsPerPage);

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

            <div className="overflow-x-auto p-3">
                <Flowbite theme={{ theme: customThemeTableHead }}>
                    <Table hoverable striped >
                        <Table.Head className="bg-slate-700 ">
                            <Table.HeadCell>ID</Table.HeadCell>
                            <Table.HeadCell>Nombre</Table.HeadCell>
                            <Table.HeadCell>Email</Table.HeadCell>
                            <Table.HeadCell>Acciones</Table.HeadCell>
                        </Table.Head>
                        <Table.Body className="divide-y">
                            {currentData!.map((item, index) => (
                                <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                                    <Table.Cell>{item.id}</Table.Cell>
                                    <Table.Cell>{item.sigla}</Table.Cell>
                                    <Table.Cell>{item.descripcion_larga}</Table.Cell>
                                    <Table.Cell className="flex justify-center">
                                        <div className="flex justify-between gap-1  ">
                                            <IconEdit onClick={() => modifyItem(item)} className="cursor-pointer" height={15} />
                                            <IconDelete onClick={() => deleteItem(item)} className="cursor-pointer" height={15} />
                                        </div>
                                    </Table.Cell>
                                </Table.Row>
                            ))}
                        </Table.Body>
                    </Table>
                </Flowbite>

            </div>
            <HR className="bg-black my-0" />

            <div className="flex flex-col  sm:flex-row gap-2 p-4">
                <Flowbite theme={{ theme: customThemePagination }}>
                    {/* Paginación */}
                    <div className="flex justify-center items-center ">
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={(page) => setCurrentPage(page)}
                            showIcons
                        />
                    </div>
                </Flowbite>
                <div className="flex flex-row flex-grow justify-evenly">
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
            </div>
        </div >
    );
};


