"use client";

import { Button, HR, Label, Spinner } from "flowbite-react";

import { Roboto_Condensed } from "next/font/google";

import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import { Asistencia, PeriodoPago } from "@prisma/client";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { CRUD_Type } from "@/controller/tipos";

import '@/app/(home)/procesos/planilla/planilla.css'
import { loadAsistencia } from "@/controller/asistencia";
import { registro_pagos_interfase } from "@/modelos/modelos";
import { guardarRegistroPagos } from "@/controller/registro_pagos";
import { calcularDiferenciaEnHoras, convertDateFromString, convertDateToYYYYMMDD, formatDateDDMM } from "@/scripts/tools";
import { serverAction_getMaestroEmpleadosAll, serverAction_getPeriodosPago, serverAction_getTipoPagoFromCalendar } from "@/controller/serverAction";
import useInactivityLogout from "@/app/lib/hooks";

//Cargo el tipo de letra del titulo 
const roboto = Roboto_Condensed({

  style: 'normal',
  subsets: ['latin'],
  weight: '500'
})


interface EmpleadoActivoMasivo {
  idpersona: string;
  idempleado: number;
  codigo_empleado: string;
  nombre_completo: string;
  fecha_ingreso: string;
  fecha_salida?: string | null;
  puesto?: string | null;
}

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


  //Defino mi variable de estado 
  const [dataForm, setDataForm] = useState(jornadaInicial)

  const [loadingInfo, setLoadingInfo] = useState(false)
  const [asistencia, setAsistencia] = useState<Asistencia[]>([])
  const [periodosPago, setPeriodosPago] = useState<PeriodoPago[]>([])
  const [periodoPagoActivo, setPeriodoPagoActivo] = useState<PeriodoPago>()
  const [empleadosActivos, setEmpleadosActivos] = useState<EmpleadoActivoMasivo[]>([])
  const [empleadosSeleccionados, setEmpleadosSeleccionados] = useState<number[]>([])
  const [guardando, setGuardando] = useState(false)
  const [errorStr, setError] = useState('')
  const [validacion_OK, setValidacion] = useState(false)

  const [diasHabiles, setDiasHabiles] = useState(_diasHabiles)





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

      const [asistencia, periodos, empleados] = await Promise.all([
        loadAsistencia() as Promise<Asistencia[]>,
        serverAction_getPeriodosPago() as Promise<PeriodoPago[]>,
        serverAction_getMaestroEmpleadosAll(1) as Promise<EmpleadoActivoMasivo[]>,
      ])

      const periodoInicial = periodos.find((periodo) => periodo.abierto) ?? periodos[0]

      setAsistencia(asistencia)
      setPeriodosPago(periodos)
      setEmpleadosActivos(empleados)

      if (periodoInicial) {
        fijarJornadaInicial(periodoInicial.fechainicio, 0, periodoInicial.idperiodopago)
        setPeriodoPagoActivo(periodoInicial)
        setValidacion(true)
      } else {
        notificador.showToastError("No existen períodos de pago disponibles")
      }

      setLoadingInfo(false)

    }

    loadData()


    return () => {

    }
  }, [])



  const handlePeriodoPagoChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const periodoSeleccionado = periodosPago.find(
      (periodo) => periodo.idperiodopago === e.target.value,
    )

    if (!periodoSeleccionado) return

    setPeriodoPagoActivo(periodoSeleccionado)
    fijarJornadaInicial(
      periodoSeleccionado.fechainicio,
      0,
      periodoSeleccionado.idperiodopago,
    )
  }

  const toggleEmpleado = (idempleado: number) => {
    setEmpleadosSeleccionados((actuales) =>
      actuales.includes(idempleado)
        ? actuales.filter((id) => id !== idempleado)
        : [...actuales, idempleado],
    )
  }

  const toggleTodosLosEmpleados = () => {
    setEmpleadosSeleccionados((actuales) =>
      actuales.length === empleadosActivos.length
        ? []
        : empleadosActivos.map((empleado) => empleado.idempleado),
    )
  }

  // Guardar los datos 
  const validarDatos = async () => {
    if (!periodoPagoActivo) {
      notificador.showToastError("Debe seleccionar un período de pago")
      return
    }

    if (empleadosSeleccionados.length === 0) {
      notificador.showToastError("Debe seleccionar al menos un empleado")
      return
    }

    if (!validacion_OK) {
      notificador.showToastError("Existen datos pendientes o valores incorrectos")
      return
    }

    setGuardando(true)

    try {
      const horasCalculadas = [1, 2, 3, 4, 5, 6, 7].map((dia) => {
        const inicio = dataForm[`horaInicio${dia}` as keyof registro_pagos_interfase] as string
        const final = dataForm[`horaFinal${dia}` as keyof registro_pagos_interfase] as string
        const almuerzo = dataForm[`almuerzo${dia}` as keyof registro_pagos_interfase] as number
        return calcularDiferenciaEnHoras(inicio, final) - almuerzo
      })

      const tiposPago = await Promise.all(
        [dataForm.fecha1, dataForm.fecha2, dataForm.fecha3, dataForm.fecha4, dataForm.fecha5, dataForm.fecha6, dataForm.fecha7]
          .map((fecha) => serverAction_getTipoPagoFromCalendar(fecha)),
      )

      const registros = empleadosSeleccionados.map((idempleado) => ({
        ...dataForm,
        idempleado,
        idperiodopago: periodoPagoActivo.idperiodopago,

        tipoPago1: tiposPago[0],
        tipoPago2: tiposPago[1],
        tipoPago3: tiposPago[2],
        tipoPago4: tiposPago[3],
        tipoPago5: tiposPago[4],
        tipoPago6: tiposPago[5],
        tipoPago7: tiposPago[6],

        horas_ordinarias1: horasCalculadas[0] > 8 ? 8 : Math.max(horasCalculadas[0], 0),
        horas_ordinarias2: horasCalculadas[1] > 8 ? 8 : Math.max(horasCalculadas[1], 0),
        horas_ordinarias3: horasCalculadas[2] > 8 ? 8 : Math.max(horasCalculadas[2], 0),
        horas_ordinarias4: horasCalculadas[3] > 8 ? 8 : Math.max(horasCalculadas[3], 0),
        horas_ordinarias5: horasCalculadas[4] > 8 ? 8 : Math.max(horasCalculadas[4], 0),
        horas_ordinarias6: horasCalculadas[5] > 8 ? 8 : Math.max(horasCalculadas[5], 0),
        horas_ordinarias7: horasCalculadas[6] > 8 ? 8 : Math.max(horasCalculadas[6], 0),

        horas_extras1: horasCalculadas[0] > 8 ? horasCalculadas[0] - 8 : 0,
        horas_extras2: horasCalculadas[1] > 8 ? horasCalculadas[1] - 8 : 0,
        horas_extras3: horasCalculadas[2] > 8 ? horasCalculadas[2] - 8 : 0,
        horas_extras4: horasCalculadas[3] > 8 ? horasCalculadas[3] - 8 : 0,
        horas_extras5: horasCalculadas[4] > 8 ? horasCalculadas[4] - 8 : 0,
        horas_extras6: horasCalculadas[5] > 8 ? horasCalculadas[5] - 8 : 0,
        horas_extras7: horasCalculadas[6] > 8 ? horasCalculadas[6] - 8 : 0,
      }))

      const resultados = await Promise.all(
        registros.map((registro) => guardarRegistroPagos(registro)),
      )

      const guardados = resultados.filter((resultado) => resultado === CRUD_Type.OK).length
      const duplicados = resultados.filter((resultado) => resultado === CRUD_Type.DUPLICATE).length
      const errores = resultados.length - guardados - duplicados

      if (guardados > 0) {
        notificador.showToastSucces(`Horario registrado en ${guardados} empleado(s)`)
      }
      if (duplicados > 0) {
        notificador.showToastError(`${duplicados} empleado(s) ya tenían registros para este período`)
      }
      if (errores > 0) {
        notificador.showToastError(`No fue posible registrar ${errores} empleado(s)`)
      }
    } catch (error) {
      console.error("Error al registrar la planilla masiva:", error)
      notificador.showToastError("No fue posible registrar la planilla masiva")
    } finally {
      setGuardando(false)
    }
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


    setDataForm((prev) => ({
      ...prev,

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
    }))

    //setDataForm(newJornadaInicial)

  }

  //Diseño de pagina completo
  return (
    <div className="flex flex-col max-w-2xl m-auto bg-white bg-opacity-60 sm:w-full rounded-md border-solid border-2 border-green-700 ">
      <ToastContainer />

      <div className="m-2 block ">
        <p className={`${roboto.className} p-1  text-xl text-center  text-blue-700 `}>REGISTRO DE PLANILLAS MASIVO</p>
        {loadingInfo && <div className="flex justify-center">
          <Spinner aria-label="Cargando catalogos" size="xl" />
        </div>
        }
      </div>
      <HR className="m-1 bg-black" />

      <fieldset className="p-4">
        <div className="flex justify-center">
          <div className="w-full rounded-lg border bg-yellow-100 p-2">
            <div className="mb-1 flex justify-center">
              <Label htmlFor="periodo_pago" className="font-bold" value="PERIODO PAGO" />
            </div>
            <select
              id="periodo_pago"
              name="periodo_pago"
              value={periodoPagoActivo?.idperiodopago ?? ""}
              onChange={handlePeriodoPagoChange}
              disabled={loadingInfo || periodosPago.length === 0}
              className="w-full rounded-lg border border-yellow-500 bg-white px-3 py-2 text-center text-lg font-semibold text-red-600 focus:border-blue-500 focus:ring-blue-500"
            >
              {periodosPago.length === 0 && (
                <option value="">Sin períodos disponibles</option>
              )}
              {periodosPago.map((periodo) => (
                <option key={periodo.idperiodopago} value={periodo.idperiodopago}>
                  {periodo.idperiodopago}{periodo.abierto ? " - Activo" : ""}
                </option>
              ))}
            </select>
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

        <div className="overflow-hidden rounded-lg border border-gray-300">
          <div className="flex items-center justify-between bg-gray-100 px-4 py-3">
            <div>
              <p className="font-semibold text-gray-800">Empleados activos</p>
              <p className="text-sm text-gray-600">
                Seleccionados: {empleadosSeleccionados.length} de {empleadosActivos.length}
              </p>
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={empleadosActivos.length > 0 && empleadosSeleccionados.length === empleadosActivos.length}
                onChange={toggleTodosLosEmpleados}
                disabled={empleadosActivos.length === 0}
                className="h-4 w-4 rounded border-gray-300"
              />
              Seleccionar todos
            </label>
          </div>

          <div className="max-h-72 overflow-auto">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-gray-200 text-xs uppercase text-gray-700">
                <tr>
                  <th className="w-16 px-4 py-3 text-center">Elegir</th>
                  <th className="px-4 py-3">Código</th>
                  <th className="px-4 py-3">Nombre</th>
                  <th className="px-4 py-3">Puesto</th>
                </tr>
              </thead>
              <tbody>
                {empleadosActivos.map((empleado) => {
                  const seleccionado = empleadosSeleccionados.includes(empleado.idempleado)

                  return (
                    <tr
                      key={empleado.idempleado}
                      onClick={() => toggleEmpleado(empleado.idempleado)}
                      className={`cursor-pointer border-t hover:bg-blue-50 ${seleccionado ? "bg-blue-100" : "bg-white"}`}
                    >
                      <td className="px-4 py-3 text-center">
                        <input
                          type="checkbox"
                          checked={seleccionado}
                          onChange={() => toggleEmpleado(empleado.idempleado)}
                          onClick={(event) => event.stopPropagation()}
                          className="h-4 w-4 rounded border-gray-300"
                        />
                      </td>
                      <td className="px-4 py-3">{empleado.codigo_empleado}</td>
                      <td className="px-4 py-3 font-medium">{empleado.nombre_completo}</td>
                      <td className="px-4 py-3">{empleado.puesto ?? ""}</td>
                    </tr>
                  )
                })}

                {empleadosActivos.length === 0 && !loadingInfo && (
                  <tr>
                    <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                      No hay empleados activos disponibles.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <HR className="my-3 bg-black" />

        <div className="flex flex-row p-4 gap-3 justify-center">
          <Button onClick={validarDatos} disabled={guardando || empleadosSeleccionados.length === 0}>
            {guardando ? "Registrando..." : "Registrar"}
          </Button>
          <Button onClick={() => navegate.push("/")}> Cancelar </Button>
        </div>

      </fieldset>



    </div>
  );
}

