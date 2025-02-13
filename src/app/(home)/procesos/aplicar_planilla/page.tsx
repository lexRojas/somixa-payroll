"use client";

import { Button, HR, Label, Progress, Spinner, Table } from "flowbite-react";

import { Roboto_Condensed } from "next/font/google";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Calendario, DeduccionesGenerales, LibroDeducciones, PeriodoPago, RegistoPagos } from "@prisma/client";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { loadPeriodoPagoActivo } from "@/controller/periodo_pago";

import '@/app/(home)/procesos/planilla/planilla.css'
import notify from "@/scripts/notify";
import { IconEdit, IconDelete } from "@/components/icons/Icons";
import { loadVistaDeduccionesParticulares } from "@/controller/deducciones_particulares";
import { loadRegistroPagosSemanal } from "@/controller/registro_pagos";
import { loadDeduccionesGenerales } from "@/controller/deducciones_generales";
import { loadEmpleadoActivos } from "@/controller/empleado";
import { Empleado_interface, vista_deducciones_particulares_type } from "@/modelos/modelos";
import { loadCalendarioXPeriodoPago } from "@/controller/calendario";

//Cargo el tipo de letra del titulo 
const roboto = Roboto_Condensed({

  style: 'normal',
  subsets: ['latin'],
  weight: '500'
})

type DataTable_type = {
  empleado_idempleado: number
  codigo_empleado: string,
  periodopago_idperiodopago: string,
  salario_hora: number,
  salario_mensual: number,
  nombre_completo: string,
  horas_dobles: number,
  horas_extras: number,
  horas_feriadosnobl: number,
  horas_feriadosobl: number,
  horas_ordinarias: number,
  horas_triples: number,
  monto_deducciones_ley: number,
  monto_deducciones_prestamos: number,
  monto_dobles: number,
  monto_extras: number,
  monto_feriadosobl: number,
  monto_ordinario: number,
  monto_salario_bruto: number,
  monto_salario_neto: number,
  monto_triple: number

}


export default function Form_Persona() {

  //Monto el navegador para ir a diferentes rutas
  const navegate = useRouter()

  //Defino el notificador 
  const notificador = new notify()

  //Defino campos para validacion y mensajes de error
  const blankDataTable: DataTable_type[] = [{
    empleado_idempleado: 0,
    codigo_empleado: '',
    periodopago_idperiodopago: '',
    salario_hora: 0,
    salario_mensual: 0,
    nombre_completo: '',
    horas_dobles: 0,
    horas_extras: 0,
    horas_feriadosnobl: 0,
    horas_feriadosobl: 0,
    horas_ordinarias: 0,
    horas_triples: 0,
    monto_deducciones_ley: 0,
    monto_deducciones_prestamos: 0,
    monto_dobles: 0,
    monto_extras: 0,
    monto_feriadosobl: 0,
    monto_ordinario: 0,
    monto_salario_bruto: 0,
    monto_salario_neto: 0,
    monto_triple: 0,

  }]

  const [dataTable, setDataTable] = useState<DataTable_type[]>(blankDataTable)


  //Defino mi variable de estado 

  const [loadingInfo, setLoadingInfo] = useState(false)
  const [periodoPagoActivo, setPeriodoPagoActivo] = useState<PeriodoPago | null>(null)
  const [progresoPlanilla, setProgresoPlanilla] = useState(0)



  //Defino mi manejador de cambios 
  // const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
  //   const { name, value } = e.target;
  //   setDataForm((prevState) => ({
  //     ...prevState,
  //     [name]: name == 'monto' ? Number.parseInt(value) : value
  //   }))


  // }

  //Cargo los catalogos necesarios 
  useEffect(() => {

    const loadData = async () => {

      setLoadingInfo(true)

      const periodoPagoActivo: PeriodoPago = await loadPeriodoPagoActivo()

      setPeriodoPagoActivo(periodoPagoActivo)
      setLoadingInfo(false)

    }

    loadData()


    return () => {

    }
  }, [])



  const procesarPlanilla = async () => {


    // Cargar informacion necesaria 

    setLoadingInfo(true)


    setDataTable([])

    const empleados: Empleado_interface[] = await loadEmpleadoActivos()
    const registroPagosPeriodo: RegistoPagos[] = await loadRegistroPagosSemanal(periodoPagoActivo!.idperiodopago)
    const deduccionesGenerales: DeduccionesGenerales[] = await loadDeduccionesGenerales()
    const deduccionesParticulares: vista_deducciones_particulares_type[] = await loadVistaDeduccionesParticulares(periodoPagoActivo!.idperiodopago)
    const calendario: Calendario[] = await loadCalendarioXPeriodoPago(periodoPagoActivo!.idperiodopago)

    let progreso = 0
    let avance = 0

    let tipo_jornada = 0

    let empleado_idempleado: number = 0;
    let codigo_empleado: string = '';
    let periodopago_idperiodopago: string;

    let salario_hora: number = 0
    //let salario_mensual: number = 0

    let nombre_completo: string;
    //let idlibrosalarios: number = 0;
    let horas_dobles: number = 0;
    let horas_extras: number = 0;
    //let horas_feriadosnobl: number = 0;
    let horas_feriadosobl: number = 0;
    let horas_ordinarias: number = 0;
    let horas_triples: number = 0;
    //let monto_deducciones_asignadas: number = 0;
    let monto_deducciones_ley: number = 0;
    let monto_deducciones_prestamos: number = 0;
    let monto_dobles: number = 0;
    let monto_extras: number = 0;
    //let monto_feriadonobl: number = 0;
    let monto_feriadosobl: number = 0;
    let monto_ordinario: number = 0;
    let monto_salario_bruto: number = 0;
    let monto_salario_neto: number = 0;
    let monto_triple: number = 0;




    const total = empleados!.length

    // forma_pago:1 = semana  2: mensual 
    const empleados_pago_semanal = empleados!.filter((value) => (value.forma_de_pago == 1))

    //Recorro los empleados semanales  
    for (const empleado of empleados_pago_semanal) {
      //registro de avance
      progreso = progreso + 1
      avance = Math.round((progreso / total) * 100)
      setProgresoPlanilla(avance)

      //procesar pago cada empleado 
      empleado_idempleado = empleado.idempleado
      periodopago_idperiodopago = periodoPagoActivo!.idperiodopago
      nombre_completo = empleado.persona.nombre_completo!
      codigo_empleado = empleado.codigo_empleado

      // tipo_jornada: 1 = Ordinaria 2 = Acumulativa 3 = Parcial Ord.
      tipo_jornada = empleado.tipo_jornada
      salario_hora = empleado.salario


      //Reinicio valores
      horas_dobles = 0;
      horas_extras = 0;
      //horas_feriadosnobl = 0;
      horas_feriadosobl = 0;
      horas_ordinarias = 0;
      horas_triples = 0;
      monto_ordinario = 0
      monto_extras = 0
      monto_feriadosobl = 0
      monto_dobles = 0
      monto_triple = 0
      monto_salario_bruto = 0
      monto_deducciones_ley = 0
      monto_deducciones_prestamos = 0
      monto_salario_neto = 0


      //obtengo los registros de pago del empleado 
      const registro_pago_x_empleado = registroPagosPeriodo.filter((value) => (value.empleado_idempleado == empleado_idempleado))

      for (const registro_pago of registro_pago_x_empleado) {
        // calculo las horas ordinarias y extras en dias ordinarios 
        if (registro_pago.idsiglaasistencia == "TRA") {

          const calendario_dia = calendario.find((value) => {

            const fecha_cal: Date = new Date(value.fecha!)

            const fecha_reg: Date = new Date(registro_pago.fecha)

            // Comparar solo año, mes y día
            return fecha_cal.getUTCDay() == fecha_reg.getUTCDay()

          })


          if (!calendario_dia) {
            notificador.showToastError("Revisar calendario, dia de pago no definido...")
          } else {


            //Dia ordinario 
            if (calendario_dia?.tipo_pago == "POD") {

              horas_ordinarias = horas_ordinarias + registro_pago.horas_ordinarias
              horas_extras = horas_extras + registro_pago.horas_extras

            }

            if (calendario_dia?.tipo_pago == "PDB") {

              horas_dobles = horas_dobles + registro_pago.horas_ordinarias
              horas_triples = horas_triples + registro_pago.horas_extras

            }

            if (calendario_dia?.tipo_pago == "FPO") {

              horas_ordinarias = horas_ordinarias + registro_pago.horas_ordinarias
              horas_extras = horas_extras + registro_pago.horas_extras

              //Suma las horas del feriado para pago a promedio 
              horas_feriadosobl = horas_feriadosobl + 8

            }
          } //IF : Calendario DIA Existe!
        } // IF : Dia =TRA
      }// dejo de recorrer registros diarios de pago 


      // Ajusto Horas segun jornada 1:Ordinaria 2:Acumulativa 3:Parcial-Ord

      if ((tipo_jornada == 2) && (horas_ordinarias + horas_extras) > 48) {
        horas_extras = (horas_ordinarias + horas_extras - 48)
        horas_ordinarias = 48
      }



      // Calculo de salario bruto 
      monto_ordinario = monto_ordinario + (horas_ordinarias * salario_hora)
      monto_extras = monto_extras + (horas_extras * (salario_hora * 1.5))
      monto_feriadosobl = monto_feriadosobl + (horas_feriadosobl * salario_hora) //debe ser la hora promedio, CORREGIR 
      monto_dobles = monto_dobles + (horas_dobles * (salario_hora * 2))
      monto_triple = monto_triple + (horas_triples * (salario_hora * 3))

      monto_salario_bruto = monto_ordinario +
        monto_extras +
        monto_feriadosobl +
        monto_dobles +
        monto_triple





      //PROCESO DE CALCULO DE DEDUCCIONES 

      const libroDeducciones_Empleado: LibroDeducciones[] = []

      //proceso deduciones de ley 
      const deducciones_ley = deduccionesGenerales
        .filter((value) => (value.clase == "Ley"))
        .sort((a, b) => a.iddeduccionesgenerales - b.iddeduccionesgenerales)

      for (const deduccion of deducciones_ley) {

        let monto_deduccion = 0

        //aplica a todo el salario 
        if (deduccion.criterio == "Todos") {
          if (deduccion.tipo == "P") { //aplica un pordentaje 

            monto_deduccion = monto_salario_bruto * deduccion.valor

            //guardo la deducion en el libro de deducciones 
            libroDeducciones_Empleado.push({
              idlibrodeducciones: 0,
              empleado_idempleado: empleado_idempleado,
              descripcion: deduccion.descripcion,
              montoaplicado: monto_deduccion,
              periodopago_idperiodopago: periodopago_idperiodopago
            })

          } else { // si el tipo = "M" => aplica un monto absoluto 

            monto_deduccion = deduccion.valor
            //guardo la deducion en el libro de deducciones 
            libroDeducciones_Empleado.push({
              idlibrodeducciones: 0,
              empleado_idempleado: empleado_idempleado,
              descripcion: deduccion.descripcion,
              montoaplicado: monto_deduccion,
              periodopago_idperiodopago: periodopago_idperiodopago
            })
          }
        }

        // Deduciones de rangos 
        if ((deduccion.criterio == "Entre") && (deduccion.aplicasobresalario == "Exceso")) { //aplica a entre rangos y al exceso del salario no a todo

          if ((monto_salario_bruto >= deduccion.maximo)) {

            if (deduccion.tipo == "P") { //aplica un pordentaje 
              monto_deduccion = (deduccion.maximo - deduccion.minimo) * deduccion.valor

              //guardo la deducion en el libro de deducciones 
              libroDeducciones_Empleado.push({
                idlibrodeducciones: 0,
                empleado_idempleado: empleado_idempleado,
                descripcion: deduccion.descripcion,
                montoaplicado: monto_deduccion,
                periodopago_idperiodopago: periodopago_idperiodopago
              })

            } else { // si el tipo = "M" => aplica un monto absoluto 

              monto_deduccion = deduccion.valor
              //guardo la deducion en el libro de deducciones 
              libroDeducciones_Empleado.push({
                idlibrodeducciones: 0,
                empleado_idempleado: empleado_idempleado,
                descripcion: deduccion.descripcion,
                montoaplicado: monto_deduccion,
                periodopago_idperiodopago: periodopago_idperiodopago
              })
            }
          } else {

            if ((monto_salario_bruto >= deduccion.minimo)) {
              if (deduccion.tipo == "P") { //aplica un pordentaje 
                monto_deduccion = (monto_salario_bruto - deduccion.minimo) * deduccion.valor
                //guardo la deducion en el libro de deducciones 
                libroDeducciones_Empleado.push({
                  idlibrodeducciones: 0,
                  empleado_idempleado: empleado_idempleado,
                  descripcion: deduccion.descripcion,
                  montoaplicado: monto_deduccion,
                  periodopago_idperiodopago: periodopago_idperiodopago
                })

              } else { // si el tipo = "M" => aplica un monto absoluto 

                monto_deduccion = deduccion.valor
                //guardo la deducion en el libro de deducciones 
                libroDeducciones_Empleado.push({
                  idlibrodeducciones: 0,
                  empleado_idempleado: empleado_idempleado,
                  descripcion: deduccion.descripcion,
                  montoaplicado: monto_deduccion,
                  periodopago_idperiodopago: periodopago_idperiodopago
                })
              }
            }
          }
        } //IF criterio == "Entre"
        monto_deducciones_ley = monto_deducciones_ley + monto_deduccion
      }// dejo recorrer deduciones de ley

      //obtengo el total de monto en vales y otros prestamos 
      const deducciona_particulares_empleado = deduccionesParticulares.filter((value) => (value.idempleado == empleado_idempleado))
      monto_deducciones_prestamos = deducciona_particulares_empleado.reduce((total, deduccion) => { return total + deduccion.monto }, 0)

      libroDeducciones_Empleado.push({
        idlibrodeducciones: 0,
        empleado_idempleado: empleado_idempleado,
        descripcion: "Deducciones particulares (vales)",
        montoaplicado: monto_deducciones_prestamos,
        periodopago_idperiodopago: periodopago_idperiodopago
      })

      monto_salario_neto = monto_salario_bruto - monto_deducciones_ley - monto_deducciones_prestamos

      const newDataTable: DataTable_type = {

        empleado_idempleado: empleado_idempleado,
        codigo_empleado: codigo_empleado,
        periodopago_idperiodopago: periodopago_idperiodopago,
        salario_hora: salario_hora,
        salario_mensual: salario_mensual,
        nombre_completo: nombre_completo,
        horas_dobles: horas_dobles,
        horas_extras: horas_extras,
        horas_feriadosnobl: horas_feriadosnobl,
        horas_feriadosobl: horas_feriadosobl,
        horas_ordinarias: horas_ordinarias,
        horas_triples: horas_triples,
        monto_deducciones_ley: monto_deducciones_ley,
        monto_deducciones_prestamos: monto_deducciones_prestamos,
        monto_dobles: monto_dobles,
        monto_extras: monto_extras,
        monto_feriadosobl: monto_feriadosobl,
        monto_ordinario: monto_ordinario,
        monto_salario_bruto: monto_salario_bruto,
        monto_salario_neto: monto_salario_neto,
        monto_triple: monto_triple,

      }

      setDataTable((prevDataTable) => [...prevDataTable, newDataTable])
      setLoadingInfo(false)
    }//dejo de recorrer empleado 
  }
  //Diseño de pagina 
  return (
    <div className="flex flex-col  sm:m-auto bg-white bg-opacity-60 sm:w-full mx-2 rounded-md border-solid border-2 border-green-700 ">
      <ToastContainer />
      <div className="flex">
        <div className="flex w-[70%] justify-center my-auto">
          <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>PROCESO DE APLICACION PLANILLAS || PERIODO -&gt;</p>
          {loadingInfo && <div className="flex justify-center">
            <Spinner aria-label="Cargando catalogos" size="xl" />
          </div>
          }
        </div>

        <div className="flex  w-[30%] justify-center bg-yellow-100">
          <div className="my-auto flex ">
            <Label className="w-full text-lg md:text-3xl text-center  text-red-600 font-semibold"> {periodoPagoActivo?.idperiodopago}</Label>
          </div>
        </div>

      </div>
      <HR className="bg-black my-0" />
      <div>


        <div className="p-4">
          <Progress
            progress={progresoPlanilla}
            progressLabelPosition="outside"
            textLabel="Progreso de cálculo de planillas"
            textLabelPosition="outside"

            labelProgress
            labelText
          />
        </div>

      </div>
      <HR className="bg-black my-0" />

      <div className="flex flex-col gap-0 p-2">

        <div className="mt-3 overflow-scroll max-h-96">
          <Table hoverable className="text-xs">
            <Table.Head>
              <Table.HeadCell>Código</Table.HeadCell>
              <Table.HeadCell>Nombre</Table.HeadCell>
              <Table.HeadCell>Salario Hora</Table.HeadCell>
              <Table.HeadCell>Horas Ord</Table.HeadCell>
              <Table.HeadCell>Horas Ext</Table.HeadCell>
              <Table.HeadCell>Horas Dobles</Table.HeadCell>
              <Table.HeadCell>Horas Triples</Table.HeadCell>
              <Table.HeadCell>Horas Fer</Table.HeadCell>
              <Table.HeadCell>S.Bruto</Table.HeadCell>
              <Table.HeadCell>Ded-Ley</Table.HeadCell>
              <Table.HeadCell>Ded-Par</Table.HeadCell>
              <Table.HeadCell>S. Neto</Table.HeadCell>
              <Table.HeadCell>Seleccionar</Table.HeadCell>
            </Table.Head>

            <Table.Body className="divide-y">

              {dataTable.map((value, idx) => (
                <Table.Row
                  key={idx}
                  className="bg-white dark:border-gray-700 dark:bg-gray-800"

                >
                  <Table.Cell>{value.codigo_empleado}</Table.Cell>
                  <Table.Cell>{value.nombre_completo}</Table.Cell>
                  <Table.Cell>{value.salario_hora.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.horas_ordinarias}</Table.Cell>
                  <Table.Cell>{value.horas_extras}</Table.Cell>
                  <Table.Cell>{value.horas_dobles}</Table.Cell>
                  <Table.Cell>{value.horas_triples}</Table.Cell>
                  <Table.Cell>{value.horas_feriadosobl}</Table.Cell>
                  <Table.Cell>{value.monto_salario_bruto.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.monto_deducciones_ley.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.monto_deducciones_prestamos.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.monto_salario_neto.toLocaleString()}</Table.Cell>

                  <Table.Cell className="flex justify-center">
                    <div className="flex justify-between gap-1  ">
                      <IconEdit className="cursor-pointer" />
                      <IconDelete className="cursor-pointer" />
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}

            </Table.Body>
          </Table>
        </div>



      </div>

      <HR className="my-0 bg-black" />

      <div className="flex flex-row p-4 gap-3 justify-center">
        <Button color="failure" onClick={procesarPlanilla}> Procesar </Button>
        <Button onClick={() => navegate.push("/")}> Cancelar </Button>
      </div>
    </div>
  );
}
