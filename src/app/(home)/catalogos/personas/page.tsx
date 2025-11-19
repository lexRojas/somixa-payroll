"use client";

import { Button, HR, Label, Select, TextInput } from "flowbite-react";
import { Roboto_Condensed } from "next/font/google";

import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import { EstadoCivil, Nacionalidad, Persona } from "@prisma/client";
import notify from "@/scripts/notify";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import { MdOutlineSearch as Lupa } from "react-icons/md";
import ModalPersonas from "@/components/ModalPersonas";
import { loadNacionalidad } from "@/controller/nacionalidad";
import { loadEstadoCivil } from "@/controller/estado_civil";
import { borrarPersona, guardarPersona, modificarPersona } from "@/controller/persona";
import { CRUD_Type } from "@/controller/tipos";
import useInactivityLogout from "@/app/lib/hooks";


//Cargo el tipo de letra del titulo 
const roboto = Roboto_Condensed({

  style: 'normal',
  subsets: ['latin'],
  weight: '500'
})

export default function Form_Persona() {

  useInactivityLogout()

  //Monto el navegador para ir a diferentes rutas
  const navegate = useRouter()

  //Defino el notificador 
  const notificador = new notify()

  //Defino como se ve mi formulario en blanco 
  const blankForm = {
    idpersona: '',
    apellido1: '',
    apellido2: '',
    condicion: '',
    direccion: '',
    correo_electronico: '',
    genero: 'M',
    nombre1: '',
    nombre_completo: '',
    telefono: '',
    estado_civil_idestado_civil1: 1,
    nacionalidad_id_nacionalidad: 1,
    tipoasegurado: 0
  }

  //Defino campos para validacion y mensajes de error
  interface ValidationErrors {
    idpersona: string | undefined;
    nombre1: string | undefined;
  }

  //Defino mi variable de estado 
  const [dataForm, setDataForm] = useState(blankForm)
  const [estadoCivil, setEstadoCivil] = useState<EstadoCivil[] | null>([])
  const [nacionalidad, setNacionalidad] = useState<Nacionalidad[] | null>([])
  const [dataValidation, setDataValidation] = useState<ValidationErrors>({
    idpersona: undefined,
    nombre1: undefined
  })
  const [openModal, setOpenModal] = useState(false);
  const [personaValidada, setPersonaValidada] = useState(false);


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
      setNacionalidad(await loadNacionalidad())
      setEstadoCivil(await loadEstadoCivil())
    }

    loadData();



    return () => {

    }
  }, [])




  // Fijar estado nuevo 
  const setNewData = () => {

    setPersonaValidada(false)
    setDataForm(blankForm)


  }

  // Borrar datos 
  const deleteData = async () => {
    const response = await borrarPersona(dataForm.idpersona)
    if (response == CRUD_Type.OK) {
      notificador.showToastSucces('Persona eliminada ! ')
      setDataForm(blankForm)
    } else {
      notificador.showToastError('No fue posible eliminar la persona, posiblemente esta')
    }
  }

  // Guardar los datos 
  const validarDatos = () => {

    const errors: ValidationErrors = {
      idpersona: dataForm.idpersona == '' ? 'El id no puede estar vacio' : undefined,
      nombre1: dataForm.nombre1 == "" ? 'El nombre no puede estar vacio' : undefined
    }

    setDataValidation(errors)

    if (errors.idpersona != undefined || errors.nombre1 != undefined) {
      notificador.showToastError('Hay campos pendientes de corregir')
    }


    const newData: Persona = {

      idpersona: dataForm.idpersona,
      apellido1: dataForm.apellido1,
      apellido2: dataForm.apellido2,
      condicion: 'Disponible',
      direccion: dataForm.direccion,
      correo_electronico: dataForm.correo_electronico,
      genero: dataForm.genero,
      nombre1: dataForm.nombre1,
      nombre2: '',
      nombre_completo: dataForm.apellido1 + ' ' + dataForm.apellido2 + ' ' + dataForm.nombre1,
      telefono: dataForm.telefono,
      estado_civil_idestado_civil1: Number.parseInt(dataForm.estado_civil_idestado_civil1.toString()),
      nacionalidad_id_nacionalidad: Number.parseInt(dataForm.nacionalidad_id_nacionalidad.toString()),
      tipoasegurado: dataForm.tipoasegurado
    }

    console.log("datos que se van a enviar....")
    console.log(newData)
    console.log("------------------------------")

    if (personaValidada) {
      modificarDatos(newData)
    } else {
      guardarDatos(newData)
    }

  }

  const guardarDatos = async (persona: Persona) => {
    const response = await guardarPersona(persona)

    if (response == CRUD_Type.OK) {
      notificador.showToastSucces('Persona creada con exito! ')
      setDataForm(blankForm)
    } else {

      if (response == CRUD_Type.DUPLICATE) {
        notificador.showToastError('Persona duplicada!! intente otro... ')
      } else {
        notificador.showToastError('No fue posible crear la persona, posiblemente esta')
      }
    }
  }

  //Defino mi funcion de retorno del modal 
  const handleClose = () => setOpenModal(false);
  const handleResolve = (persona: Persona) => {

    const newData = { ...dataForm }

    newData.idpersona = persona.idpersona;
    newData.apellido1 = persona.apellido1!;
    newData.apellido2 = persona.apellido2!;
    newData.nombre1 = persona.nombre1!;
    newData.nombre_completo = persona.nombre_completo!;
    newData.estado_civil_idestado_civil1 = persona.estado_civil_idestado_civil1!;
    newData.direccion = persona.direccion!;
    newData.nacionalidad_id_nacionalidad = persona.nacionalidad_id_nacionalidad!;
    newData.telefono = persona.telefono!;
    newData.genero = persona.genero!;
    newData.correo_electronico = persona.correo_electronico!;
    newData.condicion = persona.condicion!;
    newData.tipoasegurado = persona.tipoasegurado!;

    setDataForm(newData)

    setOpenModal(false)
    setPersonaValidada(true)

  }


  const modificarDatos = async (persona: Persona) => {
    const response = await modificarPersona(persona)

    if (response == CRUD_Type.OK) {
      notificador.showToastSucces('Persona modificada con exito! ')
    } else {

      if (response == CRUD_Type.NOT_EXIST) {
        notificador.showToastError('Persona ya no existe!!! ')
      } else {
        notificador.showToastError('No fue posible crear la persona, posiblemente esta')
      }
    }
    setPersonaValidada(false)
    setDataForm(blankForm)

  }

  //Diseño de pagina 
  return (
    <div className="flex flex-col max-w-2xl m-auto bg-white bg-opacity-60 sm:w-full rounded-md border-solid border-2 border-green-700 ">
      <ToastContainer />
      <div className="m-2 block ">
        <p className={`${roboto.className} p-1  text-xl text-center  text-blue-700 `}>CATALOGO DE PERSONAS</p>
      </div>
      <HR className="m-1 bg-black" />

      <fieldset className="p-4">
        <div className="flex flex-row flex-wrap gap-3">

          <div className="max-w-44">
            <div className="mt-2 block">
              <Label htmlFor="idpersona" value="ID:" />
            </div>
            <TextInput
              onChange={handleChanges}
              value={dataForm.idpersona === '' ? "" : dataForm.idpersona}
              name="idpersona"
              type="number"
              placeholder="123456789"
              required
              color={dataValidation.idpersona ? 'failure' : undefined}
              helperText={dataValidation.idpersona!}
              disabled={personaValidada}
            />



          </div>

          <div className="flex self-end h-10">
            <Button onClick={() => setOpenModal(true)}><Lupa size={20} />  </Button>
          </div>
        </div>



        <div className="flex flex-row flex-wrap gap-3">

          <div className="basis-36 flex-grow">
            <div className="mt-2 block">
              <Label htmlFor="apellido1" value="Apellido 1" />
            </div>
            <TextInput
              onChange={handleChanges}
              value={dataForm.apellido1}
              name="apellido1"
              type="text" />
          </div>

          <div className="basis-36 flex-grow">
            <div className="mt-2 block">
              <Label htmlFor="apellido2" value="Apellido 2" />
            </div>
            <TextInput
              onChange={handleChanges}
              value={dataForm.apellido2}
              name="apellido2"
              type="text" />
          </div>

          <div className=" w-full sm:basis-36 flex-grow">
            <div className="mt-2 block">
              <Label htmlFor="nombre1" value="Nombre" />
            </div>
            <TextInput
              onChange={handleChanges}
              value={dataForm.nombre1}
              name="nombre1"
              type="text"
              color={dataValidation.nombre1 ? 'failure' : undefined}
              helperText={dataValidation.nombre1!} />
          </div>

          <div className="basis-36 flex-grow">
            <div className="mt-2 block">
              <Label htmlFor="estado_civil_idestado_civil1" value="Estado Civil" />
            </div>
            <Select
              onChange={handleChanges}
              value={dataForm.estado_civil_idestado_civil1}
              name="estado_civil_idestado_civil1" >

              {estadoCivil && estadoCivil.map((value) => (
                value.estado &&
                <option key={value.idestado_civil} value={value.idestado_civil}>{value.descripcion_corta}</option>
              ))}
            </Select>
          </div>

        </div>

        <div className="flex flex-row flex-wrap gap-3">
          <div className="basis-3/4 flex-grow">
            <div className="mt-2 block">
              <Label htmlFor="direccion" value="Dirección Exacta" />
            </div>
            <TextInput
              onChange={handleChanges}
              value={dataForm.direccion}
              name="direccion"
              type="text" />
          </div>

          <div className="basis-36 flex-grow">
            <div className="mt-2 block">
              <Label htmlFor="nacionalidad_id_nacionalidad" value="Nacionalidad" />
            </div>
            <Select
              onChange={handleChanges}
              value={dataForm.nacionalidad_id_nacionalidad}
              name="nacionalidad_id_nacionalidad" >

              {nacionalidad && nacionalidad.map((value) => (
                value.estado &&
                <option key={value.nacionalidad} value={value.id_nacionalidad}>{value.nacionalidad}</option>
              ))}
            </Select>

          </div>
        </div>

        <div className="flex flex-row flex-wrap gap-3">
          <div className="basis-36 flex-grow">
            <div className="mt-2 block">
              <Label htmlFor="telefono" value="Telefono" />
            </div>
            <TextInput
              onChange={handleChanges}
              value={dataForm.telefono}
              name="telefono"
              type="text" />
          </div>

          <div className="basis-28 flex-grow">
            <div className="mt-2 block">
              <Label htmlFor="genero" value="Genero" />
            </div>
            <Select
              onChange={handleChanges}
              value={dataForm.genero}
              name="genero" >
              <option value={'M'}>M</option>
              <option value={'F'}>F</option>
              <option value={'X'}>X</option>
            </Select>
          </div>
          <div className="basis-1/2 flex-grow">
            <div className="mt-2 block">
              <Label htmlFor="correo_electronico" value="Correo Eletrónico" />
            </div>
            <TextInput
              onChange={handleChanges}
              value={dataForm.correo_electronico}
              name="correo_electronico"
              type="text" />
          </div>

        </div>

        <div className="flex flex-row p-4 gap-3 justify-center">
          <Button onClick={validarDatos}> Guardar </Button>
          {personaValidada && <Button onClick={setNewData}> Nuevo </Button>}
          {personaValidada && <Button onClick={deleteData}> Eliminar </Button>}
          <Button onClick={() => navegate.push("/")}> Cancelar </Button>
        </div>

      </fieldset>



      {openModal && <ModalPersonas
        onClose={handleClose}
        resolveSelection={handleResolve}
        show={openModal}
      />}

    </div>
  );
}

