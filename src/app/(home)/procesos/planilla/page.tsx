"use client";

import { Button, HR, Label, Spinner, TextInput } from "flowbite-react";

import { Roboto_Condensed } from "next/font/google";

import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import { Asistencia, PeriodoPago } from "@prisma/client";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import Image from "next/image";
import lupa from '@/../public/images/lupa-w.webp'
import { CRUD_Type } from "@/controller/tipos";
import { loadPeriodoPagoActivo } from "@/controller/periodo_pago";

import { formatDateDDMM, formatTime } from "@/scripts/tools";
import '@/app/(home)/procesos/planilla/planilla.css'
import { loadAsistencia } from "@/controller/asistencia";
import ModalPersonasContratadas from "@/components/ModalPersonasContratadas";
import { registro_pagos_interfase, Vista_Empleados } from "@/modelos/modelos";
import { guardarRegistroPagos } from "@/controller/registro_pagos";

//Cargo el tipo de letra del titulo 
const roboto = Roboto_Condensed({

  style: 'normal',
  subsets: ['latin'],
  weight: '500'
})

export default function Form_Persona() {

  //Monto el navegador para ir a diferentes rutas
  const navegate = useRouter()

  //Defino el notificador 
  const notificador = new notify()

  //Defino campos para validacion y mensajes de error
  const jornadaInicial = {

    idempleado: 0,
    idperiodopago: '',

    asistencia1: "TRA",
    asistencia2: "TRA",
    asistencia3: "DES",
    asistencia4: "TRA",
    asistencia5: "TRA",
    asistencia6: "TRA",
    asistencia7: "TRA",

    fecha1: new Date(),
    horaInicio1: "08:00",
    horaFinal1: "17:00",
    alumerzo1: 1,

    fecha2: new Date(),
    horaInicio2: "08:00",
    horaFinal2: "17:00",
    alumerzo2: 1,

    fecha3: new Date(),
    horaInicio3: "00:00",
    horaFinal3: "00:00",
    alumerzo3: 1,

    fecha4: new Date(),
    horaInicio4: "08:00",
    horaFinal4: "17:00",
    alumerzo4: 1,

    fecha5: new Date(),
    horaInicio5: "08:00",
    horaFinal5: "17:00",
    alumerzo5: 1,

    fecha6: new Date(),
    horaInicio6: "08:00",
    horaFinal6: "17:00",
    alumerzo6: 1,

    fecha7: new Date(),
    horaInicio7: "08:00",
    horaFinal7: "14:00",
    alumerzo7: 1
  }


  const datosPersonalesBlank = {
    idpersona: 0,
    idempleado: 0,
    codigo_empleado: "",
    nombre_completo: "",
    proyecto: "",
    idpuesto: 0,
    descripcion: ""
  }

  //Defino mi variable de estado 
  const [dataForm, setDataForm] = useState(jornadaInicial)
  const [datosPersonales, setDatosPersonales] = useState(datosPersonalesBlank)

  const [loadingInfo, setLoadingInfo] = useState(false)
  const [asistencia, setAsistencia] = useState<Asistencia[]>([])
  const [periodoPagoActivo, setPeriodoPagoActivo] = useState<PeriodoPago>()



  const [openModal, setOpenModal] = useState(false);



  //Defino mi manejador de cambios 
  const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDataForm({
      ...dataForm,
      [name]: value
    })
    console.log(dataForm)

  }

  //Cargo los catalogos necesarios 
  useEffect(() => {

    const loadData = async () => {

      setLoadingInfo(true)

      const asistencia: Asistencia[] = await loadAsistencia()
      const periodoPagoActivo: PeriodoPago = await loadPeriodoPagoActivo()


      const fechaEvento = new Date(periodoPagoActivo.fechainicio!);

      // Obtener el día, mes y año
      const dd = fechaEvento.getUTCDate();
      const mm = fechaEvento.getMonth(); // Los meses comienzan en 0
      const yy = fechaEvento.getFullYear();

      const dia1 = new Date(yy, mm, dd)
      const dia2 = new Date(yy, mm, dd + 1)
      const dia3 = new Date(yy, mm, dd + 2)
      const dia4 = new Date(yy, mm, dd + 3)
      const dia5 = new Date(yy, mm, dd + 4)
      const dia6 = new Date(yy, mm, dd + 5)
      const dia7 = new Date(yy, mm, dd + 6)

      const horainicio1 = formatTime(new Date(yy, mm, dd, 8, 0))
      const horainicio2 = formatTime(new Date(yy, mm, dd + 1, 8, 0))
      const horainicio3 = formatTime(new Date(yy, mm, dd + 2, 0, 0))
      const horainicio4 = formatTime(new Date(yy, mm, dd + 3, 8, 0))
      const horainicio5 = formatTime(new Date(yy, mm, dd + 4, 8, 0))
      const horainicio6 = formatTime(new Date(yy, mm, dd + 5, 8, 0))
      const horainicio7 = formatTime(new Date(yy, mm, dd + 6, 8, 0))

      const horafinal1 = formatTime(new Date(yy, mm, dd, 17, 0))
      const horafinal2 = formatTime(new Date(yy, mm, dd + 1, 14, 0))
      const horafinal3 = formatTime(new Date(yy, mm, dd + 2, 0, 0))
      const horafinal4 = formatTime(new Date(yy, mm, dd + 3, 17, 0))
      const horafinal5 = formatTime(new Date(yy, mm, dd + 4, 17, 0))
      const horafinal6 = formatTime(new Date(yy, mm, dd + 5, 17, 0))
      const horafinal7 = formatTime(new Date(yy, mm, dd + 6, 17, 0))


      const newJornadaInicial = {

        idempleado: 0,
        idperiodopago: '',

        asistencia1: "TRA",
        asistencia2: "TRA",
        asistencia3: "DES",
        asistencia4: "TRA",
        asistencia5: "TRA",
        asistencia6: "TRA",
        asistencia7: "TRA",

        fecha1: dia1, horaInicio1: horainicio1, horaFinal1: horafinal1, alumerzo1: 1,
        fecha2: dia2, horaInicio2: horainicio2, horaFinal2: horafinal2, alumerzo2: 1,
        fecha3: dia3, horaInicio3: horainicio3, horaFinal3: horafinal3, alumerzo3: 1,
        fecha4: dia4, horaInicio4: horainicio4, horaFinal4: horafinal4, alumerzo4: 1,
        fecha5: dia5, horaInicio5: horainicio5, horaFinal5: horafinal5, alumerzo5: 1,
        fecha6: dia6, horaInicio6: horainicio6, horaFinal6: horafinal6, alumerzo6: 1,
        fecha7: dia7, horaInicio7: horainicio7, horaFinal7: horafinal7, alumerzo7: 1,

      }

      setDataForm(newJornadaInicial)
      setAsistencia(asistencia)
      setPeriodoPagoActivo(periodoPagoActivo)
      setLoadingInfo(false)

    }

    loadData()


    return () => {

    }
  }, [])



  // Guardar los datos 
  const validarDatos = () => {





    const validateDataForm = { ...dataForm }

    validateDataForm.idempleado = datosPersonales.idempleado
    if (periodoPagoActivo! && periodoPagoActivo.idperiodopago!) {
      validateDataForm.idperiodopago = periodoPagoActivo.idperiodopago
    }
    console.log(JSON.stringify(validateDataForm))

    guardarDatos(validateDataForm)

    // }
  }

  const guardarDatos = async (registro: registro_pagos_interfase) => {
    const response = await guardarRegistroPagos(registro)

    if (response == CRUD_Type.OK) {
      notificador.showToastSucces('Empleado creado con exito! ')
    } else {

      if (response == CRUD_Type.DUPLICATE) {
        notificador.showToastError('Empleado duplicado!! intente otro... ')
      } else {
        notificador.showToastError('No fue posible crear el empleado, posiblemente esta')
      }
    }
  }

  //Defino mi funcion de retorno del modal 
  const handleClose = () => setOpenModal(false);
  const handleResolve = (persona: Vista_Empleados) => {


    setDatosPersonales(persona)

    // setDataForm({ ...dataForm, persona_idpersona: persona.idpersona })
    setOpenModal(false)

  }



  const getFechaLabel = (fecha: Date): string => {

    const diaSemana: string[] = [
      'Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'
    ]
    const dia = diaSemana[fecha.getDay()]

    return `${dia}:(${formatDateDDMM(fecha)})`
  }


  //Diseño de pagina 
  return (
    <div className="flex flex-col max-w-2xl m-auto bg-white bg-opacity-60 sm:w-full rounded-md border-solid border-2 border-green-700 ">
      <ToastContainer />

      <div className="m-2 block ">
        <p className={`${roboto.className} p-1  text-xl text-center  text-blue-700 `}>REGISTRO DE PLANILLAS</p>
        {loadingInfo && <div className="flex justify-center">
          <Spinner aria-label="Cargando catalogos" size="xl" />
        </div>
        }
      </div>
      <HR className="m-1 bg-black" />

      <fieldset className="p-4">
        <div className="grid grid-cols-2 gap-2">

          <div>
            <div className="flex flex-row gap-2">

              <div className="basis-25">
                <div className="mt-1 block ">
                  <Label htmlFor="codigo_empleado" value="ID Empleado" />
                </div>
                <TextInput
                  value={datosPersonales.codigo_empleado}
                  name="codigo_empleado"
                  type="text"
                  disabled

                />
              </div>
              <div className="flex  self-end h-10">
                <Button onClick={() => setOpenModal(true)}><Image alt='Buscar' src={lupa} className="max-w-3" />  </Button>
              </div>
            </div>
          </div>

          <div className="border rounded-lg bg-yellow-100">
            <div className="mt-1 flex justify-center">
              <Label className="font-bold " value="PERIODO PAGO" />
            </div>
            <div className="mt-1 flex ">
              <Label className="w-full text-3xl text-center  text-red-600 font-semibold"> {periodoPagoActivo?.idperiodopago}</Label>
            </div>

          </div>
          <div className="col-span-2" >
            <div className="mt-1 block">
              <Label value="Proyecto:" />
            </div>
            <p>{datosPersonales.proyecto.toUpperCase()}</p>
          </div>

          <div >
            <div className="mt-1 block">
              <Label value="Nombre completo:" />
            </div>
            <p>{datosPersonales.nombre_completo.toUpperCase()}</p>
          </div>
          <div >
            <div className="mt-1 block">
              <Label value="Puesto:" />
            </div>
            <p>{datosPersonales.descripcion.toUpperCase()}</p>
          </div>

        </div>

        <HR className="my-3 bg-black" />


        <div className="flex flex-col gap-0">

          {/* 1-VIERNES */}
          <div className="grid grid-cols-5  gap-0">
            <div className="flex flex-col  justify-center  border-black  border-l border-t  rounded-ss-xl">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha1)} </p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black   border-t  p-1">
              <Label htmlFor="hora_inicio" className="text-center block mb-0 text-sm font-medium text-gray-900">Asistencia</Label>
              <div className="custom-select" >
                <select
                  name="asistencia1"
                  onChange={handleChanges}
                  value={dataForm.asistencia1}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   border-t  p-1">
              <Label htmlFor="horaInicio1" className="text-center block mb-0 text-sm font-medium text-gray-900">Entrada (HH:MM)</Label>
              <TextInput
                onChange={handleChanges}
                value={dataForm.horaInicio1}
                name="horaInicio1"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   border-t  p-1">
              <Label htmlFor="horaFinal1" className="text-center block mb-0 text-sm font-medium text-gray-900">Salida (HH:MM)</Label>
              <TextInput
                onChange={handleChanges}
                value={dataForm.horaFinal1}
                name="horaFinal1"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black   border-t  border-r p-1   rounded-se-xl">
              <Label htmlFor="alumerzo1" className="text-center block mb-0 text-sm font-medium text-gray-900">H Almuerzo</Label>
              <TextInput
                onChange={handleChanges}
                value={dataForm.alumerzo1}
                name="alumerzo1"
                type="number"
                placeholder="1"
                sizing="sm"
              />
            </div>
          </div>

          {/* 2-SABADO */}
          <div className="grid grid-cols-5  gap-0">
            <div className="flex flex-col  justify-center  border-black  border-l  ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha2)}</p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black    p-1">

              <div className="custom-select" >
                <select
                  name="asistencia2"
                  onChange={handleChanges}

                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <TextInput
                onChange={handleChanges}
                value={dataForm.horaInicio2}
                name="horaInicio2"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <TextInput
                onChange={handleChanges}
                value={dataForm.horaFinal2}
                name="horaFinal2"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black   border-r p-1   ">

              <TextInput
                onChange={handleChanges}
                value={dataForm.alumerzo2}
                name="alumerzo2"
                type="number"
                placeholder="1"
                sizing="sm"
              />
            </div>
          </div>

          {/* 3-DOMINGO */}
          <div className="grid grid-cols-5  gap-0">
            <div className="flex flex-col  justify-center bg-red-600 text-white font-bold  border-black  border-l  ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha3)}</p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-500 border-black    p-1">

              <div className="custom-select" >
                <select
                  name="asistencia3"
                  onChange={handleChanges}
                  value={dataForm.asistencia3}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-500 border-black   p-1">

              <TextInput
                onChange={handleChanges}
                value={dataForm.horaInicio3}
                name="horaInicio3"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-500 border-black   p-1">

              <TextInput
                onChange={handleChanges}
                value={dataForm.horaFinal3}
                name="horaFinal3"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-500 border-black   border-r p-1   ">

              <TextInput
                onChange={handleChanges}
                value={dataForm.alumerzo3}
                name="alumerzo3"
                type="number"
                placeholder="1"
                sizing="sm"
              />
            </div>
          </div>

          {/* 4-LUNES */}
          <div className="grid grid-cols-5  gap-0">
            <div className="flex flex-col  justify-center  border-black  border-l  ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha4)}</p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black    p-1">

              <div className="custom-select" >
                <select
                  name="asistencia4"
                  onChange={handleChanges}
                  value={dataForm.asistencia4}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <TextInput
                onChange={handleChanges}
                value={dataForm.horaInicio4}
                name="horaInicio4"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <TextInput
                onChange={handleChanges}
                value={dataForm.horaFinal4}
                name="horaFinal4"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black   border-r p-1   ">

              <TextInput
                onChange={handleChanges}
                value={dataForm.alumerzo4}
                name="alumerzo4"
                type="number"
                placeholder="1"
                sizing="sm"
              />
            </div>
          </div>

          {/* 5-MARTES */}
          <div className="grid grid-cols-5  gap-0">
            <div className="flex flex-col  justify-center  border-black  border-l  ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha5)}</p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black    p-1">

              <div className="custom-select" >
                <select
                  name="asistencia5"
                  onChange={handleChanges}
                  value={dataForm.asistencia5}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <TextInput
                onChange={handleChanges}
                value={dataForm.horaInicio5}
                name="horaInicio5"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <TextInput
                onChange={handleChanges}
                value={dataForm.horaFinal5}
                name="horaFinal5"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black   border-r p-1   ">

              <TextInput
                onChange={handleChanges}
                value={dataForm.alumerzo5}
                name="alumerzo5"
                type="number"
                placeholder="1"
                sizing="sm"
              />
            </div>
          </div>

          {/* 6-MIERCOLES */}
          <div className="grid grid-cols-5  gap-0">
            <div className="flex flex-col  justify-center  border-black  border-l  ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha6)}</p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black    p-1">

              <div className="custom-select" >
                <select
                  name="asistencia6"
                  onChange={handleChanges}
                  value={dataForm.asistencia6}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <TextInput
                onChange={handleChanges}
                value={dataForm.horaInicio6}
                name="horaInicio6"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <TextInput
                onChange={handleChanges}
                value={dataForm.horaFinal6}
                name="horaFinal6"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black   border-r p-1   ">

              <TextInput
                onChange={handleChanges}
                value={dataForm.alumerzo6}
                name="alumerzo6"
                type="number"
                placeholder="1"
                sizing="sm"
              />
            </div>
          </div>

          {/* 7-JUEVES */}
          <div className="grid grid-cols-5  gap-0">
            <div className="flex flex-col  justify-center  border-black  border-l border-b  rounded-es-xl ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha7)}</p>
            </div>            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black    border-b p-1">
              <div className="custom-select" >
                <select
                  name="asistencia7"
                  onChange={handleChanges}
                  value={dataForm.asistencia7}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   border-b p-1">
              <TextInput
                onChange={handleChanges}
                value={dataForm.horaInicio7}
                name="horaInicio7"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black    border-b p-1">
              <TextInput
                onChange={handleChanges}
                value={dataForm.horaFinal7}
                name="horaFinal7"
                type="time"
                placeholder="HH:MM"
                sizing="sm"
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black    border-b border-r p-1   rounded-ee-xl">
              <TextInput
                onChange={handleChanges}
                value={dataForm.alumerzo7}
                name="alumerzo7"
                type="number"
                placeholder="1"
                sizing="sm"
              />
            </div>
          </div>

        </div>

        <HR className="my-3 bg-black" />

        <div className="flex flex-row p-4 gap-3 justify-center">
          <Button onClick={validarDatos}> Registrar </Button>
          <Button onClick={() => navegate.push("/")}> Cancelar </Button>
        </div>

      </fieldset>



      {openModal && <ModalPersonasContratadas
        onClose={handleClose}
        resolveSelection={handleResolve}
        show={openModal}
      />}

    </div>
  );
}

