'use client'

import { getFormateDate } from "@/scripts/tools"
import { ChangeEvent, useState } from "react"


type data = {
    id: number
    fecha: Date
    fecha2: Date
    valor: string
    fecha_str: string

}


export default function page() {


    const [data, setData] = useState<data | null>()


    const [dataForm, setDataForm] = useState({
        fecha_str: ''

    })

    const obtenerDatos = async () => {

        const response = await fetch('/api/test')
        if (response.ok) {

            const newdata: data = await response.json()

            setData(newdata)

            console.log(newdata)


        }



    }



    const aplicartest = async () => {

        const data = {
            id: 0,
            fecha: new Date('2025-02-20'),
            fecha2: new Date(),
            valor: ' prueba 1',
            fecha_str: '2025-02-20'

        }

        const response = await fetch('/api/test', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data)
        })


        if (response.ok) {

            console.log('listo!!! ')
            const resp = await response.json()
            console.log(resp)

            alert('aplicado')
        }


    }

    function handleChanges(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target

        setDataForm({
            ...dataForm,
            [name]: value
        })

        console.log(dataForm)

    }

    return (


        <div>
            <button onClick={aplicartest}> Aplicar </button>
            <br />
            <button onClick={obtenerDatos}> obtener </button>
            <br />

            <input type="date" name="fecha_str" value={data ? data.fecha_str : ''} onChange={handleChanges} />

            <br />
            <p>{data ? getFormateDate(data.fecha_str) : ''}</p>




        </div>
    )



}
