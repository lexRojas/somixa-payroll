'use client'


import { Button } from "flowbite-react"


const emailtest = () => {

    async function sendEmail() {
        const response = await fetch('/api/correo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                toEmails: ['legalcr.rojas@gmail.com'],
                subject: 'Correo de Prueba',
                htmlBody: '<h1>¡Hola! RODRIGO </h1><p>Este es un mensaje de prueba.</p>',
            }),
        });

        const data = await response.json();
        console.log(data);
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