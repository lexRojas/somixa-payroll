'use server'

import useInactivityLogout from "@/app/lib/hooks";
import prisma from "@/app/lib/prisma";
import BoletaPago_static_quincenal from "@/components/BoletaPago_static_quincenal";



export default async function first() {

    useInactivityLogout()

    const data = await prisma.libroSalarios.findFirst({
        where: {
            periodopago_idperiodopago: "Q01-0225",
            empleado_idempleado: 78,
        },
        include: {
            empleado: {
                include: { persona: true, proyecto: true, puesto: true },
            },
            LibroDeducciones: true,
        },
    });

    return (
        <BoletaPago_static_quincenal libroSalario={data} />
    )

}