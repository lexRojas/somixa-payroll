'use client'

import { getLiquidacion } from "@/controller/serverAction"
import { useEffect } from "react"

export default function Liquidacion() {



    useEffect(() => {


        calcularLiquidacion()

        return () => {

        }
    }, [])


    const calcularLiquidacion = async () => {


        const salarios = [
            {
                mes: 1,
                dias: 31,
                salario: 350000,
                aplica_aguinaldo: true
            },
            {
                mes: 2,
                dias: 28,
                salario: 350000,
                aplica_aguinaldo: true
            },
            {
                mes: 3,
                dias: 31,
                salario: 350000,
                aplica_aguinaldo: true
            },
            {
                mes: 4,
                dias: 30,
                salario: 350000,
                aplica_aguinaldo: true
            },
            {
                mes: 5,
                dias: 30,
                salario: 350000,
                aplica_aguinaldo: true
            },


        ]





        const datos = await getLiquidacion(
            83,
            '2025-05-30',
            1,
            false,
            salarios
        )

        console.log(datos)








    }







    return (

        <div>
            <h1>Liquidaciones</h1>
            <button onClick={() => calcularLiquidacion} >Calcular</button>
        </div>

    )
}