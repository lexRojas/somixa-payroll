'use client'

import { ChangeEvent, useState } from "react";
import { TextInput, Spinner, HR, Button, Select, ToggleSwitch } from "flowbite-react";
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

import { getLastSalaries_type, getLiquidacion, salarios_type, serverAction_getLastSalaries } from "@/controller/serverAction"
import FieldSearch from "@/components/FieldSearch";
import ModalEmpleados from "@/components/ModalEmpleados";
import { Vista_Empleados } from "@/modelos/modelos";


export default function Liquidacion() {

    const calcularLiquidacion = async () => {

        setLoadingInfo(true)

        const salarios: salarios_type[] = dataForm.salarios



        const datos = await getLiquidacion(
            dataForm.idempleado,
            dataForm.fecha_salida,
            dataForm.saldo_vacaciones,
            salarios,
            dataForm.motivo_salida
        )

        console.log(datos)




        setLoadingInfo(false)
        notificador.showToastSucces("Proceso finalizado con exito!!")


    }


    //Monto el navegador para ir a diferentes rutas
    const navegate = useRouter()

    //Defino el notificador 
    const notificador = new notify()

    //Defino campos para validacion y mensajes de error
    const blankForm = {
        idempleado: 0, //ID
        nombre_completo: '',
        fecha_ingreso: '',
        fecha_salida: '',
        motivo_salida: 'Con Responsabilidad Patronal',
        tipo_preaviso: 'Preaviso a pagar total',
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


    const handleToggleChanges = (index: number, value: boolean, name: string) => {

        const newSalarios = [...dataForm.salarios]

        console.log(name, value)

        if (name == "aguinaldo") {
            newSalarios[index].aplica_aguinaldo = value
        } else {
            newSalarios[index].aplica = value
        }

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
                        aplica: true,
                        year: Number(data[index].año),
                        mes: Number(data[index].mes),
                        salario: Number(data[index].monto_salario_bruto),
                        last_day_work: data[index].dias_laborados,
                        aplica_aguinaldo: false
                    }
                } else {
                    newSalario = {
                        aplica: true,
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
                        <option> Con Responsabilidad Patronal </option>
                        <option> SIN Responsabilidad Patronal </option>
                        <option> Mutuo Acuerdo </option>
                        <option> Renuncia Voluntaria</option>
                        <option> Jubilación</option>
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
                            <option> Preaviso a pagar total </option>
                            <option> Preaviso trabajado </option>
                        </Select>
                    </div>

                    <div className="flex flex-col flex-grow">
                        <p>Saldo Vacaciones</p>
                        <TextInput
                            onChange={(e) => handleChanges(e, -1)}
                            value={dataForm.saldo_vacaciones}
                            name="saldo_vacaciones"
                            type="number"
                        />
                    </div>

                </div>

                <div className="flex justify-center border-b mt-2">
                    <p>Listado de últimos 6 salarios devengados</p>

                </div>

                <div className="flex flex-col gap-2">

                    <div className=" flex flex-col gap-2 border-b pb-2 md:flex-row md:border-b-0  md:pb-0" >
                        <div>
                            <input
                                type="checkbox"
                                name="aplica"
                                id=""
                                onChange={(e) => handleToggleChanges(0, e.target.value === "true", "aplica")}
                                checked={dataForm.salarios[0].aplica}
                            />
                        </div>
                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Salario 1"
                                type="number"
                                value={dataForm.salarios[0].salario == 0 ? '' : dataForm.salarios[0].salario}
                                onChange={(e) => handleChanges(e, 0)}
                                name="salario"
                            />
                            <ToggleSwitch
                                label="Aplica Aguinaldo"
                                checked={dataForm.salarios[0].aplica_aguinaldo}
                                onChange={(value) => handleToggleChanges(0, value, "aguinaldo")}
                            />
                        </div>

                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Ult. día Lab"
                                type="number"
                                value={dataForm.salarios[0].last_day_work == 0 ? '' : dataForm.salarios[0].last_day_work}
                                onChange={(e) => handleChanges(e, 0)}
                                name="last_day_work" />
                            <TextInput
                                className="w-24"
                                placeholder="Mes"
                                type="number"
                                value={dataForm.salarios[0].mes == 0 ? '' : dataForm.salarios[0].mes}
                                onChange={(e) => handleChanges(e, 0)}
                                name="mes" />

                            <TextInput
                                className="w-24"
                                placeholder="Año"
                                type="number"
                                value={dataForm.salarios[0].year == 0 ? '' : dataForm.salarios[0].year}
                                onChange={(e) => handleChanges(e, 0)}
                                name="year" />

                        </div>


                    </div>

                    <div className=" flex flex-col gap-2 border-b pb-2 md:flex-row md:border-b-0  md:pb-0" >
                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Salario 2"
                                type="number"
                                value={dataForm.salarios[1].salario == 0 ? '' : dataForm.salarios[1].salario}
                                onChange={(e) => handleChanges(e, 1)}
                                name="salario"
                            />

                            <ToggleSwitch label="Aplica Aguinaldo"
                                checked={dataForm.salarios[1].aplica_aguinaldo}
                                onChange={(value) => handleToggleChanges(1, value, "aguinaldo")}
                            />
                        </div>

                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Ult. día Lab"
                                type="number"
                                value={dataForm.salarios[1].last_day_work == 0 ? '' : dataForm.salarios[1].last_day_work}
                                onChange={(e) => handleChanges(e, 1)}
                                name="last_day_work" />
                            <TextInput
                                className="w-24"
                                placeholder="Mes"
                                type="number"
                                value={dataForm.salarios[1].mes == 0 ? '' : dataForm.salarios[1].mes}
                                onChange={(e) => handleChanges(e, 1)}
                                name="mes" />

                            <TextInput
                                className="w-24"
                                placeholder="Año"
                                type="number"
                                value={dataForm.salarios[1].year == 0 ? '' : dataForm.salarios[1].year}
                                onChange={(e) => handleChanges(e, 1)}
                                name="year" />

                        </div>


                    </div>

                    <div className=" flex flex-col gap-2 border-b pb-2 md:flex-row md:border-b-0  md:pb-0" >
                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Salario 3"
                                type="number"
                                value={dataForm.salarios[2].salario == 0 ? '' : dataForm.salarios[2].salario}
                                onChange={(e) => handleChanges(e, 2)}
                                name="salario"
                            />

                            <ToggleSwitch label="Aplica Aguinaldo"
                                checked={dataForm.salarios[2].aplica_aguinaldo}
                                onChange={(value) => handleToggleChanges(2, value, "aguinaldo")}
                            />
                        </div>

                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Ult. día Lab"
                                type="number"
                                value={dataForm.salarios[2].last_day_work == 0 ? '' : dataForm.salarios[2].last_day_work}
                                onChange={(e) => handleChanges(e, 2)}
                                name="last_day_work" />
                            <TextInput
                                className="w-24"
                                placeholder="Mes"
                                type="number"
                                value={dataForm.salarios[2].mes == 0 ? '' : dataForm.salarios[2].mes}
                                onChange={(e) => handleChanges(e, 2)}
                                name="mes" />

                            <TextInput
                                className="w-24"
                                placeholder="Año"
                                type="number"
                                value={dataForm.salarios[2].year == 0 ? '' : dataForm.salarios[2].year}
                                onChange={(e) => handleChanges(e, 2)}
                                name="year" />


                        </div>


                    </div>

                    <div className=" flex flex-col gap-2 border-b pb-2 md:flex-row md:border-b-0  md:pb-0" >

                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Salario 4"
                                type="number"
                                value={dataForm.salarios[3].salario == 0 ? '' : dataForm.salarios[3].salario}
                                onChange={(e) => handleChanges(e, 3)}
                                name="salario"
                            />

                            <ToggleSwitch label="Aplica Aguinaldo"
                                checked={dataForm.salarios[3].aplica_aguinaldo}
                                onChange={(value) => handleToggleChanges(3, value, "aguinaldo")}
                            />
                        </div>

                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Ult. día Lab"
                                type="number"
                                value={dataForm.salarios[3].last_day_work == 0 ? '' : dataForm.salarios[3].last_day_work}
                                onChange={(e) => handleChanges(e, 3)}
                                name="last_day_work" />
                            <TextInput
                                className="w-24"
                                placeholder="Mes"
                                type="number"
                                value={dataForm.salarios[3].mes == 0 ? '' : dataForm.salarios[3].mes}
                                onChange={(e) => handleChanges(e, 3)}
                                name="mes" />

                            <TextInput
                                className="w-24"
                                placeholder="Año"
                                type="number"
                                value={dataForm.salarios[3].year == 0 ? '' : dataForm.salarios[3].year}
                                onChange={(e) => handleChanges(e, 3)}
                                name="year" />

                        </div>


                    </div>

                    <div className=" flex flex-col gap-2 border-b pb-2 md:flex-row md:border-b-0  md:pb-0" >
                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Salario 5"
                                type="number"
                                value={dataForm.salarios[4].salario == 0 ? '' : dataForm.salarios[4].salario}
                                onChange={(e) => handleChanges(e, 4)}
                                name="salario"
                            />

                            <ToggleSwitch label="Aplica Aguinaldo"
                                checked={dataForm.salarios[4].aplica_aguinaldo}
                                onChange={(value) => handleToggleChanges(4, value, "aguinaldo")}
                            />
                        </div>

                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Ult. día Lab"
                                type="number"
                                value={dataForm.salarios[4].last_day_work == 0 ? '' : dataForm.salarios[4].last_day_work}
                                onChange={(e) => handleChanges(e, 4)}
                                name="last_day_work" />
                            <TextInput
                                className="w-24"
                                placeholder="Mes"
                                type="number"
                                value={dataForm.salarios[4].mes == 0 ? '' : dataForm.salarios[4].mes}
                                onChange={(e) => handleChanges(e, 4)}
                                name="mes" />

                            <TextInput
                                className="w-24"
                                placeholder="Año"
                                type="number"
                                value={dataForm.salarios[4].year == 0 ? '' : dataForm.salarios[4].year}
                                onChange={(e) => handleChanges(e, 4)}
                                name="year" />


                        </div>


                    </div>

                    <div className=" flex flex-col gap-2 border-b pb-2 md:flex-row md:border-b-0  md:pb-0" >

                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Salario 6"
                                type="number"
                                value={dataForm.salarios[5].salario == 0 ? '' : dataForm.salarios[5].salario}
                                onChange={(e) => handleChanges(e, 5)}
                                name="salario"
                            />

                            <ToggleSwitch label="Aplica Aguinaldo"
                                checked={dataForm.salarios[5].aplica_aguinaldo}
                                onChange={(value) => handleToggleChanges(5, value, "aguinaldo")}
                            />
                        </div>

                        <div className="flex flex-1 flex-row gap-2 items-center">
                            <TextInput
                                placeholder="Ult. día Lab"
                                type="number"
                                value={dataForm.salarios[5].last_day_work == 0 ? '' : dataForm.salarios[5].last_day_work}
                                onChange={(e) => handleChanges(e, 5)}
                                name="last_day_work" />
                            <TextInput
                                className="w-24"
                                placeholder="Mes"
                                type="number"
                                value={dataForm.salarios[5].mes == 0 ? '' : dataForm.salarios[5].mes}
                                onChange={(e) => handleChanges(e, 5)}
                                name="mes" />

                            <TextInput
                                className="w-24"
                                placeholder="Año"
                                type="number"
                                value={dataForm.salarios[5].year == 0 ? '' : dataForm.salarios[5].year}
                                onChange={(e) => handleChanges(e, 5)}
                                name="year" />


                        </div>


                    </div>






                </div>




            </div>



            <HR className="bg-black my-0" />
            <div className="flex flex-row flex-grow  py-2 px-11 justify-center gap-2">
                <Button
                    className="flex-1"
                    onClick={procesar}

                > Procesar Terminación
                </Button>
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