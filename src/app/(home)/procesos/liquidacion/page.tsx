'use client'

import { ChangeEvent, useState } from "react";
import { TextInput, Spinner, HR, Button, Select } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";
import { useRouter } from "next/navigation";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';



const roboto = Roboto_Condensed({
    style: 'normal',
    subsets: ['latin'],
    weight: '500'
})

import { getEmpleado, getLastSalaries_type, salarios_type, serverAction_getLastSalaries, serverAction_getLiquidacion } from "@/controller/serverAction"
import { registrarLiquidacion } from "@/app/lib/actions/liquidacion";
import { descargarPDF } from "@/scripts/pdfLiquidacion";
import FieldSearch from "@/components/FieldSearch";
import FilaSalario from "@/components/FilaSalario";
import ModalEmpleados from "@/components/ModalEmpleados";
import { Vista_Empleados } from "@/modelos/modelos";
import useInactivityLogout from "@/app/lib/hooks";




export default function Liquidacion() {

    useInactivityLogout()


    // REQ-LIQ-004: validaciones de la solicitud antes de procesar
    const validarFormulario = (): string | null => {
        if (dataForm.idempleado === 0) {
            return "Seleccione un empleado."
        }
        if (!dataForm.fecha_ingreso) {
            return "La fecha de ingreso del empleado no está definida."
        }
        if (!dataForm.fecha_salida) {
            return "Indique la fecha de salida."
        }
        if (dataForm.fecha_salida < dataForm.fecha_ingreso) {
            return "La fecha de salida no puede ser anterior a la fecha de ingreso."
        }
        return null
    }

    const calcularLiquidacion = async () => {

        const errorValidacion = validarFormulario()
        if (errorValidacion) {
            notificador.showToastError(errorValidacion)
            return
        }

        setLoadingInfo(true)

        try {
            const empleado = await getEmpleado(dataForm.idempleado)
            if (!empleado) {
                notificador.showToastError("No se encontró el empleado seleccionado.")
                return
            }

            // REQ-LIQ-003: errores del cálculo => toast y no se genera PDF
            const resultado = await serverAction_getLiquidacion({
                idempleado: dataForm.idempleado,
                nombre_completo: dataForm.nombre_completo,
                fecha_ingreso: dataForm.fecha_ingreso,
                fecha_salida: dataForm.fecha_salida,
                motivo_salida: dataForm.motivo_salida,
                tipo_preaviso: dataForm.tipo_preaviso,
                saldo_vacaciones: dataForm.saldo_vacaciones,
                unidad_pago: empleado.unidad_pago,
                salarios: dataForm.salarios,
            })

            if (!resultado.ok) {
                notificador.showToastError(resultado.error)
                return
            }

            const calculo = resultado.data

            const datosSalida = {
                REPORT_ID: "55ad277a9ab2eede43617bcfb038391045afc1ba01e0b37a4bdf06b90d33f3db",
                data: {
                    cedula: dataForm.cedula,
                    nombre: dataForm.nombre_completo,
                    puesto: dataForm.puesto,
                    salario: empleado.salario,
                    forma_de_pago: empleado.forma_de_pago == 1 ? ' x Hora' : ' x Mes',
                    idempleado: dataForm.idempleado,
                    fecha_ingreso: dataForm.fecha_ingreso,
                    fecha_salida: dataForm.fecha_salida,
                    motivo_salida: dataForm.motivo_salida,
                    tipo_preaviso: dataForm.tipo_preaviso,
                    saldo_vacaciones: dataForm.saldo_vacaciones,
                    salarios: dataForm.salarios.filter(salario => salario.aplica),
                    ...calculo
                }
            }

            // REQ-LIQ-007: registrar la liquidación pendiente (snapshot + payload)
            const registro = await registrarLiquidacion({
                idempleado: dataForm.idempleado,
                codigo_empleado: empleado.codigo_empleado,
                nombre_completo: dataForm.nombre_completo,
                puesto: dataForm.puesto,
                salario: empleado.salario,
                unidad_pago: empleado.unidad_pago,
                fecha_ingreso: dataForm.fecha_ingreso,
                fecha_salida: dataForm.fecha_salida,
                motivo_salida: dataForm.motivo_salida,
                tipo_preaviso: dataForm.tipo_preaviso,
                saldo_vacaciones: dataForm.saldo_vacaciones,
                dias_laborados: calculo.diasLaborados,
                promedio_diario: calculo.promedioSalarioDiario,
                monto_cesantia: calculo.montoCesantia,
                monto_preaviso: calculo.montoPreaviso,
                monto_aguinaldo: calculo.montoAguinaldo,
                monto_vacaciones: calculo.montoVacaciones,
                monto_total: calculo.montoTotal,
                payload: datosSalida,
            })

            if (!registro.ok) {
                notificador.showToastError(registro.error ?? "No se pudo registrar la liquidación.")
                return
            }

            // REQ-LIQ-016: PDF al procesar
            const pdf = await descargarPDF(datosSalida)
            if (!pdf.ok) {
                notificador.showToastError(pdf.error ?? "No se pudo generar el PDF.")
                return
            }

            notificador.showToastSucces("Proceso finalizado con exito!!")
        } finally {
            setLoadingInfo(false)
        }


    }


    //Monto el navegador para ir a diferentes rutas
    const navegate = useRouter()

    //Defino el notificador 
    const notificador = new notify()

    //Defino campos para validacion y mensajes de error
    const blankForm = {
        idempleado: 0, //ID
        cedula: '',
        nombre_completo: '',
        puesto: '',
        fecha_ingreso: '',
        fecha_salida: '',
        motivo_salida: '1',
        tipo_preaviso: '1',
        saldo_vacaciones: 0,
        salarios: [{
            aplica: true,
            mes: 0,
            year: 0,
            last_day_work: 0,
            salario: 0,
            aplica_aguinaldo: false
        },
        {
            aplica: true,
            mes: 0,
            year: 0,
            last_day_work: 0,
            salario: 0,
            aplica_aguinaldo: false
        },
        {
            aplica: true,
            mes: 0,
            year: 0,
            last_day_work: 0,
            salario: 0,
            aplica_aguinaldo: false
        },
        {
            aplica: true,
            mes: 0,
            year: 0,
            last_day_work: 0,
            salario: 0,
            aplica_aguinaldo: false
        },
        {
            aplica: true,
            mes: 0,
            year: 0,
            last_day_work: 0,
            salario: 0,
            aplica_aguinaldo: false
        },
        {
            aplica: true,
            mes: 0,
            year: 0,
            last_day_work: 0,
            salario: 0,
            aplica_aguinaldo: false
        }] as salarios_type[]
    }


    const [loadingInfo, setLoadingInfo] = useState(false)
    const [openModal, setOpenModal] = useState(false)
    const [dataForm, setDataForm] = useState(blankForm)


    const handleToggleChanges = (index: number, value: boolean) => {

        const newSalarios = [...dataForm.salarios]



        newSalarios[index].aplica_aguinaldo = value

        setDataForm(prevState => ({
            ...prevState,
            salarios: newSalarios
        }))


    }


    const handleAplicaChanges = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const newSalarios = [...dataForm.salarios]
        newSalarios[index].aplica = e.target.checked

        setDataForm(prevState => ({
            ...prevState,
            salarios: newSalarios
        }))



    }



    const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>, index: number) => {
        const { name, type, value } = e.target

        if (index == -1) {

            setDataForm(prevState => ({
                ...prevState,
                [name]: e.target instanceof HTMLInputElement && type === "checkbox"
                    ? e.target.checked // Si el tipo es checkbox, asignamos e.target.checked
                    : e.target instanceof HTMLInputElement && type === "number"
                        ? (value === '' ? 0 : +value) // Si el tipo es number, convertimos el valor a número o asignamos 0 si está vacío
                        : value // En cualquier otro caso, asignamos el valor como está
            }));

        } else {

            const newSalarios = [...dataForm.salarios]
            newSalarios[index] = {
                ...dataForm.salarios[index],
                [name]: e.target instanceof HTMLInputElement && type === "number"
                    ? (value === '' ? 0 : +value) // Si el tipo es number, convertimos el valor a número o asignamos 0 si está vacío
                    : value // En cualquier otro caso, asignamos el valor como está
            }

            setDataForm(prevState => ({
                ...prevState,
                salarios: newSalarios
            }))
        }

    }


    const onCloseModal = () => {

        setOpenModal(false)
    }

    const resolveSelectionModal = (persona: Vista_Empleados) => {

        const newDataForm = { ...dataForm }

        newDataForm.idempleado = persona.idempleado
        newDataForm.nombre_completo = persona.nombre_completo
        newDataForm.fecha_ingreso = persona.fecha_ingreso
        newDataForm.cedula = persona.idpersona
        newDataForm.puesto = persona.descripcion


        getLastSalarios(persona.idempleado)

        setDataForm(newDataForm)




        setOpenModal(false)

    }


    const getLastSalarios = async (e: number) => {

        const data: getLastSalaries_type[] = await serverAction_getLastSalaries(e)
        const newSalarios: salarios_type[] = []

        if (data!) {

            for (let index = 0; index < 6; index++) {

                let newSalario: salarios_type

                if (data[index]!) {

                    newSalario = {
                        aplica: Number(data[index].monto_salario_bruto) !== 0,
                        year: Number(data[index].año),
                        mes: Number(data[index].mes),
                        salario: Number(data[index].monto_salario_bruto),
                        last_day_work: data[index].dias_laborados,
                        aplica_aguinaldo: false
                    }
                } else {
                    newSalario = {
                        aplica: false,
                        year: 0,
                        mes: 0,
                        salario: 0,
                        last_day_work: 30,
                        aplica_aguinaldo: false
                    }

                }
                newSalarios.push(newSalario)
            }
        }

        setDataForm(prevState => ({
            ...prevState,
            salarios: newSalarios
        }))



    }

    const procesar = () => {

        calcularLiquidacion()

    }
    return (
        <div className="flex flex-col max-w-2xl m-auto bg-white bg-opacity-60 sm:w-full rounded-md border-solid border-2 border-green-700">
            <ToastContainer />
            <div className="flex justify-center my-auto">
                <p className={`${roboto.className} p-2  text-xl text-center  text-blue-700 `}>CALCULO DE TERMINACIONES</p>
                {loadingInfo && <div className="flex justify-center">
                    <Spinner aria-label="Cargando catalogos" size="xl" />
                </div>
                }
            </div>
            <HR className="bg-black my-0" />

            <div className="flex flex-col  border m-3 p-2 gap-2">

                <FieldSearch

                    fieldName="idempleado"
                    fieldLabel="Id Empleado"
                    fieldValue={dataForm.idempleado.toString()}
                    setOpenModal={setOpenModal}
                />

                <div className="flex flex-col flex-grow">
                    <p>Nombre completo</p>
                    <TextInput
                        type="text"
                        value={dataForm.nombre_completo}
                        name="nombre_completo"
                        disabled
                    />
                </div>

                <div className="flex flex-row flex-wrap gap-2">
                    <div className="flex flex-col flex-grow">
                        <p>Fecha Ingreso</p>
                        <TextInput
                            value={dataForm.fecha_ingreso}
                            name="fecha_ingreso"
                            type="date"
                            disabled
                        />
                    </div>

                    <div className="flex flex-col flex-grow">
                        <p>Fecha Salida</p>
                        <TextInput
                            onChange={(e) => handleChanges(e, -1)}
                            value={dataForm.fecha_salida}
                            name="fecha_salida"
                            type="date"
                        />                    </div>

                </div>
                <div className="flex flex-col flex-grow">
                    <p>Motivo de Salida</p>
                    <Select
                        onChange={(e) => handleChanges(e, -1)}
                        value={dataForm.motivo_salida}
                        name="motivo_salida"
                    >
                        <option value="1"> Con Responsabilidad Patronal </option>
                        <option value="2"> SIN Responsabilidad Patronal </option>
                        <option value="3"> Mutuo Acuerdo </option>
                        <option value="4"> Renuncia Voluntaria</option>
                        <option value="5"> Jubilación</option>
                    </Select>
                </div>
                <div className="flex flex-row flex-wrap gap-2">
                    <div className="flex flex-col flex-grow">
                        <p>Preaviso</p>
                        <Select
                            onChange={(e) => handleChanges(e, -1)}
                            value={dataForm.tipo_preaviso}
                            name="tipo_preaviso"
                        >
                            <option value="1"> Preaviso a pagar total </option>
                            <option value="2"> Preaviso trabajado </option>
                        </Select>
                    </div>

                    <div className="flex flex-col flex-grow">
                        <p>Saldo Vacaciones</p>
                        <TextInput
                            onChange={(e) => handleChanges(e, -1)}
                            value={dataForm.saldo_vacaciones == 0 ? '' : dataForm.saldo_vacaciones.toString()}
                            name="saldo_vacaciones"
                            type="number"
                        />
                    </div>

                </div>

                <div className="flex justify-center border-b mt-2">
                    <p>Listado de últimos 6 salarios devengados</p>

                </div>

                <div className="flex flex-col gap-2">

                    {dataForm.salarios.map((salario, index) => (
                        <FilaSalario
                            key={index}
                            index={index}
                            salario={salario}
                            disabled={salario.salario == 0 && !salario.aplica}
                            onAplicaChange={handleAplicaChanges}
                            onAguinaldoChange={handleToggleChanges}
                            onSalarioChange={handleChanges}
                        />
                    ))}






                </div>




            </div>



            <HR className="bg-black my-0" />
            <div className="flex flex-row flex-grow  py-2 px-11 justify-center gap-2">
                <Button
                    className="flex-1"
                    onClick={procesar}

                > Guardar Calculo
                </Button>
                <Button
                    className="flex-1"
                    onClick={() => navegate.push("/procesos/ver_liquidaciones")}
                > Ver Terminaciones </Button>
                <Button
                    className="flex-1"
                    onClick={() => navegate.push("/")}
                > Salir </Button>
            </div>
            {openModal && <ModalEmpleados
                onClose={onCloseModal}
                resolveSelection={resolveSelectionModal}
                show={openModal}



            />}
        </div >
    );
};