"use client";

import { useEffect, useState } from "react";
import { Table, Checkbox } from "flowbite-react";


import { serverAction_getMaestroEmpleadosAll } from "@/controller/serverAction";
import useInactivityLogout from "@/app/lib/hooks";

export default function MaestroPage() {
    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">Maestro de Reportes</h1>



            <MaestroEmpleadosTable />

        </div>
    );
}



type MaestroEmpleado = {
    idpersona: number;
    nombre_completo: string;
    idempleado: number;
    codigo_empleado: string;
    fecha_ingreso: string;
    fecha_salida: string | null;
    salario: number;
    forma_de_pago: number;
    forma_pago: string;
    unidad_pago: string;
    tipo_jornada: string;
    puesto: string;
    correo_electronico: string;
};

function MaestroEmpleadosTable() {

    useInactivityLogout()

    const [data, setData] = useState<MaestroEmpleado[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [showActivos, setShowActivos] = useState(true);
    const itemsPerPage = 10;

    useEffect(() => {

        const activo = showActivos ? 1 : 0;
        serverAction_getMaestroEmpleadosAll(activo).then((res) => {
            if (Array.isArray(res)) {
                setData(res);
            } else {
                setData([]);
            }
            setLoading(false);
        });
    }, [showActivos]);



    function calcularAntiguedad(fechaIngreso: string): string {
        // Convertimos la fecha de ingreso a un objeto Date
        const fechaIngresoDate = new Date(fechaIngreso);
        const fechaActual = new Date();

        // Calculamos la diferencia en años, meses y días
        let edadAnios = fechaActual.getFullYear() - fechaIngresoDate.getFullYear();
        let edadMeses = fechaActual.getMonth() - fechaIngresoDate.getMonth();
        let edadDias = fechaActual.getDate() - fechaIngresoDate.getDate();

        // Si el mes de la fecha actual es anterior al mes de ingreso, restamos 1 año
        if (edadMeses < 0) {
            edadAnios--;
            edadMeses += 12; // Para corregir el número de meses
        }

        // Si el día de la fecha actual es anterior al día de ingreso, restamos 1 mes
        if (edadDias < 0) {
            edadMeses--;
            const ultimoDiaDelMes = new Date(fechaActual.getFullYear(), fechaActual.getMonth(), 0).getDate();
            edadDias += ultimoDiaDelMes; // Para sumar los días faltantes del mes anterior
        }

        // Devolvemos la antigüedad en formato 'XX años, XX meses, XX días'
        return `${edadAnios} años, ${edadMeses} meses, ${edadDias} días`;
    }


    if (loading) return <div>Cargando...</div>;

    // Filtrar empleados activos si el check está marcado
    // Consideramos activo si fecha_salida es null o vacía
    const filteredData = showActivos
        ? data.filter(emp => !emp.fecha_salida || emp.fecha_salida === "")
        : data;

    // Calcular los elementos a mostrar en la página actual
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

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
            <div className="hidden md:block">
                <Table striped>
                    <Table.Head>
                        <Table.HeadCell>Código</Table.HeadCell>
                        <Table.HeadCell>Nombre</Table.HeadCell>
                        <Table.HeadCell>Cedula</Table.HeadCell>
                        <Table.HeadCell>Puesto</Table.HeadCell>
                        <Table.HeadCell>Correo</Table.HeadCell>
                        <Table.HeadCell>Fecha Ingreso</Table.HeadCell>
                        <Table.HeadCell>Antigüedad</Table.HeadCell>
                        <Table.HeadCell>Salario</Table.HeadCell>
                        <Table.HeadCell>Forma Pago</Table.HeadCell>
                        <Table.HeadCell>Unidad Pago</Table.HeadCell>
                        <Table.HeadCell>Tipo Jornada</Table.HeadCell>
                    </Table.Head>
                    <Table.Body>
                        {currentItems.map((emp) => (
                            <Table.Row key={emp.idempleado}>
                                <Table.Cell>{emp.codigo_empleado}</Table.Cell>
                                <Table.Cell>{emp.nombre_completo}</Table.Cell>
                                <Table.Cell>{emp.idpersona}</Table.Cell>
                                <Table.Cell>{emp.puesto}</Table.Cell>
                                <Table.Cell>{emp.correo_electronico}</Table.Cell>
                                <Table.Cell>{emp.fecha_ingreso}</Table.Cell>
                                <Table.Cell>{calcularAntiguedad(emp.fecha_ingreso)}</Table.Cell>
                                <Table.Cell>{emp.salario.toLocaleString("es-CR", { style: "currency", currency: "CRC" })}</Table.Cell>
                                <Table.Cell>{emp.forma_pago}</Table.Cell>
                                <Table.Cell>{emp.unidad_pago}</Table.Cell>
                                <Table.Cell>{emp.tipo_jornada}</Table.Cell>
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table>
            </div>

            {/* Tabla para móvil (sm) */}
            <div className="block md:hidden">
                <Table striped>
                    <Table.Head>
                        <Table.HeadCell>Código</Table.HeadCell>
                        <Table.HeadCell>Nombre</Table.HeadCell>
                        <Table.HeadCell>Ingreso</Table.HeadCell>
                    </Table.Head>
                    <Table.Body>
                        {currentItems.map((emp) => (
                            <Table.Row key={emp.idempleado}>
                                <Table.Cell>{emp.codigo_empleado}</Table.Cell>
                                <Table.Cell>{emp.nombre_completo}</Table.Cell>
                                <Table.Cell>{emp.fecha_ingreso}</Table.Cell>
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table>
            </div>

            {/* Paginador */}
            <div className="flex justify-center items-center gap-2 mt-4">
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
            </div>
        </>
    );
}


