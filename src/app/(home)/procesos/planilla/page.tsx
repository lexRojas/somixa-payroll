"use client";

import { Button, HR, Label, Spinner, TextInput } from "flowbite-react";

import { Roboto_Condensed } from "next/font/google";

import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import { Asistencia, PeriodoPago, RegistoPagos } from "@prisma/client";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { MdOutlineSearch as Lupa } from "react-icons/md";
import { CRUD_Type } from "@/controller/tipos";
import { loadPeriodoPagoActivo } from "@/controller/periodo_pago";

import '@/app/(home)/procesos/planilla/planilla.css'
import { loadAsistencia } from "@/controller/asistencia";
import ModalEmpleados from "@/components/ModalEmpleados";
import { registro_pagos_interfase, Vista_Empleados } from "@/modelos/modelos";
import { guardarRegistroPagos, loadRegistroPagos } from "@/controller/registro_pagos";
import { calcularDiferenciaEnHoras, convertDateFromString, convertDateToYYYYMMDD, formatDateDDMM } from "@/scripts/tools";
import { serverAction_getTipoPagoFromCalendar } from "@/controller/serverAction";
import useInactivityLogout from "@/app/lib/hooks";

//Cargo el tipo de letra del titulo 
const roboto = Roboto_Condensed({

  style: 'normal',
  subsets: ['latin'],
  weight: '500'
})


const _diasHabiles = {
  dia1: true,
  dia2: true,
  dia3: true,
  dia4: true,
  dia5: true,
  dia6: true,
  dia7: true

}

export default function Form_Persona() {

  useInactivityLogout()

  //Monto el navegador para ir a diferentes rutas
  const navegate = useRouter()

  //Defino el notificador 
  const notificador = new notify()

  //Defino campos para validacion y mensajes de error
  const jornadaInicial: registro_pagos_interfase = {

    idempleado: 0,
    idperiodopago: '',

    asistencia1: "TRA",
    asistencia2: "TRA",
    asistencia3: "DES",
    asistencia4: "TRA",
    asistencia5: "TRA",
    asistencia6: "TRA",
    asistencia7: "TRA",

    fecha1: convertDateToYYYYMMDD(new Date()),
    fecha2: convertDateToYYYYMMDD(new Date()),
    fecha3: convertDateToYYYYMMDD(new Date()),
    fecha4: convertDateToYYYYMMDD(new Date()),
    fecha5: convertDateToYYYYMMDD(new Date()),
    fecha6: convertDateToYYYYMMDD(new Date()),
    fecha7: convertDateToYYYYMMDD(new Date()),


    tipoPago1: '',
    tipoPago2: '',
    tipoPago3: '',
    tipoPago4: '',
    tipoPago5: '',
    tipoPago6: '',
    tipoPago7: '',

    horaInicio1: "07:00",
    horaInicio2: "07:00",
    horaInicio3: "00:00",
    horaInicio4: "07:00",
    horaInicio5: "07:00",
    horaInicio6: "07:00",
    horaInicio7: "07:00",

    horaFinal1: "17:00",
    horaFinal2: "14:00",
    horaFinal3: "00:00",
    horaFinal4: "17:00",
    horaFinal5: "17:00",
    horaFinal6: "17:00",
    horaFinal7: "17:00",

    almuerzo1: 1,
    almuerzo2: 1,
    almuerzo3: 1,
    almuerzo4: 1,
    almuerzo5: 1,
    almuerzo6: 1,
    almuerzo7: 1,

    horas_ordinarias1: 0,
    horas_ordinarias2: 0,
    horas_ordinarias3: 0,
    horas_ordinarias4: 0,
    horas_ordinarias5: 0,
    horas_ordinarias6: 0,
    horas_ordinarias7: 0,

    horas_extras1: 0,
    horas_extras2: 0,
    horas_extras3: 0,
    horas_extras4: 0,
    horas_extras5: 0,
    horas_extras6: 0,
    horas_extras7: 0,

  }


  const datosPersonalesBlank = {
    idpersona: '',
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
  const [errorStr, setError] = useState('')
  const [validacion_OK, setValidacion] = useState(false)

  const [diasHabiles, setDiasHabiles] = useState(_diasHabiles)


  const [openModal, setOpenModal] = useState(false);



  //Defino mi manejador de cambios 
  const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDataForm((prevState) => ({
      ...prevState,
      [name]: name.includes("almuerzo") ? Number.parseInt(value) : value
    }))

    const flagError11 = (name == 'horainicio1' && value && dataForm.horaFinal1) ? errorHoras(value, dataForm.horaFinal1) : false
    const flagError12 = (name == 'horainicio2' && value && dataForm.horaFinal2) ? errorHoras(value, dataForm.horaFinal2) : false
    const flagError13 = (name == 'horainicio3' && value && dataForm.horaFinal3) ? errorHoras(value, dataForm.horaFinal3) : false
    const flagError14 = (name == 'horainicio4' && value && dataForm.horaFinal4) ? errorHoras(value, dataForm.horaFinal4) : false
    const flagError15 = (name == 'horainicio5' && value && dataForm.horaFinal5) ? errorHoras(value, dataForm.horaFinal5) : false
    const flagError16 = (name == 'horainicio6' && value && dataForm.horaFinal6) ? errorHoras(value, dataForm.horaFinal6) : false
    const flagError17 = (name == 'horainicio7' && value && dataForm.horaFinal7) ? errorHoras(value, dataForm.horaFinal7) : false

    const flagError21 = (name == 'horaFinal1' && value && dataForm.horaInicio1) ? errorHoras(dataForm.horaInicio1, value) : false
    const flagError22 = (name == 'horaFinal2' && value && dataForm.horaInicio2) ? errorHoras(dataForm.horaInicio2, value) : false
    const flagError23 = (name == 'horaFinal3' && value && dataForm.horaInicio3) ? errorHoras(dataForm.horaInicio3, value) : false
    const flagError24 = (name == 'horaFinal4' && value && dataForm.horaInicio4) ? errorHoras(dataForm.horaInicio4, value) : false
    const flagError25 = (name == 'horaFinal5' && value && dataForm.horaInicio5) ? errorHoras(dataForm.horaInicio5, value) : false
    const flagError26 = (name == 'horaFinal6' && value && dataForm.horaInicio6) ? errorHoras(dataForm.horaInicio6, value) : false
    const flagError27 = (name == 'horaFinal7' && value && dataForm.horaInicio7) ? errorHoras(dataForm.horaInicio7, value) : false

    const erroresFlag = flagError11 ||
      flagError12 ||
      flagError13 ||
      flagError14 ||
      flagError15 ||
      flagError16 ||
      flagError17 ||
      flagError21 ||
      flagError22 ||
      flagError23 ||
      flagError24 ||
      flagError25 ||
      flagError26 ||
      flagError27

    if (name == 'horaInicio3' && value && dataForm.horaFinal3) {
      const horas = calcularDiferenciaEnHoras(value, dataForm.horaFinal3)
      console.log(horas)
      if (horas > 0) {
        setDataForm((prevState) => ({
          ...prevState,
          ["asistencia3"]: "TRA"
        }))

      }
    }

    if (name == 'horaFinal3' && value && dataForm.horaInicio3) {
      const horas = calcularDiferenciaEnHoras(dataForm.horaInicio3, value)
      console.log(horas)
      if (horas > 0) {
        setDataForm((prevState) => ({
          ...prevState,
          ["asistencia3"]: "TRA"
        }))

      }
    }

    if (erroresFlag) {
      setError('La hora inicial debe ser menor que la hora final')
      setValidacion(false)
    } else {
      setError('')
      setValidacion(true)
    }

  }





  //Cargo los catalogos necesarios 
  useEffect(() => {

    const loadData = async () => {

      setLoadingInfo(true)

      const asistencia: Asistencia[] = await loadAsistencia()
      const periodoPagoActivo: PeriodoPago = await loadPeriodoPagoActivo()


      const fechaEvento = periodoPagoActivo.fechainicio!;

      fijarJornadaInicial(fechaEvento, 0, periodoPagoActivo.idperiodopago)

      setAsistencia(asistencia)
      setPeriodoPagoActivo(periodoPagoActivo)
      setLoadingInfo(false)

    }

    loadData()


    return () => {

    }
  }, [])



  // Guardar los datos 
  const validarDatos = async () => {



    if (dataForm.idempleado == 0 || dataForm.idempleado!) {
      setValidacion(false)
      notificador.showToastError("No se puede generar planilla sin un empleado definido")
    }

    if (validacion_OK) {


      const hh_1 = calcularDiferenciaEnHoras(dataForm.horaInicio1, dataForm.horaFinal1) - dataForm.almuerzo1
      const hh_2 = calcularDiferenciaEnHoras(dataForm.horaInicio2, dataForm.horaFinal2) - dataForm.almuerzo2
      const hh_3 = calcularDiferenciaEnHoras(dataForm.horaInicio3, dataForm.horaFinal3) - dataForm.almuerzo3
      const hh_4 = calcularDiferenciaEnHoras(dataForm.horaInicio4, dataForm.horaFinal4) - dataForm.almuerzo4
      const hh_5 = calcularDiferenciaEnHoras(dataForm.horaInicio5, dataForm.horaFinal5) - dataForm.almuerzo5
      const hh_6 = calcularDiferenciaEnHoras(dataForm.horaInicio6, dataForm.horaFinal6) - dataForm.almuerzo6
      const hh_7 = calcularDiferenciaEnHoras(dataForm.horaInicio7, dataForm.horaFinal7) - dataForm.almuerzo7


      const tipopago1 = await serverAction_getTipoPagoFromCalendar(dataForm.fecha1)
      const tipopago2 = await serverAction_getTipoPagoFromCalendar(dataForm.fecha2)
      const tipopago3 = await serverAction_getTipoPagoFromCalendar(dataForm.fecha3)
      const tipopago4 = await serverAction_getTipoPagoFromCalendar(dataForm.fecha4)
      const tipopago5 = await serverAction_getTipoPagoFromCalendar(dataForm.fecha5)
      const tipopago6 = await serverAction_getTipoPagoFromCalendar(dataForm.fecha6)
      const tipopago7 = await serverAction_getTipoPagoFromCalendar(dataForm.fecha7)

      const newDataForm: registro_pagos_interfase = {
        ...dataForm,

        idempleado: datosPersonales.idempleado,
        idperiodopago: periodoPagoActivo!.idperiodopago,

        tipoPago1: tipopago1,
        tipoPago2: tipopago2,
        tipoPago3: tipopago3,
        tipoPago4: tipopago4,
        tipoPago5: tipopago5,
        tipoPago6: tipopago6,
        tipoPago7: tipopago7,

        horas_ordinarias1: hh_1 > 8 ? 8 : hh_1 > 0 ? hh_1 : 0,
        horas_ordinarias2: hh_2 > 8 ? 8 : hh_2 > 0 ? hh_2 : 0,
        horas_ordinarias3: hh_3 > 8 ? 8 : hh_3 > 0 ? hh_3 : 0,
        horas_ordinarias4: hh_4 > 8 ? 8 : hh_4 > 0 ? hh_4 : 0,
        horas_ordinarias5: hh_5 > 8 ? 8 : hh_5 > 0 ? hh_5 : 0,
        horas_ordinarias6: hh_6 > 8 ? 8 : hh_6 > 0 ? hh_6 : 0,
        horas_ordinarias7: hh_7 > 8 ? 8 : hh_7 > 0 ? hh_7 : 0,

        horas_extras1: hh_1 > 8 ? hh_1 - 8 : 0,
        horas_extras2: hh_2 > 8 ? hh_2 - 8 : 0,
        horas_extras3: hh_3 > 8 ? hh_3 - 8 : 0,
        horas_extras4: hh_4 > 8 ? hh_4 - 8 : 0,
        horas_extras5: hh_5 > 8 ? hh_5 - 8 : 0,
        horas_extras6: hh_6 > 8 ? hh_6 - 8 : 0,
        horas_extras7: hh_7 > 8 ? hh_7 - 8 : 0
      }
      console.log(newDataForm)
      guardarDatos(newDataForm)
    } else {
      notificador.showToastError("Existen dados pendientes o valores incorrectos")
    }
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
  const handleResolve = async (persona: Vista_Empleados) => {

    setDatosPersonales(persona)

    const datosRegistroPago: RegistoPagos[] = await loadRegistroPagos(persona.idempleado, periodoPagoActivo!.idperiodopago)

    const myDiasHabiles = {

      dia1: validarFechas(convertDateFromString(dataForm.fecha1), convertDateFromString(persona.fecha_ingreso)),
      dia2: validarFechas(convertDateFromString(dataForm.fecha2), convertDateFromString(persona.fecha_ingreso)),
      dia3: validarFechas(convertDateFromString(dataForm.fecha3), convertDateFromString(persona.fecha_ingreso)),
      dia4: validarFechas(convertDateFromString(dataForm.fecha4), convertDateFromString(persona.fecha_ingreso)),
      dia5: validarFechas(convertDateFromString(dataForm.fecha5), convertDateFromString(persona.fecha_ingreso)),
      dia6: validarFechas(convertDateFromString(dataForm.fecha6), convertDateFromString(persona.fecha_ingreso)),
      dia7: validarFechas(convertDateFromString(dataForm.fecha7), convertDateFromString(persona.fecha_ingreso)),

    };


    setDiasHabiles(myDiasHabiles)

    if (datosRegistroPago.length > 0) {


      setDataForm((prev) => ({
        ...prev,
        idempleado: datosRegistroPago[0].empleado_idempleado,
        idperiodopago: datosRegistroPago[0].periodopago_idperiodopago,

        asistencia1: datosRegistroPago[0].idsiglaasistencia,
        asistencia2: datosRegistroPago[1].idsiglaasistencia,
        asistencia3: datosRegistroPago[2].idsiglaasistencia,
        asistencia4: datosRegistroPago[3].idsiglaasistencia,
        asistencia5: datosRegistroPago[4].idsiglaasistencia,
        asistencia6: datosRegistroPago[5].idsiglaasistencia,
        asistencia7: datosRegistroPago[6].idsiglaasistencia,

        tipoPago1: datosRegistroPago[0].tipo_pago!,
        tipoPago2: datosRegistroPago[1].tipo_pago!,
        tipoPago3: datosRegistroPago[2].tipo_pago!,
        tipoPago4: datosRegistroPago[3].tipo_pago!,
        tipoPago5: datosRegistroPago[4].tipo_pago!,
        tipoPago6: datosRegistroPago[5].tipo_pago!,
        tipoPago7: datosRegistroPago[6].tipo_pago!,

        fecha1: datosRegistroPago[0].fecha,
        fecha2: datosRegistroPago[1].fecha,
        fecha3: datosRegistroPago[2].fecha,
        fecha4: datosRegistroPago[3].fecha,
        fecha5: datosRegistroPago[4].fecha,
        fecha6: datosRegistroPago[5].fecha,
        fecha7: datosRegistroPago[6].fecha,

        horaInicio1: datosRegistroPago[0].hora_inicio,
        horaInicio2: datosRegistroPago[1].hora_inicio,
        horaInicio3: datosRegistroPago[2].hora_inicio,
        horaInicio4: datosRegistroPago[3].hora_inicio,
        horaInicio5: datosRegistroPago[4].hora_inicio,
        horaInicio6: datosRegistroPago[5].hora_inicio,
        horaInicio7: datosRegistroPago[6].hora_inicio,

        horaFinal1: datosRegistroPago[0].hora_final,
        horaFinal2: datosRegistroPago[1].hora_final,
        horaFinal3: datosRegistroPago[2].hora_final,
        horaFinal4: datosRegistroPago[3].hora_final,
        horaFinal5: datosRegistroPago[4].hora_final,
        horaFinal6: datosRegistroPago[5].hora_final,
        horaFinal7: datosRegistroPago[6].hora_final,

        almuerzo1: datosRegistroPago[0].horas_almuerzo,
        almuerzo2: datosRegistroPago[1].horas_almuerzo,
        almuerzo3: datosRegistroPago[2].horas_almuerzo,
        almuerzo4: datosRegistroPago[3].horas_almuerzo,
        almuerzo5: datosRegistroPago[4].horas_almuerzo,
        almuerzo6: datosRegistroPago[5].horas_almuerzo,
        almuerzo7: datosRegistroPago[6].horas_almuerzo,

        horas_ordinarias1: datosRegistroPago[0].horas_ordinarias,
        horas_ordinarias2: datosRegistroPago[1].horas_ordinarias,
        horas_ordinarias3: datosRegistroPago[2].horas_ordinarias,
        horas_ordinarias4: datosRegistroPago[3].horas_ordinarias,
        horas_ordinarias5: datosRegistroPago[4].horas_ordinarias,
        horas_ordinarias6: datosRegistroPago[5].horas_ordinarias,
        horas_ordinarias7: datosRegistroPago[6].horas_ordinarias,

        horas_extras1: datosRegistroPago[0].horas_extras,
        horas_extras2: datosRegistroPago[1].horas_extras,
        horas_extras3: datosRegistroPago[2].horas_extras,
        horas_extras4: datosRegistroPago[3].horas_extras,
        horas_extras5: datosRegistroPago[4].horas_extras,
        horas_extras6: datosRegistroPago[5].horas_extras,
        horas_extras7: datosRegistroPago[6].horas_extras,

      }))





      setValidacion(true)
    } else {
      notificador.showToastError("No hay datos de este empleado para este periodo")

      const fechaInicio = periodoPagoActivo!.fechainicio!

      fijarJornadaInicial(fechaInicio, persona.idempleado, periodoPagoActivo!.idperiodopago)



      setDataForm((prev) => ({
        ...prev,

        horaInicio1: myDiasHabiles.dia1 ? "07:00" : "00:00",
        horaInicio2: myDiasHabiles.dia2 ? "07:00" : "00:00",
        horaInicio3: myDiasHabiles.dia3 ? "07:00" : "00:00",
        horaInicio4: myDiasHabiles.dia4 ? "07:00" : "00:00",
        horaInicio5: myDiasHabiles.dia5 ? "07:00" : "00:00",
        horaInicio6: myDiasHabiles.dia6 ? "07:00" : "00:00",
        horaInicio7: myDiasHabiles.dia7 ? "07:00" : "00:00",

        horaFinal1: myDiasHabiles.dia1 ? "17:00" : "00:00",
        horaFinal2: myDiasHabiles.dia2 ? "17:00" : "00:00",
        horaFinal3: myDiasHabiles.dia3 ? "17:00" : "00:00",
        horaFinal4: myDiasHabiles.dia4 ? "17:00" : "00:00",
        horaFinal5: myDiasHabiles.dia5 ? "17:00" : "00:00",
        horaFinal6: myDiasHabiles.dia6 ? "17:00" : "00:00",
        horaFinal7: myDiasHabiles.dia7 ? "14:00" : "00:00",

        almuerzo1: myDiasHabiles.dia1 ? 1 : 0,
        almuerzo2: myDiasHabiles.dia2 ? 1 : 0,
        almuerzo3: myDiasHabiles.dia3 ? 1 : 0,
        almuerzo4: myDiasHabiles.dia4 ? 1 : 0,
        almuerzo5: myDiasHabiles.dia5 ? 1 : 0,
        almuerzo6: myDiasHabiles.dia6 ? 1 : 0,
        almuerzo7: myDiasHabiles.dia7 ? 1 : 0,
      }))





      setValidacion(true)

    }



    setOpenModal(false)

  }

  const validarFechas = (fecha1: Date, fecha2: Date): boolean => {

    return (fecha1.getTime() >= fecha2.getTime()) ? true : false

  }




  const getFechaLabel = (fecha: string): string => {

    const diaSemana: string[] = [
      'Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'
    ]

    const dia = diaSemana[convertDateFromString(fecha).getDay()]

    return `${dia}:(${formatDateDDMM(fecha)})`
  }

  const errorHoras = (horaInicio: string, horaFinal: string): boolean => {

    const hhInicio = new Date(`1970-01-01T${horaInicio}:00`);
    const hhFinal = new Date(`1970-01-01T${horaFinal}:00`);

    return hhFinal < hhInicio
  }


  const fijarJornadaInicial = (fecha: string, idempleado: number, idperiodopago: string) => {

    // Obtener el día, mes y año
    const dd = convertDateFromString(fecha).getUTCDate();
    const mm = convertDateFromString(fecha).getMonth(); // Los meses comienzan en 0
    const yy = convertDateFromString(fecha).getFullYear();

    const dia1 = new Date(yy, mm, dd)
    const dia2 = new Date(yy, mm, dd + 1)
    const dia3 = new Date(yy, mm, dd + 2)
    const dia4 = new Date(yy, mm, dd + 3)
    const dia5 = new Date(yy, mm, dd + 4)
    const dia6 = new Date(yy, mm, dd + 5)
    const dia7 = new Date(yy, mm, dd + 6)


    setDataForm({
      ...dataForm,

      idempleado: idempleado,
      idperiodopago: idperiodopago,

      fecha1: convertDateToYYYYMMDD(dia1),
      fecha2: convertDateToYYYYMMDD(dia2),
      fecha3: convertDateToYYYYMMDD(dia3),
      fecha4: convertDateToYYYYMMDD(dia4),
      fecha5: convertDateToYYYYMMDD(dia5),
      fecha6: convertDateToYYYYMMDD(dia6),
      fecha7: convertDateToYYYYMMDD(dia7),

      horaInicio1: "07:00",
      horaInicio2: "07:00",
      horaInicio3: "00:00",
      horaInicio4: "07:00",
      horaInicio5: "07:00",
      horaInicio6: "07:00",
      horaInicio7: "07:00",

      horaFinal1: "17:00",
      horaFinal2: "17:00",
      horaFinal3: "00:00",
      horaFinal4: "17:00",
      horaFinal5: "17:00",
      horaFinal6: "17:00",
      horaFinal7: "14:00",

      almuerzo1: 1,
      almuerzo2: 1,
      almuerzo3: 1,
      almuerzo4: 1,
      almuerzo5: 1,
      almuerzo6: 1,
      almuerzo7: 1,
    })

    //setDataForm(newJornadaInicial)

  }

  //Diseño de pagina completo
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
                <Button onClick={() => setOpenModal(true)}><Lupa size={20} /></Button>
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

        <div className="flex justify-center p-1 font-thin text-red-800 text-sm">
          {errorStr && <p>{errorStr} </p>}
        </div>
        <div className="flex flex-col gap-0">

          {/* 1-VIERNES */}
          <div className="grid grid-cols-[20%_15%_25%_25%_15%]  gap-0">
            <div className=" flex flex-col  justify-center  border-black  border-l border-t  rounded-ss-xl">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha1)} </p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black   border-t  p-1">
              <Label htmlFor="hora_inicio" className="text-center block mb-0 text-sm font-medium text-gray-900">Asistencia</Label>
              <div className="custom-select" >
                <select
                  name="asistencia1"
                  onChange={handleChanges}
                  value={dataForm.asistencia1}
                  disabled={diasHabiles.dia1 ? false : true}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   border-t  p-1">
              <Label htmlFor="horaInicio1" className="text-center block mb-0 text-sm font-medium text-gray-900">Entrada (HH:MM)</Label>
              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaInicio1}
                name="horaInicio1"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia1 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   border-t  p-1">
              <Label htmlFor="horaFinal1" className="text-center block mb-0 text-sm font-medium text-gray-900">Salida (HH:MM)</Label>
              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaFinal1}
                name="horaFinal1"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia1 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black   border-t  border-r p-1   rounded-se-xl">
              <Label htmlFor="almuerzo1" className="text-center block mb-0 text-sm font-medium text-gray-900">H Almuerzo</Label>
              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.almuerzo1}
                name="almuerzo1"
                type="number"
                placeholder="1"
                disabled={diasHabiles.dia1 ? false : true}

              />
            </div>


            {/* 2-SABADO */}

            <div className="flex flex-col  justify-center  border-black  border-l  ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha2)}</p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black    p-1">

              <div className="custom-select" >
                <select
                  name="asistencia2"
                  onChange={handleChanges}
                  value={dataForm.asistencia2}
                  disabled={diasHabiles.dia2 ? false : true}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaInicio2}
                name="horaInicio2"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia2 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaFinal2}
                name="horaFinal2"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia2 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black   border-r p-1   ">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.almuerzo2}
                name="almuerzo2"
                type="number"
                placeholder="1"
                disabled={diasHabiles.dia2 ? false : true}
              />
            </div>


            {/* 3-DOMINGO */}

            <div className="flex flex-col  justify-center bg-red-600 text-white font-bold  border-black  border-l  ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha3)}</p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-500 border-black    p-1">

              <div className="custom-select" >
                <select
                  name="asistencia3"
                  onChange={handleChanges}
                  value={dataForm.asistencia3}
                  disabled={diasHabiles.dia3 ? false : true}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-500 border-black   p-1">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaInicio3}
                name="horaInicio3"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia3 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-500 border-black   p-1">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaFinal3}
                name="horaFinal3"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia3 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-500 border-black   border-r p-1   ">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.almuerzo3}
                name="almuerzo3"
                type="number"
                placeholder="1"
                disabled={diasHabiles.dia3 ? false : true}
              />
            </div>


            {/* 4-LUNES */}

            <div className="flex flex-col  justify-center  border-black  border-l  ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha4)}</p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black    p-1">

              <div className="custom-select" >
                <select
                  name="asistencia4"
                  onChange={handleChanges}
                  value={dataForm.asistencia4}
                  disabled={diasHabiles.dia4 ? false : true}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaInicio4}
                name="horaInicio4"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia4 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaFinal4}
                name="horaFinal4"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia4 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black   border-r p-1   ">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.almuerzo4}
                name="almuerzo4"
                type="number"
                placeholder="1"
                disabled={diasHabiles.dia4 ? false : true}

              />
            </div>


            {/* 5-MARTES */}

            <div className="flex flex-col  justify-center  border-black  border-l  ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha5)}</p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black    p-1">

              <div className="custom-select" >
                <select
                  name="asistencia5"
                  onChange={handleChanges}
                  value={dataForm.asistencia5}
                  disabled={diasHabiles.dia5 ? false : true}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaInicio5}
                name="horaInicio5"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia5 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaFinal5}
                name="horaFinal5"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia5 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black   border-r p-1   ">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.almuerzo5}
                name="almuerzo5"
                type="number"
                placeholder="1"
                disabled={diasHabiles.dia5 ? false : true}

              />
            </div>


            {/* 6-MIERCOLES */}

            <div className="flex flex-col  justify-center  border-black  border-l  ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha6)}</p>
            </div>
            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black    p-1">

              <div className="custom-select" >
                <select
                  name="asistencia6"
                  onChange={handleChanges}
                  value={dataForm.asistencia6}
                  disabled={diasHabiles.dia6 ? false : true}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaInicio6}
                name="horaInicio6"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia6 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   p-1">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaFinal6}
                name="horaFinal6"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia6 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black   border-r p-1   ">

              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.almuerzo6}
                name="almuerzo6"
                type="number"
                placeholder="1"
                disabled={diasHabiles.dia6 ? false : true}

              />
            </div>


            {/* 7-JUEVES */}

            <div className="flex flex-col  justify-center  border-black  border-l border-b  rounded-es-xl ">
              <p className=" mx-auto mt-auto pb-2 text-xs    md:text-sm">{getFechaLabel(dataForm.fecha7)}</p>
            </div>            <div className="flex flex-col align-middle justify-center bg-blue-400 border-black    border-b p-1">
              <div className="custom-select" >
                <select
                  name="asistencia7"
                  onChange={handleChanges}
                  value={dataForm.asistencia7}
                  disabled={diasHabiles.dia7 ? false : true}
                >
                  {asistencia && asistencia.map((value) => (
                    <option key={value.id} value={value.sigla?.toUpperCase()}> {value.sigla?.toUpperCase()} </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black   border-b p-1">
              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaInicio7}
                name="horaInicio7"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia7 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-green-300 border-black    border-b p-1">
              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.horaFinal7}
                name="horaFinal7"
                type="time"
                placeholder="HH:MM"
                disabled={diasHabiles.dia7 ? false : true}
              />
            </div>
            <div className="flex flex-col align-middle justify-center bg-yellow-400 border-black    border-b border-r p-1   rounded-ee-xl">
              <input
                className="custom-input"
                onChange={handleChanges}
                value={dataForm.almuerzo7}
                name="almuerzo7"
                type="number"
                placeholder="1"
                disabled={diasHabiles.dia7 ? false : true}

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



      {openModal && <ModalEmpleados
        onClose={handleClose}
        resolveSelection={handleResolve}
        show={openModal}
      />}

    </div>
  );
}

