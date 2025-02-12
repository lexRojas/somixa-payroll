/*/* eslint-disable @typescript-eslint/no-unused-vars */


"use client";

import { Button, HR, Label, Spinner, Table, TextInput } from "flowbite-react";

import { Roboto_Condensed } from "next/font/google";

import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import { PeriodoPago } from "@prisma/client";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { loadPeriodoPagoActivo } from "@/controller/periodo_pago";

import '@/app/(home)/procesos/planilla/planilla.css'
import Image from "next/image";
import lupa from '@/../public/images/lupa-w.webp'
import notify from "@/scripts/notify";
import { Vista_Empleados } from "@/modelos/modelos";
import ModalEmpleados from "@/components/ModalEmpleados";
import { IconEdit, IconDelete } from "@/components/icons/Icons";

//Cargo el tipo de letra del titulo 
const roboto = Roboto_Condensed({

  style: 'normal',
  subsets: ['latin'],
  weight: '500'
})


type dataTableType = {
  idpersona: number,
  idempleado: number,
  codigo_empleado: string,
  nombre_completo: string,
  iddeduccionesparticulares: number,
  descripcion: string,
  monto: number,
  periodopago_idperiodopago: string

}
export default function Form_Persona() {

  //Monto el navegador para ir a diferentes rutas
  const navegate = useRouter()

  //Defino el notificador 
  const notificador = new notify()

  //Defino campos para validacion y mensajes de error
  const blankForm = {
    iddeduccionesparticulares: 0,
    monto: 0,
    descripcion: '',
    idempleado: 0,
    codigo_empleado: '',
    periodopago_idperiodopago: '',
    nombre_completo: ''
  }

  const [dataTable, setDataTable] = useState<dataTableType[]>([])


  //Defino mi variable de estado 
  const [dataForm, setDataForm] = useState(blankForm)

  const [loadingInfo, setLoadingInfo] = useState(false)
  const [periodoPagoActivo, setPeriodoPagoActivo] = useState<PeriodoPago | null>(null)
  const [validacion_OK, setValidacion] = useState(false)
  const [openModal, setOpenModal] = useState(false);



  //Defino mi manejador de cambios 
  const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDataForm((prevState) => ({
      ...prevState,
      [name]: value
    }))


  }





  //Cargo los catalogos necesarios 
  useEffect(() => {

    const loadData = async () => {

      setLoadingInfo(true)

      const periodoPagoActivo: PeriodoPago = await loadPeriodoPagoActivo()

      // setDataForm(blankForm)
      setPeriodoPagoActivo(periodoPagoActivo)
      setLoadingInfo(false)

    }

    loadData()


    return () => {

    }
  }, [])



  // Guardar los datos 
  const validarDatos = () => {



  }

  // const guardarDatos = async (registro: registro_pagos_interfase) => {
  //   const response = await guardarRegistroPagos(registro)

  //   if (response == CRUD_Type.OK) {
  //     notificador.showToastSucces('Empleado creado con exito! ')
  //   } else {

  //     if (response == CRUD_Type.DUPLICATE) {
  //       notificador.showToastError('Empleado duplicado!! intente otro... ')
  //     } else {
  //       notificador.showToastError('No fue posible crear el empleado, posiblemente esta')
  //     }
  //   }
  // }

  //Defino mi funcion de retorno del modal 
  const handleClose = () => setOpenModal(false);
  const handleResolve = async (persona: Vista_Empleados) => {

    const newDataForm = {
      ...dataForm,

      monto: 0.0,
      descripcion: '',
      empleado_idempleado: persona.idempleado,
      codigo_empleado: persona.codigo_empleado,
      periodopago_idperiodopago: periodoPagoActivo!.idperiodopago,
      nombre_completo: persona.nombre_completo

    }

    setDataForm(newDataForm)

    setOpenModal(false)



  }


  const incluirDeduccion = () => {


    const newDataTable: dataTableType[] = [...dataTable,
    {
      codigo_empleado: dataForm.codigo_empleado,
      idempleado: dataForm.idempleado,
      nombre_completo: dataForm.nombre_completo,
      descripcion: dataForm.descripcion,
      monto: dataForm.monto,
      idpersona: 0,
      iddeduccionesparticulares: dataForm.iddeduccionesparticulares,
      periodopago_idperiodopago: dataForm.periodopago_idperiodopago
    }


    ]


    setDataTable(newDataTable)

  }

  /**
   * @description Borra los items de la tabla 
   * @param idx 
   */
  const deleteItem = (idx: number) => {

    //Borrar item 
    const newDataTable = [...dataTable]
    newDataTable.splice(idx, 1)
    setDataTable(newDataTable)




  }

  const modfyItem = (idx: number) => {

    const newDataForm = {
      ...dataForm,

      iddeduccionesparticulares: dataTable[idx].iddeduccionesparticulares,
      monto: dataTable[idx].monto,
      descripcion: dataTable[idx].descripcion,
      idempleado: dataTable[idx].idempleado,
      codigo_empleado: dataTable[idx].codigo_empleado,
      periodopago_idperiodopago: dataTable[idx].periodopago_idperiodopago,
      nombre_completo: dataTable[idx].nombre_completo,
    }

    setDataForm(newDataForm)



  }

  //Diseño de pagina 
  return (
    <div className="flex flex-col max-w-2xl sm:m-auto bg-white bg-opacity-60 sm:w-full mx-2 rounded-md border-solid border-2 border-green-700 ">
      <ToastContainer />
      <div className="flex">
        <div className="flex w-[70%] justify-center my-auto">
          <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>REGISTRO DE DEDUCCIONES</p>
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



      <div className="flex flex-col gap-0 p-2">

        <div className="flex flex-row flex-wrap gap-2">
          <div className="mt-2 flex flex-col basis-1/3">
            <Label value="Codigo Empleado" />
            <div className="flex flex-row gap-x-2">
              <TextInput
                value={dataForm.codigo_empleado}
                disabled
              />
              <div >
                <Button className="py-1.5" onClick={() => setOpenModal(true)}><Image alt='Buscar' src={lupa} className="max-w-3" />  </Button>
              </div>
            </div>

          </div>

          <div className="mt-2 flex flex-col flex-grow">
            <Label value="Nombre del Empleado" />
            <TextInput
              value={dataForm.nombre_completo}
              disabled
            />

          </div>


        </div>

        <div className="flex flex-row gap-2">
          <div className="mt-2 flex flex-col flex-grow">
            <Label htmlFor="descripcion" value="Descripción (Motivo)" />
            <TextInput
              type="text"
              name="descripcion"
              value={dataForm.descripcion}
              onChange={handleChanges}
            />
          </div>

          <div className="mt-2 flex flex-col ">
            <Label htmlFor="monto" value="Monto" />
            <TextInput
              name="monto"
              type="number"
              min={0}
              onChange={handleChanges}
              value={dataForm.monto == 0 ? '' : dataForm.monto}
            />

          </div>

          <div className="mt-auto  flex flex-col ">

            <Button
              className="p-0 bg-orange-500"
              onClick={incluirDeduccion}>
              <p className="font-semibold">Incluir</p>
            </Button>

          </div>
        </div>
        <div className="mt-3 overflow-scroll max-h-96">
          <Table hoverable className="text-xs">
            <Table.Head>
              <Table.HeadCell>Código</Table.HeadCell>
              <Table.HeadCell>Nombre</Table.HeadCell>
              <Table.HeadCell>Motivo</Table.HeadCell>
              <Table.HeadCell>Monto</Table.HeadCell>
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
                  <Table.Cell>{value.descripcion}</Table.Cell>
                  <Table.Cell>{value.monto}</Table.Cell>

                  <Table.Cell className="flex justify-center">
                    <div className="flex justify-between gap-1  ">
                      <IconEdit className="cursor-pointer" onClick={() => modfyItem(idx)} />
                      <IconDelete className="cursor-pointer" onClick={() => deleteItem(idx)} />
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
        <Button onClick={validarDatos}> Registrar </Button>
        <Button onClick={() => navegate.push("/")}> Cancelar </Button>
      </div>
      {openModal && <ModalEmpleados
        onClose={handleClose}
        resolveSelection={handleResolve}
        show={openModal}
      />}
    </div>
  );
}

