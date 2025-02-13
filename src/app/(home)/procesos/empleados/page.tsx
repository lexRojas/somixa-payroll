"use client";

import { Button, HR, Label, Select, Spinner, TextInput } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";

import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { Banco, Empleado, Persona, Poliza, Proyecto, Puesto } from "@prisma/client";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import Image from "next/image";
import lupa from '@/../public/images/lupa-w.webp'
import { CRUD_Type } from "@/controller/tipos";
import { loadPoliza } from "@/controller/poliza";
import { loadBanco } from "@/controller/banco";
import { loadPuesto } from "@/controller/puesto";
import { loadProyecto } from "@/controller/proyecto";
import { convertDateFrom, convertDateToYYYYMMDD, daysBeetwenDates } from "@/scripts/tools";
import { getConsecutivo } from "@/controller/consecutivo";
import { guardarEmpleado } from "@/controller/empleado";
import ModalPersonasDisponibles from "@/components/ModalPersonasDisponibles";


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

  //Defino como se ve mi formulario en blanco 
  const blankForm = {
    idempleado: 0,
    activo: true,
    codigo_empleado: "",
    cuenta_bancaria: "",
    desempeno: "",
    fecha_ingreso: convertDateToYYYYMMDD(new Date()),
    fecha_salida_esperada: convertDateToYYYYMMDD(new Date()),
    forma_de_pago: 1,
    salario: 0.0,
    tipo_contrato: "O",
    banco_idbanco: 1,
    persona_idpersona: 0,
    poliza_numero_poliza: "",
    proyecto_presupuesto: 0,
    puesto_idpuesto: 1,
    terminacion_idterminacion: 0,
    unidad_pago: 1,
    tipo_jornada: 1

  }


  //Defino campos para validacion y mensajes de error
  interface ValidationErrors {
    persona: string | undefined;
    salario: string | undefined;
    cuenta_bancaria: string | undefined;
    fecha_ingreso: string | undefined;
    fecha_salida_esperada: string | undefined;
  }

  //Defino mi variable de estado 
  const [dataForm, setDataForm] = useState(blankForm)
  const [loadingInfo, setLoadingInfo] = useState(false)

  const [persona, setPersona] = useState({
    idpersona: 0,
    nombre_completo: "",
  })
  const [proyecto, setProyecto] = useState<Proyecto[]>([])
  const [puesto, setPuesto] = useState<Puesto[]>([])
  const [banco, setBanco] = useState<Banco[]>([])
  const [poliza, setPoliza] = useState<Poliza[]>([])
  const [consecutivo, setConsecutivo] = useState(0)


  const [dataValidation, setDataValidation] = useState<ValidationErrors>({
    persona: undefined,
    salario: undefined,
    cuenta_bancaria: undefined,
    fecha_ingreso: undefined,
    fecha_salida_esperada: undefined
  })
  const [openModal, setOpenModal] = useState(false);


  const select_proyecto = useRef<HTMLSelectElement | null>(null)
  const select_puesto = useRef<HTMLSelectElement | null>(null)
  const select_banco = useRef<HTMLSelectElement | null>(null)
  const select_poliza = useRef<HTMLSelectElement | null>(null)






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

      const polizas: Poliza[] = await loadPoliza()
      const bancos: Banco[] = await loadBanco()
      const puestos: Puesto[] = await loadPuesto()
      const proyectos: Proyecto[] = await loadProyecto()
      const consecutivo: number = await getConsecutivo()


      setPoliza(polizas)
      setBanco(bancos)
      setPuesto(puestos)
      setProyecto(proyectos)
      setConsecutivo(consecutivo)
      setLoadingInfo(false)

    }

    loadData()


    return () => {

    }
  }, [])



  // Guardar los datos 
  const validarDatos = () => {

    let hayErrores = false
    const errors: ValidationErrors = {
      persona: persona.idpersona == 0 ? 'Id persona sin datos' : undefined,
      salario: dataForm.salario <= 0 ? 'Salario no puede ser cero' : undefined,
      cuenta_bancaria: dataForm.cuenta_bancaria.length == 0 ? 'La cuenta no puede quedar vacia' : undefined,
      fecha_ingreso: undefined,
      fecha_salida_esperada: dataForm.tipo_contrato == "T" ? (daysBeetwenDates(dataForm.fecha_ingreso, dataForm.fecha_salida_esperada) <= 0 ? 'Fecha de salidad incorrecta' : undefined) : undefined
    }

    setDataValidation(errors)

    if (errors.salario != undefined ||
      errors.cuenta_bancaria != undefined ||
      errors.fecha_salida_esperada != undefined) {
      notificador.showToastError('Hay campos pendientes de corregir')
      hayErrores = true
    }

    if (persona.idpersona == 0) {
      notificador.showToastError('No se puede contratar, sin definir quien es la persona')
      hayErrores = true
    }

    if (!hayErrores) {


      const newData: Empleado = {
        activo: true,
        codigo_empleado: consecutivo.toString(),
        cuenta_bancaria: dataForm.cuenta_bancaria,
        desempeno: "0",
        fecha_ingreso: convertDateFrom(dataForm.fecha_ingreso),
        fecha_salida_esperada: convertDateFrom(dataForm.fecha_salida_esperada),
        forma_de_pago: dataForm.forma_de_pago,
        salario: Number.parseFloat(dataForm.salario.toString()),
        tipo_contrato: dataForm.tipo_contrato,
        banco_idbanco: Number.parseInt(select_banco.current!.value),
        persona_idpersona: dataForm.persona_idpersona,
        poliza_numero_poliza: select_poliza.current!.value,
        proyecto_presupuesto: Number.parseInt(select_proyecto.current!.value),
        puesto_idpuesto: Number.parseInt(select_puesto.current!.value),
        terminacion_idterminacion: null,
        unidad_pago: dataForm.unidad_pago,
        idempleado: 0,
        fecha_exclusion: null,
        fecha_inclusion: null,
        fecha_salida: null,
        funcion: null,
        numero_transaccion: null,
        tipo_jornada: Number.parseInt(dataForm.tipo_jornada.toString())
      }


      guardarDatos(newData)

    }
  }

  const guardarDatos = async (empleado: Empleado) => {
    const response = await guardarEmpleado(empleado)

    if (response == CRUD_Type.OK) {
      notificador.showToastSucces('Empleado creado con exito! ')

      setPersona({
        idpersona: 0,
        nombre_completo: "",
      })


      const consecutivo = await getConsecutivo()
      setConsecutivo(consecutivo)
      setDataForm(blankForm)
    } else {

      if (response == CRUD_Type.DUPLICATE) {
        notificador.showToastError('Empleado duplicado!! intente otro... ')
      } else {
        notificador.showToastError('No fue posible crear el empleado')
      }
    }
  }

  //Defino mi funcion de retorno del modal 
  const handleClose = () => setOpenModal(false);
  const handleResolve = (persona: Persona) => {

    const data = {
      idpersona: persona.idpersona,
      nombre_completo: persona.nombre_completo!

    }

    setPersona(data)
    setDataForm({ ...dataForm, persona_idpersona: persona.idpersona })
    setOpenModal(false)

  }




  //Diseño de pagina 
  return (
    <div className="flex flex-col max-w-2xl m-auto bg-white bg-opacity-60 sm:w-full rounded-md border-solid border-2 border-green-700 ">
      <ToastContainer />



      <div className="m-2 block ">
        <p className={`${roboto.className} p-1  text-xl text-center  text-blue-700 `}>CONTRATACION DE EMPLEADOS</p>
        {loadingInfo && <div className="flex justify-center">
          <Spinner aria-label="Cargando catalogos" size="xl" />
        </div>
        }
      </div>
      <HR className="m-1 bg-black" />

      <fieldset className="p-4">
        <div className="grid grid-cols-2 gap-3">

          <div>
            <div className="flex flex-row gap-3">

              <div className="basis-25">
                <div className="mt-2 block ">
                  <Label htmlFor="idpersona" value="ID:" />
                </div>
                <TextInput

                  value={persona!.idpersona === 0 ? "" : persona!.idpersona}
                  name="idpersona"
                  type="text"
                  disabled
                  color={dataValidation.persona ? 'failure' : undefined}
                  helperText={dataValidation.persona}

                />
              </div>
              <div className="flex  self-end h-10">
                <Button onClick={() => setOpenModal(true)}><Image alt='Buscar' src={lupa} className="max-w-3" />  </Button>
              </div>
            </div>
          </div>

          <div className="border rounded-lg bg-yellow-100">
            <div className="mt-2 flex justify-center">
              <Label className="font-bold " value="NUMERO EMPLEADO" />
            </div>
            <div className="mt-2 flex ">
              <Label className="w-full text-3xl text-center  text-red-600 font-semibold"> {consecutivo}</Label>
            </div>

          </div>
          <div className="col-span-2">
            <div className="mt-2 block">
              <Label value="Nombre completo:" />
            </div>
            <TextInput
              value={persona!.nombre_completo!}
              name="nombre_completo"
              type="text"
              disabled
            />

          </div>

        </div>

        <HR className="my-3 bg-black" />


        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

          <div>
            <div className="mt-2 block">
              <Label htmlFor="proyecto_presupuesto" value="Proyecto" />
            </div>
            <Select
              ref={select_proyecto}
              onChange={handleChanges}
              value={dataForm.proyecto_presupuesto}
              name="proyecto_presupuesto" >
              {proyecto && proyecto.map((value) => (
                <option key={value.presupuesto} value={value.presupuesto}>{value.proyecto}</option>
              ))}
            </Select>

          </div>

          <div >
            <div className="mt-2 block">
              <Label htmlFor="puesto_idpuesto" value="Puesto" />
            </div>
            <Select
              ref={select_puesto}
              onChange={handleChanges}
              value={dataForm.puesto_idpuesto}
              name="puesto_idpuesto" >
              {puesto && puesto.map((value) => (
                <option key={value.idpuesto} value={value.idpuesto}>{value.descripcion}</option>
              ))}
            </Select>

          </div>
          <div>
            <div className="mt-2 block">
              <Label htmlFor="tipo_contrato" value="Tipo de Contrato" />
            </div>
            <Select
              onChange={handleChanges}
              value={dataForm.tipo_contrato}
              name="tipo_contrato" >
              <option value="I">Tiempo indefinido</option>
              <option value="O">Obra determinada</option>
              <option value="T">Tiempo determinado</option>
            </Select>

          </div>
          {/*BLOQUE DE 4 */}
          <div className="col-span-3  flex flex-row flex-wrap gap-2 ">
            <div>
              <div className="mt-2 block">
                <Label htmlFor="forma_de_pago" value="Forma de pago" />
              </div>
              <Select
                onChange={handleChanges}
                value={dataForm.forma_de_pago}
                name="forma_de_pago" >
                <option value={1}>Semanal</option>
                <option value={2}>Mensual</option>
              </Select>
            </div>
            <div className="flex-grow" >
              <div className="mt-2 block">
                <Label value="Salario" htmlFor="salario" />
              </div>
              <TextInput
                className="text-right"
                onChange={handleChanges}
                value={dataForm.salario == 0 ? '' : dataForm.salario}
                name="salario"
                type="number"
                min={0}
                color={dataValidation.salario ? 'failure' : undefined}
                helperText={dataValidation.salario}
              />
            </div>

            <div>
              <div className="mt-2 block">
                <Label htmlFor="unidad_pago" value="Unidad de Pago" />
              </div>
              <Select
                onChange={handleChanges}
                value={dataForm.unidad_pago}
                name="unidad_pago" >
                <option value={1}>Hora</option>
                <option value={2}>Monto Mensual</option>
              </Select>
            </div>
            <div>
              <div className="mt-2 block">
                <Label htmlFor="tipo_jornada" value="Tipo Jornada" />
              </div>
              <Select
                onChange={handleChanges}
                value={dataForm.tipo_jornada}
                name="tipo_jornada" >
                <option value={1}>Ordinaria</option>
                <option value={2}>Acumulativa</option>
                <option value={3}>Parcial-Ord</option>
              </Select>
            </div>
          </div>

          <div >
            <div className="mt-2 block">
              <Label htmlFor="banco_idbanco" value="Banco" />
            </div>
            <Select
              ref={select_banco}
              onChange={handleChanges}
              value={dataForm.banco_idbanco}
              name="banco_idbanco" >
              {banco && banco.map((value) => (
                <option key={value.idbanco} value={value.idbanco}>{value.descripcion_corta}</option>
              ))}
            </Select>

          </div>

          <div className="col-span-2">
            <div className="mt-2 block">
              <Label value="Cuenta Bancaria" htmlFor="cuenta_bancaria" />
            </div>
            <TextInput
              onChange={handleChanges}
              value={dataForm.cuenta_bancaria}
              name="cuenta_bancaria"
              type="text"
              placeholder="CR00015202001335441234"
              color={dataValidation.cuenta_bancaria ? 'failure' : undefined}
              helperText={dataValidation.cuenta_bancaria}

            />

          </div>

          <div >
            <div className="mt-2 block">
              <Label value="Fecha Ingreso" htmlFor="fecha_ingreso" />
            </div>
            <TextInput
              onChange={handleChanges}
              value={dataForm.fecha_ingreso}
              name="fecha_ingreso"
              type="date"
            />

          </div>
          <div >
            <div className="mt-2 block">
              <Label value="Fecha Salida (Tiempo Det.)" htmlFor="fecha_salida_esperada" />
            </div>
            <TextInput
              onChange={handleChanges}
              value={dataForm.fecha_salida_esperada}
              name="fecha_salida_esperada"
              type="date"
              color={dataValidation.fecha_salida_esperada ? 'failure' : undefined}
              helperText={dataValidation.fecha_salida_esperada}

            />

          </div>

          <div >
            <div className="mt-2 block">
              <Label htmlFor="poliza_numero_poliza" value="Poliza INS" />
            </div>
            <Select
              ref={select_poliza}
              onChange={handleChanges}
              value={dataForm.poliza_numero_poliza}
              name="poliza_numero_poliza" >
              {poliza && poliza.map((value) => (
                <option key={value.numero_poliza} value={value.numero_poliza}>{value.descripcion}</option>
              ))}
            </Select>

          </div>


        </div>

        <div className="flex flex-row p-4 gap-3 justify-center">
          <Button onClick={validarDatos}> Contratar </Button>
          <Button onClick={() => navegate.push("/")}> Cancelar </Button>
        </div>

      </fieldset>



      {openModal && <ModalPersonasDisponibles
        onClose={handleClose}
        resolveSelection={handleResolve}
        show={openModal}
      />}

    </div>
  );
}

