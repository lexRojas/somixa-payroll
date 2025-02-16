import { PeriodoPago } from "@prisma/client"
import prisma from "@/app/lib/prisma";
import { extraerFechaToStr } from "@/scripts/tools";

export default async function InfoPeriodo() {

    const periodoPago: PeriodoPago | null = await prisma.periodoPago.findFirst({
        where: { abierto: true },
    });


    return (
        <div className="border flex flex-col ml-4 mb-4 shadow-lg p-4  ">
            <p className="text-red-950 font-semibold  text-xs md:text-xl">PERIODO ACTIVO: {periodoPago!.idperiodopago} </p>
            <p className="text-blue-950 font-medium text-sm"> {`DESDE: ${extraerFechaToStr(periodoPago!.fechainicio!)} a ${extraerFechaToStr(periodoPago!.fechafinal!)}`}</p>
        </div>

    )

}