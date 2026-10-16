"use client";

import { Button, HR, Label, Progress, Spinner, Table } from "flowbite-react";

import { Roboto_Condensed } from "next/font/google";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DeduccionesGenerales, LibroDeducciones, LibroSalarios, PeriodoPago } from "@prisma/client";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import '@/app/(home)/procesos/planilla/planilla.css'
import notify from "@/scripts/notify";
import { IconEdit } from "@/components/icons/Icons";
import { loadVistaDeduccionesPeriodo } from "@/controller/deducciones_particulares";
import { loadDeduccionesGenerales } from "@/controller/deducciones_generales";
import { loadEmpleadoActivos } from "@/controller/empleado";
import { Empleado_interface, LibroSalarios_interface, PeriodosPlanillasType, RegistoPagosGeneralType } from "@/modelos/modelos";
import { ModalYesNo } from "@/components/ModalYesNo";
import { borrarLibroSalarios_x_PeriodoPlanilla, guardarLibroSalarios, loadLibroSalarios_planilla } from "@/controller/libro_salarios";
import { borrarLibroDeducciones_x_PeriodoPlanilla, guardarLibroDeducciones } from "@/controller/libro_deducciones";
import { ModalBoletaPago } from "@/components/ModallBoletaPago";
import { MdOutlineSearch } from "react-icons/md";
import ModalBrowser from "@/components/ModalBrowser";
import { loadVistaPeriodosQuincenales } from "@/controller/vista_periodos_quincenales";
import { loadRegistroPagosGeneral } from "@/controller/registro_pagos";
import { getFormateDate } from "@/scripts/tools";
import useInactivityLogout from "@/app/lib/hooks";
import { obtenerConfiguracionVigenteAction } from "@/app/lib/actions/configuracionSistema";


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
  dias_TRA: number,
  dias_AUS: number,
  dias_DES: number,
  dias_FER: number,
  dias_VAC: number,


}

type vista_deducciones_periodo_type = {
  empleado_idempleado: number
  monto_deduccion: number
}


type regitro_semanal_type = {
  periodopago_idperiodopago: string,
  empleado_idempleado: number;
  horas_ord: number;
  horas_ext: number;
  horas_dobles: number;
  horas_triples: number;
  horas_feriado: number;
}
export default function Form_Persona() {
  useInactivityLogout()


  //Monto el navegador para ir a diferentes rutas
  const navegate = useRouter()

  //Defino el notificador 
  const notificador = new notify()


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
    dias_TRA: 0,
    dias_AUS: 0,
    dias_DES: 0,
    dias_FER: 0,
    dias_VAC: 0,
  }]



  const [dataTable, setDataTable] = useState<DataTable_type[]>(blankDataTable)


  //Defino mi variable de estado 

  const [loadingInfo, setLoadingInfo] = useState(false)
  const [periodoPagoActivo, setPeriodoPagoActivo] = useState<PeriodoPago>()
  const [periodoPagoQuincenal, setPeriodoPagoQuincenal] = useState<string>('')
  const [progresoPlanilla, setProgresoPlanilla] = useState(0)
  const [fechaInicioPeriodo, setFechaInicioPeriodo] = useState<string>('')
  const [fechaFinalPeriodo, setFechaFinalPeriodo] = useState<string>('')

  const [totalEmpleado, setTotalEmpleado] = useState(0)
  const [totalHorasOrd, setTotalHorasOrd] = useState(0)
  const [totalHorasExt, setTotalHorasExt] = useState(0)
  const [totalHorasDobles, setTotalHorasDobles] = useState(0)
  const [totalHorasTriples, setTotalHorasTriples] = useState(0)
  const [totalHorasFeriados, setTotalHorasFeriados] = useState(0)
  const [totalBruto, setTotalBruto] = useState(0)
  const [totalDeducciones, setTotalDeducciones] = useState(0)
  const [totalPlanilla, setTotalPlanilla] = useState(0)
  const [openModal, setOpenModal] = useState(false);
  const [openModalBoleta, setOpenModalBoleta] = useState(false);
  const [mensajeModal, setMensajeModal] = useState("");
  const [mensajeAction, setMensajeAction] = useState("")
  const [openModalBrowser, setOpenModalBrowser] = useState(false);
  const [dataBrowser, setDataBrowser] = useState<PeriodosPlanillasType[]>([])
  const [totalDias_TRA, setTotalDias_TRA] = useState(0)
  const [totalDias_AUS, setTotalDias_AUS] = useState(0)
  const [totalDias_DES, setTotalDias_DES] = useState(0)
  const [totalDias_FER, setTotalDias_FER] = useState(0)
  const [totalDias_VAC, setTotalDias_VAC] = useState(0)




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

      const newDataBrowser: PeriodosPlanillasType[] = await loadVistaPeriodosQuincenales()

      setDataBrowser(newDataBrowser)
      setPeriodoPagoActivo(periodoPagoActivo)
      setLoadingInfo(false)

    }

    loadData()


    return () => {

    }
  }, [])



  const cargarPlanilla = async (periodomensual: string) => {

    let totalHorasOrd = 0
    let totalHorasExt = 0
    let totalHorasDobles = 0
    let totalHorasTriples = 0
    let totalHorasFeriados = 0
    let totalBruto = 0
    let totalDeducciones = 0
    let totalPlanilla = 0
    let totalDias_TRA = 0
    let totalDias_AUS = 0
    let totalDias_DES = 0
    let totalDias_FER = 0
    let totalDias_VAC = 0

    const libroSalarios_tabla: LibroSalarios_interface[] = await loadLibroSalarios_planilla(periodomensual)


    if (libroSalarios_tabla.length > 0) {

      setTotalEmpleado(libroSalarios_tabla.length)

      const newDataTable: DataTable_type[] = []

      libroSalarios_tabla.forEach((registroSalario) => {

        newDataTable.push({
          empleado_idempleado: registroSalario.empleado_idempleado,
          codigo_empleado: registroSalario.empleado.codigo_empleado,
          periodopago_idperiodopago: registroSalario.periodopago_idperiodopago,
          salario_hora: registroSalario.empleado.salario,
          salario_mensual: registroSalario.empleado.salario,
          nombre_completo: registroSalario.empleado.persona.nombre_completo!,
          horas_dobles: registroSalario.horas_dobles,
          horas_extras: registroSalario.horas_extras,
          horas_feriadosnobl: registroSalario.horas_feriadosnobl,
          horas_feriadosobl: registroSalario.horas_feriadosobl,
          horas_ordinarias: registroSalario.horas_ordinarias,
          horas_triples: registroSalario.horas_triples,
          monto_deducciones_ley: registroSalario.monto_deducciones_ley,
          monto_deducciones_prestamos: registroSalario.monto_deducciones_prestamos,
          monto_dobles: registroSalario.monto_dobles,
          monto_extras: registroSalario.monto_extras,
          monto_feriadosobl: registroSalario.monto_feriadosobl,
          monto_ordinario: registroSalario.monto_ordinario,
          monto_salario_bruto: registroSalario.monto_salario_bruto,
          monto_salario_neto: registroSalario.monto_salario_neto,
          monto_triple: registroSalario.monto_triple,
          dias_TRA: registroSalario.dias_TRA!,
          dias_AUS: registroSalario.dias_AUS!,
          dias_DES: registroSalario.dias_DES!,
          dias_FER: registroSalario.dias_FER!,
          dias_VAC: registroSalario.dias_VAC!,
        })
        setDataTable(newDataTable)

        totalHorasOrd += registroSalario.horas_ordinarias
        totalHorasExt += registroSalario.horas_extras
        totalHorasDobles += registroSalario.horas_dobles
        totalHorasTriples += registroSalario.horas_triples
        totalHorasFeriados += registroSalario.horas_feriadosobl
        totalBruto += registroSalario.monto_salario_bruto
        totalDeducciones += (registroSalario.monto_deducciones_ley + registroSalario.monto_deducciones_prestamos)
        totalPlanilla += registroSalario.monto_salario_neto
        totalDias_TRA += registroSalario.dias_TRA!
        totalDias_AUS += registroSalario.dias_AUS!
        totalDias_DES += registroSalario.dias_DES!
        totalDias_FER += registroSalario.dias_FER!
        totalDias_VAC += registroSalario.dias_VAC!

        setTotalHorasOrd(totalHorasOrd)
        setTotalHorasExt(totalHorasExt)
        setTotalHorasDobles(totalHorasDobles)
        setTotalHorasTriples(totalHorasTriples)
        setTotalHorasFeriados(totalHorasFeriados)
        setTotalBruto(totalBruto)
        setTotalDeducciones(totalDeducciones)
        setTotalPlanilla(totalPlanilla)
        setTotalDias_TRA(totalDias_TRA)
        setTotalDias_AUS(totalDias_AUS)
        setTotalDias_DES(totalDias_DES)
        setTotalDias_FER(totalDias_FER)
        setTotalDias_VAC(totalDias_VAC)

      })
    }
  }


  const procesarPlanilla = async () => {
    // Cargar informacion necesaria 
    setLoadingInfo(true)

    const resultadoConfiguracion = await obtenerConfiguracionVigenteAction()
    if (!resultadoConfiguracion.ok) {
      notificador.showToastError(resultadoConfiguracion.error)
      setLoadingInfo(false)
      return
    }
    const configuracion = resultadoConfiguracion.data



    setDataTable([])

    const empleados: Empleado_interface[] = await loadEmpleadoActivos()


    const registroPagosDiarios: RegistoPagosGeneralType[] = await loadRegistroPagosGeneral(periodoPagoQuincenal)
    const deduccionesGenerales: DeduccionesGenerales[] = await loadDeduccionesGenerales()
    const deduccionesParticulares: vista_deducciones_periodo_type[] = await loadVistaDeduccionesPeriodo(periodoPagoQuincenal)



    // ELIMINO LA PLANILLA EXISTENTE 
    setMensajeAction("Eliminando planilla existente...")
    await borrarLibroDeducciones_x_PeriodoPlanilla(periodoPagoQuincenal)
    await borrarLibroSalarios_x_PeriodoPlanilla(periodoPagoQuincenal)
    setMensajeAction("")


    let progreso = 0
    let avance = 0

    let tipo_jornada = 0

    let empleado_idempleado: number = 0;
    let codigo_empleado: string = '';
    let periodopago_idperiodopago: string;
    let periodo_semanal_flag: string; //bandera que indica cuando cambia la semana de pago

    let salario_mensual: number = 0
    let salario_diario: number = 0
    let salario_hora: number = 0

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
    let dias_AUS: number = 0;
    let dias_DES: number = 0;
    let dias_FER: number = 0;
    //let dias_TRA: number = 0;
    let dias_VAC: number = 0;

    //VARIABLES DE ESTADO DE LOS ENCABEZADOS 
    let totalHorasOrd = 0
    let totalHorasExt = 0
    let totalHorasDobles = 0
    let totalHorasTriples = 0
    let totalHorasFeriados = 0
    let totalBruto = 0
    let totalDeducciones = 0
    let totalPlanilla = 0
    let totalDias_TRA = 0
    let totalDias_AUS = 0
    let totalDias_DES = 0
    let totalDias_FER = 0
    let totalDias_VAC = 0


    // forma_pago:1 = semana  2: mensual 
    const empleados_pago_mensual = empleados!.filter((value) => (value.forma_de_pago == 2))
    const total = empleados_pago_mensual!.length

    setTotalEmpleado(total)

    //Recorro los empleados semanales  
    for (const empleado of empleados_pago_mensual) {
      //registro de avance
      progreso = progreso + 1
      avance = Math.round((progreso / total) * 100)
      setProgresoPlanilla(avance)

      //procesar pago cada empleado 
      empleado_idempleado = empleado.idempleado
      periodopago_idperiodopago = periodoPagoQuincenal
      nombre_completo = empleado.persona.nombre_completo!
      console.log('------------------------------------------------------')
      console.log(empleado.persona.nombre_completo!)
      codigo_empleado = empleado.codigo_empleado

      // tipo_jornada: 1 = Ordinaria 2 = Acumulativa 3 = Parcial Ord.
      tipo_jornada = empleado.tipo_jornada
      salario_mensual = empleado.salario
      salario_diario = salario_mensual / 30
      salario_hora = salario_diario / 8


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
      dias_AUS = 0;
      dias_DES = 0;
      dias_FER = 0;
      //dias_TRA = 0;
      dias_VAC = 0;


      //Control de cambio de periodo semana


      //obtengo los registros de pago del empleado 
      const registro_pago_x_empleado = registroPagosDiarios.filter((value) => (value.empleado_idempleado == empleado_idempleado))

      // defino variables para conteo de horas extras x semana de pago 
      periodo_semanal_flag = ''
      let dias_periodo: number = 0
      let horas_extras_periodo: number = 0
      let horas_ordinarias_periodo: number = 0


      for (const registro_pago of registro_pago_x_empleado) {


        //guardo el primer periodo 
        if (!periodo_semanal_flag) { periodo_semanal_flag = registro_pago.periodopago_idperiodopago }

        if (periodo_semanal_flag != registro_pago.periodopago_idperiodopago) {


          // Ajusto Horas segun jornada 1:Ordinaria 2:Acumulativa 3:Parcial-Ord
          if (dias_periodo == 7) {  //trabajo semana completa 
            if (tipo_jornada == 2) {  //jornada acumulativa
              if ((horas_ordinarias + horas_extras) > 48) {
                horas_extras_periodo += (horas_ordinarias + horas_extras - 48)
                horas_ordinarias_periodo += 48
              } else {
                horas_ordinarias_periodo += (horas_ordinarias + horas_extras)
                horas_extras_periodo = 0
              }
            } else { //jornada normal 
              horas_ordinarias_periodo += horas_ordinarias
              horas_extras_periodo += horas_extras
            }
          } else { //semana parcial 

            const response = await fetch(`/api/registro_pagos_semana/${periodo_semanal_flag}/${empleado_idempleado}`)
            if (response.ok) {

              const data_horas: regitro_semanal_type[] = await response.json()
              if (data_horas) {

                if (tipo_jornada == 2) {
                  if ((data_horas[0].horas_ord + data_horas[0].horas_ext) > 48) {
                    horas_ordinarias_periodo += (horas_ordinarias)
                    horas_extras_periodo += (data_horas[0].horas_ord + data_horas[0].horas_ext) - 48
                  } else {
                    horas_ordinarias_periodo += (horas_ordinarias + horas_extras)
                    horas_extras_periodo = +0
                  }

                } else { //jornada normal 
                  horas_ordinarias_periodo += horas_ordinarias
                  horas_extras_periodo += horas_extras
                }

              }
            }

          }

          console.log('cambio periodo---->', periodo_semanal_flag)
          console.log('dt->', dias_periodo, ' ot->', horas_ordinarias_periodo, ' et->', horas_extras_periodo)
          console.log('----------------------')


          horas_ordinarias = 0
          horas_extras = 0
          dias_periodo = 0

          periodo_semanal_flag = registro_pago.periodopago_idperiodopago

        }


        // calculo las horas ordinarias y extras en dias ordinarios 
        if (registro_pago.idsiglaasistencia == "TRA") {

          //Dia ordinario 
          if (registro_pago?.tipo_pago == "POD") {

            horas_ordinarias = horas_ordinarias + registro_pago.horas_ordinarias
            horas_extras = horas_extras + registro_pago.horas_extras

          }

          if (registro_pago?.tipo_pago == "PDB") {

            horas_dobles = horas_dobles + registro_pago.horas_ordinarias
            horas_triples = horas_triples + registro_pago.horas_extras

          }

          if (registro_pago?.tipo_pago == "FPO") {

            horas_ordinarias = horas_ordinarias + registro_pago.horas_ordinarias
            horas_extras = horas_extras + registro_pago.horas_extras

            //Suma las horas del feriado para pago a promedio 
            horas_feriadosobl = horas_feriadosobl + configuracion.horasFeriado

          }
        } // IF : Dia =TRA

        if (registro_pago.idsiglaasistencia == "EFP") {  //enfermedad pagada 
          horas_ordinarias += 8
          horas_extras += 0
        }


        dias_DES += (registro_pago.idsiglaasistencia == "DES") ? 1 : 0

        dias_AUS += (registro_pago.idsiglaasistencia == 'ASP') ? 1 : 0
        dias_AUS += (registro_pago.idsiglaasistencia == 'ACC') ? 1 : 0
        dias_AUS += (registro_pago.idsiglaasistencia == 'ENF') ? 1 : 0

        dias_VAC += (registro_pago.idsiglaasistencia == "VAC") ? 1 : 0
        dias_FER += (registro_pago.idsiglaasistencia == "FER") ? 1 : 0

        dias_periodo += 1;
        console.log('d->', dias_periodo, ' o->', horas_ordinarias, ' e->', horas_extras)




      }// dejo de recorrer registros diarios de pago 

      // Ajusto Horas segun jornada 1:Ordinaria 2:Acumulativa 3:Parcial-Ord
      if (tipo_jornada == 2) {
        if ((horas_ordinarias + horas_extras) > 48) {
          horas_extras_periodo = (horas_ordinarias + horas_extras - 48)
          horas_ordinarias_periodo = 48
        } else {
          horas_ordinarias_periodo += (horas_ordinarias + horas_extras)
          horas_extras_periodo += 0
        }
      } else { //jornada normal 
        horas_ordinarias_periodo += horas_ordinarias
        horas_extras_periodo += horas_extras
      }

      console.log('cambio periodo---->', periodo_semanal_flag)
      console.log('dt->', dias_periodo, ' ot->', horas_ordinarias_periodo, ' et->', horas_extras_periodo)
      console.log('----------------------')



      // Calculo de salario bruto 
      monto_ordinario += (salario_diario * 15) - (salario_diario * dias_AUS)
      monto_extras += (horas_extras_periodo * (salario_hora * configuracion.factorHorasExtras))
      monto_feriadosobl += (horas_feriadosobl * salario_hora) //debe ser la hora promedio, CORREGIR 
      monto_dobles += (horas_dobles * (salario_hora * configuracion.factorHorasDobles))
      monto_triple += (horas_triples * (salario_hora * configuracion.factorHorasTriples))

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
              periodopago_idperiodopago: periodopago_idperiodopago,
              librosalarios_idlibrosalarios: 0,
              librosalariosCCSS_idlibrosalariosCCSS: 0
            })

          } else { // si el tipo = "M" => aplica un monto absoluto 

            monto_deduccion = deduccion.valor
            //guardo la deducion en el libro de deducciones 
            libroDeducciones_Empleado.push({
              idlibrodeducciones: 0,
              empleado_idempleado: empleado_idempleado,
              descripcion: deduccion.descripcion,
              montoaplicado: monto_deduccion,
              periodopago_idperiodopago: periodopago_idperiodopago,
              librosalarios_idlibrosalarios: 0,
              librosalariosCCSS_idlibrosalariosCCSS: 0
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
                periodopago_idperiodopago: periodopago_idperiodopago,
                librosalarios_idlibrosalarios: 0,
                librosalariosCCSS_idlibrosalariosCCSS: 0
              })

            } else { // si el tipo = "M" => aplica un monto absoluto 

              monto_deduccion = deduccion.valor
              //guardo la deducion en el libro de deducciones 
              libroDeducciones_Empleado.push({
                idlibrodeducciones: 0,
                empleado_idempleado: empleado_idempleado,
                descripcion: deduccion.descripcion,
                montoaplicado: monto_deduccion,
                periodopago_idperiodopago: periodopago_idperiodopago,
                librosalarios_idlibrosalarios: 0,
                librosalariosCCSS_idlibrosalariosCCSS: 0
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
                  periodopago_idperiodopago: periodopago_idperiodopago,
                  librosalarios_idlibrosalarios: 0,
                  librosalariosCCSS_idlibrosalariosCCSS: 0
                })

              } else { // si el tipo = "M" => aplica un monto absoluto 

                monto_deduccion = deduccion.valor
                //guardo la deducion en el libro de deducciones 
                libroDeducciones_Empleado.push({
                  idlibrodeducciones: 0,
                  empleado_idempleado: empleado_idempleado,
                  descripcion: deduccion.descripcion,
                  montoaplicado: monto_deduccion,
                  periodopago_idperiodopago: periodopago_idperiodopago,
                  librosalarios_idlibrosalarios: 0,
                  librosalariosCCSS_idlibrosalariosCCSS: 0
                })
              }
            }
          }
        } //IF criterio == "Entre"
        monto_deducciones_ley = monto_deducciones_ley + monto_deduccion
      }// dejo recorrer deduciones de ley

      //obtengo el total de monto en vales y otros prestamos 
      const deducciona_particulares_empleado = deduccionesParticulares.find((value) => (value.empleado_idempleado == empleado_idempleado))

      if (!deducciona_particulares_empleado?.monto_deduccion) {
        monto_deducciones_prestamos = 0
      } else {
        monto_deducciones_prestamos = deducciona_particulares_empleado.monto_deduccion
      }

      libroDeducciones_Empleado.push({
        idlibrodeducciones: 0,
        empleado_idempleado: empleado_idempleado,
        descripcion: "Deducciones particulares (vales)",
        montoaplicado: monto_deducciones_prestamos,
        periodopago_idperiodopago: periodopago_idperiodopago,
        librosalarios_idlibrosalarios: 0,
        librosalariosCCSS_idlibrosalariosCCSS: 0
      })

      monto_salario_neto = monto_salario_bruto - monto_deducciones_ley - monto_deducciones_prestamos

      const newDataTable: DataTable_type = {

        empleado_idempleado: empleado_idempleado,
        codigo_empleado: codigo_empleado,
        periodopago_idperiodopago: periodopago_idperiodopago,
        salario_hora: 0,
        salario_mensual: salario_mensual,
        nombre_completo: nombre_completo,
        horas_dobles: horas_dobles,
        horas_extras: horas_extras_periodo,
        horas_feriadosnobl: 0,
        horas_feriadosobl: horas_feriadosobl,
        horas_ordinarias: horas_ordinarias_periodo,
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
        dias_TRA: (15 - dias_AUS),
        dias_AUS: dias_AUS,
        dias_DES: dias_DES,
        dias_FER: dias_FER,
        dias_VAC: dias_VAC,

      }

      setDataTable((prevDataTable) => [...prevDataTable, newDataTable])

      totalHorasOrd += horas_ordinarias_periodo
      totalHorasExt += horas_extras_periodo
      totalHorasDobles += horas_dobles
      totalHorasTriples += horas_triples
      totalHorasFeriados += horas_feriadosobl
      totalBruto += monto_salario_bruto
      totalDeducciones += (monto_deducciones_ley + monto_deducciones_prestamos)
      totalPlanilla += monto_salario_neto
      totalDias_TRA += (15 - dias_AUS)
      totalDias_DES += dias_DES
      totalDias_AUS += dias_AUS
      totalDias_VAC += dias_VAC
      totalDias_FER += dias_FER

      setTotalHorasOrd(totalHorasOrd)
      setTotalHorasExt(totalHorasExt)
      setTotalHorasDobles(totalHorasDobles)
      setTotalHorasTriples(totalHorasTriples)
      setTotalHorasFeriados(totalHorasFeriados)
      setTotalBruto(totalBruto)
      setTotalDeducciones(totalDeducciones)
      setTotalPlanilla(totalPlanilla)
      setTotalDias_TRA(totalDias_TRA)
      setTotalDias_DES(totalDias_DES)
      setTotalDias_AUS(totalDias_AUS)
      setTotalDias_VAC(totalDias_VAC)
      setTotalDias_FER(totalDias_FER)


      //Construyo el set de datos para guardar en LibroSalario ->
      const newLibroSalarios: LibroSalarios = {
        idlibrosalarios: 0,
        empleado_idempleado: empleado_idempleado,
        periodopago_idperiodopago: periodopago_idperiodopago,
        horas_dobles: horas_dobles,
        horas_extras: horas_extras_periodo,
        horas_feriadosnobl: 0,
        horas_feriadosobl: horas_feriadosobl,
        horas_ordinarias: horas_ordinarias,
        horas_triples: horas_triples,
        monto_deducciones_ley: monto_deducciones_ley,
        monto_deducciones_prestamos: monto_deducciones_prestamos,
        monto_deducciones_asignadas: 0,
        monto_dobles: monto_dobles,
        monto_extras: monto_extras,
        monto_feriadosobl: monto_feriadosobl,
        monto_ordinario: monto_ordinario,
        monto_salario_bruto: monto_salario_bruto,
        monto_salario_neto: monto_salario_neto,
        monto_triple: monto_triple,
        monto_feriadonobl: 0,
        dias_TRA: (15 - dias_AUS),
        dias_AUS: dias_AUS,
        dias_DES: dias_DES,
        dias_FER: dias_FER,
        dias_VAC: dias_VAC,
        configuracion_version_id: configuracion.versionId,
      }

      const libro = await guardarLibroSalarios(newLibroSalarios)

      libroDeducciones_Empleado.forEach((deduccion) => {

        const newDeduccion = {
          ...deduccion,
          librosalarios_idlibrosalarios: libro!.idlibrosalarios!
        }

        guardarLibroDeducciones(newDeduccion)

      })

    }//dejo de recorrer empleado 
    setLoadingInfo(false)
  }


  const handleClose = () => setOpenModal(false);


  const handleResolve = (yes: boolean) => {

    setOpenModal(false)

    if (yes) {

      if (periodoPagoQuincenal == '') {
        notificador.showToastError('Debe definir un periodo de pago, de click en la parte superior derecha de la vista actual')
      } else {
        procesarPlanilla()
      }


    }
  }

  const modalProcesarPlanillas = () => {
    /*
          IMPORTANTE: CADA VEZ QUE PROCESA PLANILLA SE BORRAN LAS ENTRADAS DEL LIBRO DE PAGOS DE ESE PERIODO PLANILLA
        */

    setMensajeModal("EL PROCESO DE GENERAR PLANILLA ELIMINA LOS CALCULOS ANTERIORES. ESTA DE ACUERDO?")
    setOpenModal(true)

  }


  const handleCloseBoleta = () => setOpenModalBoleta(false);
  const [idempleadoBoleta, setIdEmpleadoBoleta] = useState(0)
  const [idperiodopagoBoleta, setIdPeriodoPagoBoleta] = useState("")


  function generarBoletaPago(value: DataTable_type): void {

    setIdEmpleadoBoleta(value.empleado_idempleado)
    setIdPeriodoPagoBoleta(value.periodopago_idperiodopago)
    setOpenModalBoleta(true)


  }


  const sendBoletasPagoEmail = async () => {


    const sender = async (idempleado: number, idperiodopago: string) => {
      const response = await fetch('/api/correo_quincenal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: 'BOLETA DE PAGO - SOMIXA',
          idperiodopago: idperiodopago,
          idempleado: idempleado

        }),
      });

      const data = await response.json();
      console.log(data);
    }

    dataTable.forEach((item) => {
      sender(item.empleado_idempleado, item.periodopago_idperiodopago)
    })


  }

  function modalbrowser_handleClose(): void {
    setOpenModalBrowser(false)
  }

  function modalbrowser_handleSelection(item: PeriodosPlanillasType): void {
    console.log(item)

    setPeriodoPagoQuincenal(item.periodo)
    setFechaInicioPeriodo(item.fecha_inicio)
    setFechaFinalPeriodo(item.fecha_final)
    cargarPlanilla(item.periodo)
    setOpenModalBrowser(false)
  }


  //Diseño de pagina 
  return (
    <div className="flex flex-col  sm:m-auto bg-white bg-opacity-60 sm:w-full mx-2 rounded-md border-solid border-2 border-green-700 ">
      {openModalBrowser && <ModalBrowser
        data={dataBrowser}
        fields={[{ field: 'periodo', label: 'Periodo Quincena', defaultfilter: true },
        { field: 'fecha_inicio', label: 'Fecha Inicio', defaultfilter: false },
        { field: 'fecha_final', label: 'Fecha Final', defaultfilter: false },
        ]}
        itemsPerPage={5}
        onClose={modalbrowser_handleClose}
        handleSelection={modalbrowser_handleSelection}
        show={openModalBrowser}

      />
      }


      {openModal && <ModalYesNo

        onClose={handleClose}
        resolveSelection={handleResolve}
        show={openModal}
        mensaje={mensajeModal}
      />
      }

      {openModalBoleta && <ModalBoletaPago

        onClose={handleCloseBoleta}
        show={openModalBoleta}
        idempleado={idempleadoBoleta}
        idperiodopago={idperiodopagoBoleta}
      />
      }


      <ToastContainer />
      <div className="flex flex-row ">
        <div className="flex  flex-grow justify-center my-auto">
          <p className={`${roboto.className} p-2 text-lg md:text-xl text-center  text-blue-700 `}>PROCESO DE APLICACION PLANILLAS MENSUALES || PERIODO -&gt;</p>
        </div>

        <div className="flex  basis-48 justify-center bg-yellow-100">
          <div className="my-auto flex ">
            <Label className="w-full text-lg md:text-3xl text-center  text-red-600 font-semibold"> {periodoPagoQuincenal}</Label>
          </div>
        </div>
        <div className="flex  basis-48 justify-center bg-yellow-100">
          <div className="my-auto flex ">
            <Label className="w-full text-lg md:text-3xl text-center  text-red-600 font-semibold"> {getFormateDate(fechaInicioPeriodo)}</Label>
          </div>
        </div>
        <div className="flex justify-center bg-yellow-100">
          <div className="my-auto flex ">
            <Label className="w-full text-lg md:text-3xl text-center  text-red-600 font-semibold"> {fechaFinalPeriodo ? 'al' : ''}</Label>
          </div>
        </div>

        <div className="flex  basis-48 justify-center bg-yellow-100">
          <div className="my-auto flex ">
            <Label className="w-full text-lg md:text-3xl text-center  text-red-600 font-semibold"> {fechaFinalPeriodo ? getFormateDate(fechaFinalPeriodo) : "De click->"}</Label>
          </div>
        </div>
        <div className="p-1" >
          <Button className="" onClick={() => setOpenModalBrowser(true)}><MdOutlineSearch size={20} />  </Button>
        </div>

        {loadingInfo && <div className="flex justify-center">
          <Spinner aria-label="Cargando catalogos" size="xl" />
        </div>
        }

      </div>
      <HR className="bg-black my-0" />

      <div className="flex flex-col ">
        <div className="flex flex-row flex-wrap justify-evenly gap-2 p-3">

          {/* CUATRO: TOTAL EMPLEADOS */}
          <div className="flex flex-col  border border-black rounded-xl md:shadow-lg md:shadow-slate-400 ring-1 ring-red-600  bg-yellow-200 p-1 md:p-3">
            <p className="m-auto text-xs md:text-base">Empleados</p>
            <HR className="bg-black my-0" />
            <p className="m-auto  md:text-2xl md:font-bold  pt-4 text-xs  ">{totalEmpleado.toLocaleString()}</p>
          </div>

          {/* CUATRO: HORAS ORD */}
          <div className="flex flex-row gap-2  border border-black rounded-xl md:shadow-lg md:shadow-slate-400 ring-1 ring-red-600  bg-cyan-200 p-1 md:p-3">
            <div className="flex flex-col">
              <p className="m-auto text-xs md:text-base">TRA</p>
              <HR className="bg-black my-0" />
              <p className="m-auto  md:text-lg md:font-bold  pt-4 text-xs ">{totalDias_TRA.toLocaleString()}</p>
            </div>
            <div className="flex flex-col">
              <p className="m-auto text-xs md:text-base">DES</p>
              <HR className="bg-black my-0" />
              <p className="m-auto  md:text-lg md:font-bold  pt-4 text-xs ">{totalDias_DES.toLocaleString()}</p>
            </div>
            <div className="flex flex-col">
              <p className="m-auto text-xs md:text-base">AUS</p>
              <HR className="bg-black my-0" />
              <p className="m-auto  md:text-lg md:font-bold  pt-4 text-xs ">{totalDias_AUS.toLocaleString()}</p>
            </div>
            <div className="flex flex-col">
              <p className="m-auto text-xs md:text-base">VAC</p>
              <HR className="bg-black my-0" />
              <p className="m-auto  md:text-lg md:font-bold  pt-4 text-xs ">{totalDias_VAC.toLocaleString()}</p>
            </div>

            <div className="flex flex-col">
              <p className="m-auto text-xs md:text-base">FER</p>
              <HR className="bg-black my-0" />
              <p className="m-auto  md:text-lg md:font-bold  pt-4 text-xs ">{totalDias_FER.toLocaleString()}</p>
            </div>
          </div>

          {/* CUATRO: HORAS EXT */}
          <div className="flex flex-col  border border-black rounded-xl md:shadow-lg md:shadow-slate-400 ring-1 ring-red-600  bg-red-200 p-1 md:p-3">
            <p className="m-auto text-xs md:text-base">H.ORD</p>
            <HR className="bg-black my-0" />
            <p className="m-auto  md:text-2xl md:font-bold  pt-4 text-xs ">{totalHorasOrd.toLocaleString()}</p>
          </div>

          <div className="flex flex-col  border border-black rounded-xl md:shadow-lg md:shadow-slate-400 ring-1 ring-red-600  bg-red-200 p-1 md:p-3">
            <p className="m-auto text-xs md:text-base">H.EXT</p>
            <HR className="bg-black my-0" />
            <p className="m-auto  md:text-2xl md:font-bold  pt-4 text-xs ">{totalHorasExt.toLocaleString()}</p>
          </div>

          {/* CUATRO: HORAS DOBLES */}
          <div className="flex flex-col  border border-black rounded-xl md:shadow-lg md:shadow-slate-400 ring-1 ring-red-600  bg-red-200 p-1 md:p-3">
            <p className="m-auto text-xs md:text-base">H.DOB</p>
            <HR className="bg-black my-0" />
            <p className="m-auto  md:text-2xl md:font-bold  pt-4 text-xs ">{totalHorasDobles.toLocaleString()}</p>
          </div>

          {/* CUATRO: HORAS TRIPLES */}
          <div className="flex flex-col  border border-black rounded-xl md:shadow-lg md:shadow-slate-400 ring-1 ring-red-600  bg-red-200 p-1 md:p-3">
            <p className="m-auto text-xs md:text-base">H.TRI</p>
            <HR className="bg-black my-0" />
            <p className="m-auto  md:text-2xl md:font-bold  pt-4 text-xs ">{totalHorasTriples.toLocaleString()}</p>
          </div>

          {/* CUATRO: HORAS FERIADOS */}
          <div className="flex flex-col  border border-black rounded-xl md:shadow-lg md:shadow-slate-400 ring-1 ring-red-600  bg-red-200 p-1 md:p-3">
            <p className="m-auto text-xs md:text-base">H.FER</p>
            <HR className="bg-black my-0" />
            <p className="m-auto  md:text-2xl md:font-bold  pt-4 text-xs ">{totalHorasFeriados.toLocaleString()}</p>
          </div>

          {/* CUATRO: TOTAL SALARIO BRUTOS */}
          <div className="flex flex-col  border border-black rounded-xl md:shadow-lg md:shadow-slate-400 ring-1 ring-red-600   p-1 md:p-3">
            <p className="m-auto text-xs md:text-base">TOTAL BRUTO</p>
            <HR className="bg-black my-0" />
            <p className="m-auto  md:text-2xl md:font-bold  pt-4 text-xs ">{totalBruto.toLocaleString()}</p>
          </div>


          {/* CUATRO: TOTAL DEDUCIONES */}
          <div className="flex flex-col  border border-black rounded-xl md:shadow-lg md:shadow-slate-400 ring-1 ring-red-600  bg-violet-300 p-1 md:p-3">
            <p className="m-auto text-xs md:text-base">DEDUCIONES</p>
            <HR className="bg-black my-0" />
            <p className="m-auto  md:text-2xl md:font-bold  pt-4  text-xs">{totalDeducciones.toLocaleString()}</p>
          </div>

          {/* CUATRO: TOTAL SALARIO NETOS */}
          <div className="flex flex-col  border border-black rounded-xl md:shadow-lg md:shadow-slate-400 ring-1 ring-red-600  text-red-600 p-1 md:p-3">
            <p className="m-auto text-xs md:text-base">TOTAL PLANILLA</p>
            <HR className="bg-black my-0" />
            <p className="m-auto  md:text-2xl md:font-bold  pt-4  text-xs">{totalPlanilla.toLocaleString()}</p>
          </div>
        </div>
        <div className="flex justify-start pl-4 text-xl text-red-700 font-bold animate-pulse">
          {mensajeAction && <p>{mensajeAction}</p>}
        </div>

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
            <Table.Head className="sticky top-0 z-10">
              <Table.HeadCell>Código</Table.HeadCell>
              <Table.HeadCell >Nombre</Table.HeadCell>
              <Table.HeadCell>Salario Mensual</Table.HeadCell>
              <Table.HeadCell>TRA</Table.HeadCell>
              <Table.HeadCell>DES</Table.HeadCell>
              <Table.HeadCell>AUS</Table.HeadCell>
              <Table.HeadCell>VAC</Table.HeadCell>
              <Table.HeadCell>FER</Table.HeadCell>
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
                  <Table.Cell >{value.nombre_completo}</Table.Cell>
                  <Table.Cell>{value.salario_mensual.toLocaleString()}</Table.Cell>

                  <Table.Cell>{value.dias_TRA.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.dias_DES.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.dias_AUS.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.dias_VAC.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.dias_FER.toLocaleString()}</Table.Cell>

                  <Table.Cell>{value.horas_ordinarias.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.horas_extras.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.horas_dobles.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.horas_triples.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.horas_feriadosobl.toLocaleString()}</Table.Cell>
                  <Table.Cell className="bg-blue-400 bg-opacity-10">{value.monto_salario_bruto.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.monto_deducciones_ley.toLocaleString()}</Table.Cell>
                  <Table.Cell>{value.monto_deducciones_prestamos.toLocaleString()}</Table.Cell>
                  <Table.Cell className="bg-green-400 bg-opacity-10" >{value.monto_salario_neto.toLocaleString()}</Table.Cell>

                  <Table.Cell className="flex justify-center">
                    <div className="flex justify-between gap-1  ">
                      <IconEdit className="cursor-pointer" onClick={() => generarBoletaPago(value)} />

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
        <Button
          color="failure"
          onClick={modalProcesarPlanillas}
          disabled={loadingInfo}
        > Procesar </Button>
        <Button onClick={sendBoletasPagoEmail} color="blue" > Enviar boletas x correo </Button>
        <Button onClick={() => navegate.push("/")}> Salir </Button>
      </div>
    </div>
  );
}
