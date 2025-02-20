'use client'


import { Button } from "flowbite-react"


const emailtest = () => {

    async function sendEmail() {
        await fetch('/api/correo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                subject: 'BOLETA DE PAGO - SOMIXA',
                idperiodopago: 'PLA0825',
                idempleado: 80

            }),
        });
    }



    return (


        <div>

            <h1>hola desde aqui...</h1>
            <Button
                onClick={sendEmail}> Mandar Correo</Button>
        </div>

    )
}

export default emailtest