"use client";

import { Button, HR, Label, Spinner, Table, TextInput } from "flowbite-react";

import { Roboto_Condensed } from "next/font/google";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import '@/app/(home)/procesos/planilla/planilla.css'
import { customThemeTextInput } from "@/scripts/themes";
import { procesarPlanilla, verPlanilla } from "@/scripts/generar_planilla_ccss";
import { serverAction_getReporteCCSS } from "@/controller/serverAction";
import jsonToExcel from "@/app/lib/excel";
import useInactivityLogout from "@/app/lib/hooks";
import notify from "@/scripts/notify";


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



export default function Form_Persona() {

  useInactivityLogout()

  //Monto el navegador para ir a diferentes rutas
  const navegate = useRouter()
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

  const [totalEmpleado, setTotalEmpleado] = useState(0)
  const [totalHorasOrd, setTotalHorasOrd] = useState(0)
  const [totalHorasExt, setTotalHorasExt] = useState(0)
  const [totalHorasDobles, setTotalHorasDobles] = useState(0)
  const [totalHorasTriples, setTotalHorasTriples] = useState(0)
  const [totalHorasFeriados, setTotalHorasFeriados] = useState(0)
  const [totalBruto, setTotalBruto] = useState(0)
  const [totalDias_TRA, setTotalDias_TRA] = useState(0)
  const [totalDias_AUS, setTotalDias_AUS] = useState(0)
  const [totalDias_DES, setTotalDias_DES] = useState(0)
  const [totalDias_FER, setTotalDias_FER] = useState(0)
  const [totalDias_VAC, setTotalDias_VAC] = useState(0)



  const [dataForm, setDataForm] = useState({
    yearPlanilla: new Date().getFullYear(),
    mesPlanilla: new Date().getMonth() + 1,
  })




  //Defino mi manejador de cambios 
  // const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
  //   const { name, value } = e.target;
  //   setDataForm((prevState) => ({
  //     ...prevState,
  //     [name]: name == 'monto' ? Number.parseInt(value) : value
  //   }))


  // }


  useEffect(() => {

    setLoadingInfo(true)

    const loadInfo = async () => {
      const periodoCCSS_year = dataForm.yearPlanilla
      const periodoCCSS_month = dataForm.mesPlanilla

      const data = await verPlanilla(periodoCCSS_year, periodoCCSS_month)

      console.log(data)

      if (data.length > 0) {
        cargarPlanilla(data)
      } else {
        cargarPlanilla(blankDataTable)
      }
      setLoadingInfo(false)
    }

    if (dataForm.yearPlanilla && dataForm.mesPlanilla) {
      loadInfo()
    } else {
      setLoadingInfo(false)



    }


  }, [dataForm.yearPlanilla, dataForm.mesPlanilla])



  const inicioProcesoPlanilla = async () => {

    const periodoCCSS_year = dataForm.yearPlanilla
    const periodoCCSS_month = dataForm.mesPlanilla


    setLoadingInfo(true)


    const response = await procesarPlanilla(
      periodoCCSS_year,
      periodoCCSS_month,
    )

    if (response.error) {
      notificador.showToastError(response.error)
    } else {
      cargarPlanilla(response.dataTable)
    }


    setLoadingInfo(false)
  }

  const cargarPlanilla = (dataTable: DataTable_type[]) => {

    let totalHorasOrd = 0
    let totalHorasExt = 0
    let totalHorasDobles = 0
    let totalHorasTriples = 0
    let totalHorasFeriados = 0
    let totalBruto = 0
    let totalDias_TRA = 0
    let totalDias_AUS = 0
    let totalDias_DES = 0
    let totalDias_FER = 0
    let totalDias_VAC = 0

    const libroSalarios_tabla = dataTable


    if (libroSalarios_tabla.length > 0) {

      setTotalEmpleado(libroSalarios_tabla.length)

      const newDataTable: DataTable_type[] = []

      libroSalarios_tabla.forEach((registroSalario) => {

        newDataTable.push({
          empleado_idempleado: registroSalario.empleado_idempleado,
          codigo_empleado: registroSalario.codigo_empleado,
          periodopago_idperiodopago: registroSalario.periodopago_idperiodopago,
          salario_hora: registroSalario.salario_hora,
          salario_mensual: registroSalario.salario_mensual,
          nombre_completo: registroSalario.nombre_completo!,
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
        setTotalDias_TRA(totalDias_TRA)
        setTotalDias_AUS(totalDias_AUS)
        setTotalDias_DES(totalDias_DES)
        setTotalDias_FER(totalDias_FER)
        setTotalDias_VAC(totalDias_VAC)

      })
    }
  }



  const generarReporte = async () => {


    const periodoCCSS_year = dataForm.yearPlanilla
    const periodoCCSS_month = dataForm.mesPlanilla




    const periodo = `P${periodoCCSS_year}-${periodoCCSS_month.toString().padStart(2, "0")}`


    const datos = await serverAction_getReporteCCSS(periodo)

    if (datos) {

      const response = await fetch(`/api/reportes2`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ REPORT_ID: 'fcbd8f11dd28375160741b0d454b654416b3638b761abb9c5090c383c01d3bef', data: datos }),

      });



      const mblob = await response.blob()


      // Crear una URL temporal para el blob recibido
      const url = window.URL.createObjectURL(mblob);
      // Crear un elemento <a> para iniciar la descarga
      const a = document.createElement("a");
      a.href = url;
      a.download = "reporte.pdf"; // Nombre del archivo a descargar
      document.body.appendChild(a);
      a.click();
      // Limpiar: remover el elemento y liberar la URL creada
      a.remove();
      window.URL.revokeObjectURL(url);

    }
  }

  const generarReporteXLS = async () => {


    const periodoCCSS_year = dataForm.yearPlanilla
    const periodoCCSS_month = dataForm.mesPlanilla




    const periodo = `P${periodoCCSS_year}-${periodoCCSS_month.toString().padStart(2, "0")}`


    const datos = await serverAction_getReporteCCSS(periodo)

    if (datos) {

      jsonToExcel(datos, 'reporte.xlsx')


    };



    // const mblob = await response.blob()


    // // Crear una URL temporal para el blob recibido
    // const url = window.URL.createObjectURL(mblob);
    // // Crear un elemento <a> para iniciar la descarga
    // const a = document.createElement("a");
    // a.href = url;
    // a.download = "reporte.pdf"; // Nombre del archivo a descargar
    // document.body.appendChild(a);
    // a.click();
    // // Limpiar: remover el elemento y liberar la URL creada
    // a.remove();
    // window.URL.revokeObjectURL(url);

    // }
  }



  //Diseño de pagina 
  return (
    <div className="flex flex-col  sm:m-auto bg-white bg-opacity-60 sm:w-full mx-2 rounded-md border-solid border-2 border-green-700 ">

      <ToastContainer />
      <div className="flex flex-row  ">
        <div className="flex flex-grow justify-center my-auto">
          <p className={`${roboto.className} p-2 text-lg md:text-xl text-center  text-blue-700 `}>GENERADOR DE PLANILLAS CCSS</p>
        </div>
        <div className="flex flex-row w-1/2   gap-2 justify-center my-auto p-1">
          <Label className={`${roboto.className} p-2 text-lg md:text-xl text-center  text-blue-700 `}
            value="Año Planilla" />
          <TextInput theme={customThemeTextInput} className="w-1/5"
            type="number"
            sizing="cus"
            name="year_planilla"
            value={dataForm.yearPlanilla}
            onChange={(e) => setDataForm((prev) => ({ ...prev, yearPlanilla: Number(e.target.value) }))}
          />

          <Label className={`${roboto.className} p-2 text-lg md:text-xl text-center  text-blue-700 `}
            value="Mes Planilla" />
          <TextInput theme={customThemeTextInput} className="w-1/5"
            name="mes_planilla"
            type="number"
            sizing="cus"
            value={dataForm.mesPlanilla}
            onChange={(e) => setDataForm((prev) => ({ ...prev, mesPlanilla: Number(e.target.value) }))}
            min={1}
            max={12}
          />

          <Button onClick={inicioProcesoPlanilla}> Generar Planilla </Button>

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

                </Table.Row>
              ))}

            </Table.Body>
          </Table>
        </div>



      </div>

      <HR className="my-0 bg-black" />

      <div className="flex flex-row p-4 gap-3 justify-center">
        <Button onClick={() => navegate.push("/")}> Salir </Button>
        <Button onClick={generarReporte}> Generar Reporte </Button>
        <Button onClick={generarReporteXLS}> Generar XLS </Button>
      </div>
    </div>
  );
}
