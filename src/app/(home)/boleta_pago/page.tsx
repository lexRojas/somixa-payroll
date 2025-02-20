

import prisma from "@/app/lib/prisma";
import BoletaPago_static from "@/components/BoletaPago_static"



export default  async function first() {


    const data = await prisma.libroSalarios.findFirst({
        where: {
            periodopago_idperiodopago: "PLA0825",
            empleado_idempleado: 79,
        },
        include: {
            empleado: {
                include: { persona: true, proyecto: true, puesto: true },
            },
            LibroDeducciones: true,
        },
    });

    return (
        <div>
            <BoletaPago_static libroSalario={data} />

        </div>
    )

}