"use client";

import { ChangeEvent, useEffect, useState } from "react";
import { Table, Checkbox, TextInput, HR } from "flowbite-react";


import { getAsistencia, RegistroPago } from "./asistencia";
import { obtenerDiaSemana } from "@/scripts/tools";
import useInactivityLogout from "@/app/lib/hooks";

export default function MaestroPage() {

    useInactivityLogout()

    const [formData, setFormData] = useState({
        mes: new Date().getMonth(),
        año: new Date().getFullYear()
    })


    const handleChanges = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        })


    }


    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">Reporte de Asistencia empleados x mes</h1>
            <div className="flex flex-row w-1/2 gap-2 " >

                <div className="flex flex-col ">
                    <label htmlFor="mes"> Indique el mes: </label>
                    <TextInput
                        name="mes"
                        type="number"
                        placeholder="Mes"
                        onChange={handleChanges}
                        value={formData.mes}
                    />
                </div>

                <div className="flex flex-col ">
                    <label htmlFor="año"> Indique el año: </label>
                    <TextInput
                        name="año"
                        type="number"
                        placeholder="Año"
                        onChange={handleChanges}
                        value={formData.año}
                    />
                </div>

            </div>
            <HR />
            <AsistenciaEmpleadosTable
                mes={formData.mes}
                año={formData.año}
            />



        </div>
    );
}


type AsistenciaEmpleadosTableProps = {

    mes: number
    año: number


}


function AsistenciaEmpleadosTable(props: AsistenciaEmpleadosTableProps) {

    const { mes, año } = props

    type DiaKey = `d${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31}`;

    const diasDelMes = Array.from({ length: 31 }, (_, i) => i + 1);

    const [data, setData] = useState<RegistroPago[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [showActivos, setShowActivos] = useState(true);
    const itemsPerPage = 10;

    useEffect(() => {

        const loadData = async () => {

            setLoading(true)
            const response = await getAsistencia(mes, año)
            if (response.succesfull) {
                setData(response.data)
            }

            setLoading(false)
        }

        loadData()


    }, [mes, año]);




    if (loading) return <div>Cargando...</div>;


    // Calcular los elementos a mostrar en la página actual
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(data.length / itemsPerPage);

    return (
        <>
            {/* Filtro de empleados activos */}
            <div className="flex justify-end mb-2">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                    <Checkbox
                        checked={showActivos}
                        onChange={() => setShowActivos((prev) => !prev)}
                        className="accent-green-600"
                    />
                    <span className="text-sm">Empleados Activos</span>
                </label>
            </div>
            {/* Tabla para PC (md y superior) */}
            <div className="hidden md:block text-xs">
                <Table striped className="text-xs">
                    <Table.Head>
                        <Table.HeadCell className="p-1">Código</Table.HeadCell>
                        <Table.HeadCell>Nombre</Table.HeadCell>
                        <Table.HeadCell className="p-1">F.Ingreso</Table.HeadCell>
                        <Table.HeadCell className="p-1">F.Salida</Table.HeadCell>
                        <Table.HeadCell className="p-1">Dias Lab</Table.HeadCell>
                        {
                            diasDelMes.map((d) => {

                                const dw = obtenerDiaSemana(d, mes, año)


                                return (<Table.HeadCell key={d} className={`p-0 text-center ${dw == 0 ? ' bg-red-500 text-white' : ''}`} >
                                    {d}

                                </Table.HeadCell>)
                            })
                        }
                    </Table.Head>
                    <Table.Body>
                        {currentItems.map((emp, index) => (
                            <Table.Row key={index}>
                                <Table.Cell className="p-1">{emp.codigo_empleado}</Table.Cell>
                                <Table.Cell>{emp.nombre_completo}</Table.Cell>
                                <Table.Cell className="p-1">{emp.fecha_ingreso}</Table.Cell>
                                <Table.Cell className="p-1">{emp.fecha_salida}</Table.Cell>
                                <Table.Cell className="p-1">{emp.count_TRA}</Table.Cell>
                                {/* Enumero los dias del mes del 1 ... 31  */}
                                {diasDelMes.map((d) => {
                                    const key = `d${d}` as DiaKey;     // <- nombre de propiedad dinámico
                                    const value = emp[key];            // <- acceso dinámico

                                    const bg =
                                        value === 'TRA' ? 'bg-green-300' :
                                            value === 'DES' ? 'bg-red-400' :
                                                value == null ? '' : 'bg-yellow-200';

                                    return (
                                        <Table.Cell key={d} className={`p-1 ${bg}`}>
                                            {value ?? ''}
                                        </Table.Cell>
                                    );
                                })}
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table>
            </div >

            {/*Tabla para moviles */}
            <div className=" md:hidden text-xs" >
                <Table striped className="text-xs">
                    <Table.Head>
                        <Table.HeadCell className="p-1">Código</Table.HeadCell>
                        <Table.HeadCell>Nombre</Table.HeadCell>
                        <Table.HeadCell className="p-1">F.Ingreso</Table.HeadCell>
                        <Table.HeadCell className="p-1">F.Salida</Table.HeadCell>
                        <Table.HeadCell className="p-1">Dias Lab</Table.HeadCell>
                    </Table.Head>
                    <Table.Body>
                        {currentItems.map((emp, index) => (
                            <Table.Row key={index}>
                                <Table.Cell className="p-1">{emp.codigo_empleado}</Table.Cell>
                                <Table.Cell>{emp.nombre_completo}</Table.Cell>
                                <Table.Cell className="p-1">{emp.fecha_ingreso}</Table.Cell>
                                <Table.Cell className="p-1">{emp.fecha_salida}</Table.Cell>
                                <Table.Cell className="p-1">{emp.count_TRA}</Table.Cell>

                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table>
            </div >


            {/* Paginador */}
            <div className="flex justify-center items-center gap-2 mt-4" >
                <button
                    className="px-3 py-1 border rounded disabled:opacity-50"
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                >
                    Anterior
                </button>
                <span>Página {currentPage} de {totalPages}</span>
                <button
                    className="px-3 py-1 border rounded disabled:opacity-50"
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                >
                    Siguiente
                </button>
            </div >
        </>
    );
}


