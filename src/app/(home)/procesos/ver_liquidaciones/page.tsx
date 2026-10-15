'use client'

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Checkbox, HR, Spinner, Table, Tooltip } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import notify from "@/scripts/notify";
import { Liquidacion } from "@prisma/client";
import {
    aprobarLiquidacion,
    eliminarLiquidacion,
    listarLiquidaciones,
} from "@/app/lib/actions/liquidacion";
import { descargarPDF } from "@/scripts/pdfLiquidacion";
import { ModalYesNo } from "@/components/ModalYesNo";
import useInactivityLogout from "@/app/lib/hooks";

const roboto = Roboto_Condensed({
    style: 'normal',
    subsets: ['latin'],
    weight: '500'
})

// Motivo de salida: mismo mapeo del select de la pantalla de Terminaciones
const motivosSalida: { [clave: string]: string } = {
    "1": "Con Responsabilidad Patronal",
    "2": "SIN Responsabilidad Patronal",
    "3": "Mutuo Acuerdo",
    "4": "Renuncia Voluntaria",
    "5": "Jubilación",
}

const formatoMoneda = (valor: number) =>
    valor.toLocaleString("es-CR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })

type ModalPendiente = {
    tipo: "aprobar" | "borrar";
    liquidacion: Liquidacion;
} | null;

export default function VerLiquidaciones() {

    useInactivityLogout()

    const navegate = useRouter()
    const notificador = new notify()

    const [loading, setLoading] = useState(false)
    // REQ-LIQ-009: el filtro inicia mostrando pendientes
    const [filtroAprobadas, setFiltroAprobadas] = useState(false)
    const [filas, setFilas] = useState<Liquidacion[]>([])
    const [modal, setModal] = useState<ModalPendiente>(null)

    const cargar = useCallback(async (aprobadas: boolean) => {
        setLoading(true)
        const resultado = await listarLiquidaciones(aprobadas ? "aprobada" : "pendiente")
        if (!resultado.ok || !resultado.data) {
            notificador.showToastError(resultado.error ?? "No se pudo obtener las liquidaciones.")
            setFilas([])
        } else {
            setFilas(resultado.data)
        }
        setLoading(false)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        cargar(filtroAprobadas)
    }, [filtroAprobadas, cargar])

    // REQ-LIQ-017: Ver descarga el PDF desde el payload snapshot
    const handleVer = async (liquidacion: Liquidacion) => {
        setLoading(true)
        const pdf = await descargarPDF(liquidacion.payload)
        if (!pdf.ok) {
            notificador.showToastError(pdf.error ?? "No se pudo generar el PDF.")
        }
        setLoading(false)
    }

    // REQ-LIQ-010 / REQ-LIQ-012: abrir y cancelar modales sin efectos
    const solicitarAprobacion = (liquidacion: Liquidacion) => {
        setModal({ tipo: "aprobar", liquidacion })
    }

    const solicitarBorrado = (liquidacion: Liquidacion) => {
        setModal({ tipo: "borrar", liquidacion })
    }

    const cerrarModal = () => {
        setModal(null)
    }

    const confirmarModal = async (yes: boolean) => {
        const accion = modal
        setModal(null)

        if (!yes || !accion) {
            return
        }

        setLoading(true)

        if (accion.tipo === "aprobar") {
            // REQ-LIQ-011: la baja del empleado ocurre en servidor (transacción)
            const resultado = await aprobarLiquidacion(accion.liquidacion.idliquidacion)
            if (!resultado.ok) {
                notificador.showToastError(resultado.error ?? "No se pudo aprobar la liquidación.")
                setLoading(false)
                return
            }

            notificador.showToastSucces("Liquidación aprobada.")

            // REQ-LIQ-016: PDF al aprobar
            const pdf = await descargarPDF(resultado.payload)
            if (!pdf.ok) {
                notificador.showToastError(pdf.error ?? "No se pudo generar el PDF.")
            }

            // REQ-LIQ-014: deja de mostrarse en el filtro de pendientes
            await cargar(filtroAprobadas)
        } else {
            // REQ-LIQ-013: el servidor impide borrar aprobadas
            const resultado = await eliminarLiquidacion(accion.liquidacion.idliquidacion)
            if (!resultado.ok) {
                notificador.showToastError(resultado.error ?? "No se pudo eliminar la liquidación.")
                setLoading(false)
                return
            }

            notificador.showToastSucces("Liquidación eliminada.")
            await cargar(filtroAprobadas)
        }

        setLoading(false)
    }

    return (
        <div className="flex flex-col m-auto bg-white bg-opacity-60 rounded-md border-solid border-2 border-green-700">
            <ToastContainer />
            <div className="flex flex-row items-center justify-between">
                <div className="flex justify-center my-auto">
                    <p className={`${roboto.className} p-2 text-xl text-center text-blue-700`}>VER LIQUIDACIONES</p>
                    {loading && <div className="flex justify-center">
                        <Spinner aria-label="Cargando liquidaciones" size="sm" />
                    </div>
                    }
                </div>
                <div className="flex items-center gap-2 mr-3">
                    <Checkbox
                        id="filtro_aprobadas"
                        checked={filtroAprobadas}
                        onChange={(e) => setFiltroAprobadas(e.target.checked)}
                    />
                    <label htmlFor="filtro_aprobadas" className="text-sm">Mostrar aprobadas</label>
                </div>
            </div>
            <HR className="bg-black my-0" />

            <div className="p-3 overflow-x-auto">
                <Table>
                    <Table.Head>
                        <Table.HeadCell>N° Empleado</Table.HeadCell>
                        <Table.HeadCell>Nombre</Table.HeadCell>
                        <Table.HeadCell>Fecha Ing</Table.HeadCell>
                        <Table.HeadCell>Fecha Salida</Table.HeadCell>
                        <Table.HeadCell>Antigüedad</Table.HeadCell>
                        <Table.HeadCell>Vacaciones</Table.HeadCell>
                        <Table.HeadCell>Modo Liquidación</Table.HeadCell>
                        <Table.HeadCell>Cesantía</Table.HeadCell>
                        <Table.HeadCell>Preaviso</Table.HeadCell>
                        <Table.HeadCell>Aguinaldo</Table.HeadCell>
                        <Table.HeadCell>Vacaciones</Table.HeadCell>
                        <Table.HeadCell>Total</Table.HeadCell>
                        <Table.HeadCell>Acciones</Table.HeadCell>
                    </Table.Head>
                    <Table.Body className="divide-y">
                        {filas.map((fila) => {
                            const rawPayload = fila.payload as unknown;
                            let payloadObj:
                                | { data?: { antiguedad?: { years: number; months: number; days: number } }; antiguedad?: { years: number; months: number; days: number } }
                                | undefined;

                            if (rawPayload) {
                                try {
                                    const parsed =
                                        typeof rawPayload === "string"
                                            ? JSON.parse(rawPayload)
                                            : rawPayload;
                                    payloadObj = parsed as
                                        | { data?: { antiguedad?: { years: number; months: number; days: number } }; antiguedad?: { years: number; months: number; days: number } }
                                        | undefined;
                                } catch {
                                    payloadObj = undefined;
                                }
                            }

                            const antig =
                                payloadObj?.data?.antiguedad ??
                                payloadObj?.antiguedad;
                            const antiguedadTexto = antig
                                ? `A: ${antig.years} M: ${antig.months} D: ${antig.days}`
                                : "A: - M: - D: -";

                            return (
                                <Table.Row key={fila.idliquidacion}>
                                    <Table.Cell>{fila.codigo_empleado}</Table.Cell>
                                    <Table.Cell>
                                        <Tooltip
                                            trigger="hover"
                                            content={
                                                <>
                                                    {fila.puesto}
                                                    <br />
                                                    {fila.unidad_pago === 1
                                                        ? `${fila.salario.toLocaleString("es-CR")} x Hora`
                                                        : `${fila.salario.toLocaleString("es-CR")} Mensual`}
                                                </>
                                            }
                                        >
                                            <span>{fila.nombre_completo}</span>
                                        </Tooltip>
                                    </Table.Cell>
                                    <Table.Cell>{fila.fecha_ingreso}</Table.Cell>
                                    <Table.Cell>{fila.fecha_salida}</Table.Cell>
                                    <Table.Cell>{antiguedadTexto}</Table.Cell>
                                    <Table.Cell>{fila.saldo_vacaciones}</Table.Cell>
                                    <Table.Cell>{motivosSalida[fila.motivo_salida] ?? fila.motivo_salida}</Table.Cell>
                                    <Table.Cell>{formatoMoneda(fila.monto_cesantia)}</Table.Cell>
                                    <Table.Cell>{formatoMoneda(fila.monto_preaviso)}</Table.Cell>
                                    <Table.Cell>{formatoMoneda(fila.monto_aguinaldo)}</Table.Cell>
                                    <Table.Cell>{formatoMoneda(fila.monto_vacaciones)}</Table.Cell>
                                    <Table.Cell>{formatoMoneda(fila.monto_total)}</Table.Cell>
                                    <Table.Cell>
                                        <div className="flex flex-wrap gap-1">
                                            <Button
                                                size="xs"
                                                className="flex-1"
                                                onClick={() => handleVer(fila)}
                                            >
                                                Ver
                                            </Button>
                                            {fila.estado === "pendiente" && (
                                                <>
                                                    <Button
                                                        size="xs"
                                                        color="success"
                                                        className="flex-1"
                                                        onClick={() => solicitarAprobacion(fila)}
                                                    >
                                                        Aprobar
                                                    </Button>
                                                    <Button
                                                        size="xs"
                                                        color="failure"
                                                        className="flex-1"
                                                        onClick={() => solicitarBorrado(fila)}
                                                    >
                                                        Borrar
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    </Table.Cell>
                                </Table.Row>
                            );
                        })}
                        {filas.length === 0 && !loading && (
                            <Table.Row>
                                <Table.Cell colSpan={13}>
                                    <div className="text-center text-sm text-gray-500">
                                        No hay liquidaciones {filtroAprobadas ? "aprobadas" : "pendientes"}.
                                    </div>
                                </Table.Cell>
                            </Table.Row>
                        )}
                    </Table.Body>
                </Table>
            </div>

            <HR className="bg-black my-0" />
            <div className="flex flex-row flex-grow py-2 px-11 justify-center gap-2">
                <Button
                    className="flex-1"
                    onClick={() => navegate.push("/")}
                > Salir </Button>
            </div>

            {modal && <ModalYesNo
                show={modal !== null}
                mensaje={modal.tipo === "aprobar"
                    ? `¿Desea aprobar la liquidación de ${modal.liquidacion.nombre_completo}? Al aprobar se dará de baja al empleado.`
                    : `¿Desea borrar la liquidación de ${modal.liquidacion.nombre_completo}?`}
                onClose={cerrarModal}
                resolveSelection={confirmarModal}
            />}
        </div>
    );
}
