'use client'

import { LibroSalarios_interface, PeriodosPlanillasType } from "@/modelos/modelos"
import { useEffect, useState } from "react"
import { Roboto_Condensed } from "next/font/google";
import { HR, Label } from "flowbite-react";
import Image from "next/image";

import logo from "@/../public/images/logo.webp"
import { PeriodoPago } from "@prisma/client";
import { loadPeriodoPagoActivo } from "@/controller/periodo_pago";
import { extraerFechaFromPrismaDate } from "@/scripts/tools";
import { loadVistaPeriodosQuincenales } from "@/controller/vista_periodos_quincenales";

//Cargo el tipo de letra del titulo 
const roboto = Roboto_Condensed({

    style: 'normal',
    subsets: ['latin'],
    weight: '600'
})

type typePropsBoleta = {
    libroSalario: LibroSalarios_interface
}

export default function BoletaPago(props: typePropsBoleta) {

    const { libroSalario } = props


    const [periodoPagoActivo, setPeriodoPagoActivo] = useState<PeriodoPago>()
    const [fechaInicio, setFechaInicio] = useState<Date>()
    const [fechaFinal, setFechaFinal] = useState<Date>()
    const [montoDeducciones, setMontoDeduccion] = useState(0)
    const [periodo, setPeriodo] = useState('')


    useEffect(() => {

        const loadData = async () => {



            if (libroSalario.empleado.unidad_pago == 1) {//empleado x semana 

                const periodoPagoActivo: PeriodoPago = await loadPeriodoPagoActivo()
                const fechaInicio: Date = extraerFechaFromPrismaDate(new Date(periodoPagoActivo!.fechainicio!))
                const fechaFinal: Date = extraerFechaFromPrismaDate(new Date(periodoPagoActivo!.fechafinal!))

                setPeriodo(periodoPagoActivo.idperiodopago)
                setFechaInicio(fechaInicio)
                setFechaFinal(fechaFinal)

            } else {


                const periodoPagoQuincenal: PeriodosPlanillasType[] = await loadVistaPeriodosQuincenales()

                const periodoFilter = periodoPagoQuincenal.find(value => (value.periodo == libroSalario.periodopago_idperiodopago))
                if (periodoFilter) {
                    console.log(periodoFilter)
                    setPeriodo(periodoFilter.periodo)
                    setFechaInicio(extraerFechaFromPrismaDate(new Date(periodoFilter?.fecha_inicio)))
                    setFechaFinal(extraerFechaFromPrismaDate(new Date(periodoFilter?.fecha_final)))
                }

            }



            const totalDeducciones = libroSalario.monto_deducciones_prestamos + libroSalario.monto_deducciones_ley


            setMontoDeduccion(totalDeducciones)

            setPeriodoPagoActivo(periodoPagoActivo!)
        }

        loadData()

    }, [])


    return (
        <div className="flex flex-col max-w-4xl sm:m-auto bg-white bg-opacity-60 sm:w-full mx-2 rounded-md border-solid border-2 border-green-700 ">

            <div className="grid grid-cols-2 ">
                <div>
                    <Image className="p-4" src={logo} alt="Somixa Logo" />
                </div>
                <div className="flex  flex-col justify-center mx-auto">
                    <p className={`${roboto.className} p-1 text-lg md:text-2xl text-center  text-blue-700 `}>BOLETA DE PAGO</p>
                    <p className={`${roboto.className} p-1 text-lg md:text-xl text-center  text-blue-700 `}>
                        {`Periodo de pago: ${periodo} ( ${fechaInicio?.toLocaleDateString()} al ${fechaFinal?.toLocaleDateString()}  ) `}
                    </p>
                </div>

            </div>
            <HR className="bg-black my-0" />
            <div className="flex flex-col p-3">

                <div className="flex flex-row gap-2">

                    <div className="flex flex-row basis-2/5">
                        <Label value="CODIGO EMPLEADO: " />
                        <Label className="pl-2" value={libroSalario && libroSalario.empleado && libroSalario.empleado.codigo_empleado} />
                    </div>

                    <div className="flex flex-row">
                        <Label value="NOMBRE COMPLETO: " />
                        <Label className="pl-2" value={libroSalario && libroSalario.empleado && libroSalario.empleado.persona ? libroSalario.empleado.persona.nombre_completo! : ""} />
                    </div>

                </div>

                <div className="flex flex-row mt-2  gap-2">

                    <div className="flex flex-row basis-2/5">
                        <Label value="PUESTO: " />
                        <Label className="pl-2" value={libroSalario && libroSalario.empleado && libroSalario.empleado.puesto ? libroSalario.empleado.puesto.descripcion!.toUpperCase() : ""} />
                    </div>
                    <div className="flex flex-row">
                        <Label value="PROYECTO: " />
                        <Label className="pl-2" value={libroSalario && libroSalario.empleado && libroSalario.empleado.proyecto ? libroSalario.empleado.proyecto.proyecto!.toUpperCase() : ""} />
                    </div>


                </div>



            </div>
            <HR className="bg-black my-0" />


            <div className="flex flex-row gap-3 w-full">
                <div className="flex flex-col basis-1/2 border border-black  m-3 ">
                    <p className="m-auto font-semibold py-2">DETALLE DE INGRESOS</p>
                    <HR className="bg-black my-0" />

                    <div className="grid grid-cols-3 p-3">
                        <span className="m-auto">DETALLE</span>
                        <span className="m-auto">CANTIDAD</span>
                        <span className="m-auto">MONTO</span>


                        <span>Horas Ordinarias:</span>
                        <span className="m-auto">{libroSalario && libroSalario?.horas_ordinarias.toLocaleString()}</span>
                        <span className="m-auto">{libroSalario && libroSalario?.monto_ordinario.toLocaleString()}</span>

                        <span>Horas Extras:</span>
                        <span className="m-auto">{libroSalario && libroSalario?.horas_extras.toLocaleString()}</span>
                        <span className="m-auto">{libroSalario && libroSalario?.monto_extras.toLocaleString()}</span>

                        <span>Horas Dobles:</span>
                        <span className="m-auto">{libroSalario && libroSalario?.horas_dobles.toLocaleString()}</span>
                        <span className="m-auto">{libroSalario && libroSalario?.monto_dobles.toLocaleString()}</span>

                        <span>Horas Triples:</span>
                        <span className="m-auto">{libroSalario && libroSalario?.horas_triples.toLocaleString()}</span>
                        <span className="m-auto">{libroSalario && libroSalario?.monto_triple.toLocaleString()}</span>

                        <span>Horas Feriados:</span>
                        <span className="m-auto">{libroSalario && libroSalario?.horas_feriadosobl.toLocaleString()}</span>
                        <span className="m-auto">{libroSalario && libroSalario?.monto_feriadosobl.toLocaleString()}</span>

                    </div>
                    <HR className="bg-black my-0" />
                    <div className="grid grid-cols-2 p-3 font-semibold ">
                        <span>TOTAL SALARIO BRUTO:</span>
                        <span className="m-auto">{libroSalario && libroSalario?.monto_salario_bruto.toLocaleString()}</span>
                    </div>
                </div>
                <div className="flex flex-col basis-1/2 border border-black  m-3 ">
                    <div className="flex">
                        <p className="m-auto font-semibold py-2">DETALLE DE DEDUCCIONES</p>
                    </div>
                    <HR className="bg-black my-0" />

                    <div className="grid grid-cols-[70%_30%] flex-grow p-3">
                        <span className="m-auto">DETALLE</span>
                        <span className="m-auto">MONTO</span>
                        <div className="col-span-2 ">
                            {libroSalario && libroSalario?.LibroDeducciones && libroSalario.LibroDeducciones.map((value, idx) => (
                                <div key={idx} className="grid grid-cols-[70%_30%] ">
                                    <span className="ml-0">{value.descripcion}</span>
                                    <span className="ml-auto pr-1">{value.montoaplicado.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>

                    </div>

                    <HR className="bg-black my-0" />

                    <div className="grid grid-cols-2 p-3 font-semibold ">
                        <span>TOTAL  DEDUCCIONES:</span>
                        <span className="ml-auto pr-1">{montoDeducciones.toLocaleString()}</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-row gap-3 w-full">
                <div className="flex flex-col basis-1/2 border border-black  m-3 ">
                    <p className="m-auto font-semibold py-2">RECIBIDO CONFORME DEL EMPLEADO</p>
                    <HR className="bg-black my-0" />
                    <div className="flex flex-col p-3">
                        <div className="h-14 bg-slate-100">

                        </div>


                        <HR className="bg-black my-0" />
                        <span className="m-auto">{libroSalario && libroSalario.empleado && libroSalario.empleado.persona ? libroSalario.empleado.persona.nombre_completo! : ""} </span>


                    </div>

                </div>
                <div className="flex flex-col basis-1/2 border border-black  m-3 ">
                    <div className="flex">
                        <p className="m-auto font-semibold py-2">SALARIO NETO</p>
                    </div>
                    <HR className="bg-black my-0" />

                    <div className="flex flex-grow justify-center  items-center p-3">
                        <p className={`${roboto.className} text-2xl `} >{libroSalario && libroSalario?.monto_salario_neto.toLocaleString()}  </p>
                    </div>
                </div>
            </div>


        </div>
    )
}