'use client'

import { ChangeEvent, useState, useEffect } from "react";
import { getNacionalidades, getEstadosCiviles, upsertPersona } from "@/controller/serverAction";
import { Label, HR, TextInput, Button, Spinner } from "flowbite-react"
import { Roboto_Condensed } from "next/font/google";
// import { useRouter } from "next/navigation";
// import { verificarAcceso } from "../../lib/data";
import logo from '@/../public/images/logo.webp'
import Image from 'next/image'
import useInactivityLogout from "@/app/lib/hooks";


const roboto = Roboto_Condensed({
  style: 'normal',
  subsets: ['latin'],
  weight: '500'

})



export default function Home() {

  useInactivityLogout();


  // const navegate = useRouter()
  // const [userDontExist, setuserDontExist] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");


  const [dataForm, setDataForm] = useState({
    idpersona: '',
    apellido1: '',
    apellido2: '',
    nombre1: '',
    nombre2: '',
    direccion: '',
    telefono: '',
    correo_electronico: '',
    genero: '',
    condicion: 'Disponible',
    tipoasegurado: 0,
    estado_civil_idestado_civil1: '',
    nacionalidad_id_nacionalidad: '',
  });

  const [nacionalidades, setNacionalidades] = useState<{ id_nacionalidad: number, nacionalidad: string }[]>([]);

  const [estadosCiviles, setEstadosCiviles] = useState<{ idestado_civil: number, descripcion_corta: string }[]>([]);

  useEffect(() => {
    async function cargarNacionalidades() {
      const data = await getNacionalidades();
      setNacionalidades(data);
    }
    async function cargarEstadosCiviles() {
      const data = await getEstadosCiviles();
      setEstadosCiviles(data);
    }

    setLoading(true)
    cargarNacionalidades();
    cargarEstadosCiviles();
    setLoading(false)
  }, []);

  const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, type } = e.target;
    let newValue = '';
    if (type === 'text') {
      newValue = e.currentTarget.value.toUpperCase();
    } else {
      newValue = e.currentTarget.value;
    }
    setDataForm({
      ...dataForm,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : newValue
    });
  }



  // Manejar el submit del formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);
    try {
      // Validar campos requeridos
      if (!dataForm.idpersona || !dataForm.apellido1 || !dataForm.nombre1 || !dataForm.genero || !dataForm.estado_civil_idestado_civil1 || !dataForm.nacionalidad_id_nacionalidad) {
        setErrorMsg("Por favor complete todos los campos obligatorios.");
        setLoading(false);
        return;
      }
      // Construir el objeto para el backend (ajustar tipos si es necesario)
      const payload = {
        ...dataForm,
        idpersona: dataForm.idpersona,
        estado_civil_idestado_civil1: Number(dataForm.estado_civil_idestado_civil1),
        nacionalidad_id_nacionalidad: Number(dataForm.nacionalidad_id_nacionalidad),
        nombre_completo: `${dataForm.nombre1} ${dataForm.nombre2} ${dataForm.apellido1} ${dataForm.apellido2}`.trim(),
      };
      const res = await upsertPersona(payload);
      if (res && res.success === false && res.error) {
        setErrorMsg(res.error);
      } else {
        setSuccessMsg("¡Registro guardado exitosamente!");
        // Opcional: limpiar el formulario
        // setDataForm({ ... });
      }
    } catch {
      setErrorMsg("Ocurrió un error al guardar. Intente de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (



    <form onSubmit={handleSubmit} className="my-[10%] flex flex-col w-full md:w-3/5 m-auto bg-white bg-opacity-60 rounded-md border-solid border-2 border-green-700 p-4">

      <div className=" block ">

        <Image
          src={logo}
          alt="Logo"
          className="w-60 h-40 mx-auto  object-contain bg-white"
          width={320}
          height={320}
          priority
          quality={100}
        />


        <p className={`${roboto.className} pb-1  text-xl text-center  text-blue-700 `}>BIENVENIDO A SOMIXA S.A.</p>
      </div>
      <HR className="m-1 bg-black" />
      <fieldset className="p-4 grid grid-cols-1 gap-3">
        <div>
          <Label htmlFor="idpersona">Cédula</Label>
          <TextInput onChange={handleChanges} value={dataForm.idpersona || ''} name="idpersona" type="number" placeholder="Cédula" required />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="apellido1">Primer Apellido</Label>
            <TextInput onChange={handleChanges} value={dataForm.apellido1 || ''} name="apellido1" type="text" placeholder="Primer Apellido" required />
          </div>
          <div>
            <Label htmlFor="apellido2">Segundo Apellido</Label>
            <TextInput onChange={handleChanges} value={dataForm.apellido2 || ''} name="apellido2" type="text" placeholder="Segundo Apellido" required />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="nombre1">Primer Nombre</Label>
            <TextInput onChange={handleChanges} value={dataForm.nombre1 || ''} name="nombre1" type="text" placeholder="Primer Nombre" required />
          </div>
          <div>
            <Label htmlFor="nombre2">Segundo Nombre</Label>
            <TextInput onChange={handleChanges} value={dataForm.nombre2 || ''} name="nombre2" type="text" placeholder="Segundo Nombre" />
          </div>
        </div>
        <div>
          <Label htmlFor="direccion">Dirección</Label>
          <TextInput onChange={handleChanges} value={dataForm.direccion || ''} name="direccion" type="text" placeholder="Dirección" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="telefono">Teléfono</Label>
            <TextInput onChange={handleChanges} value={dataForm.telefono || ''} name="telefono" type="text" placeholder="Teléfono" />
          </div>
          <div>
            <Label htmlFor="nacionalidad_id_nacionalidad">Nacionalidad</Label>
            <select
              name="nacionalidad_id_nacionalidad"
              value={dataForm.nacionalidad_id_nacionalidad || ''}
              onChange={handleChanges}
              className="w-full rounded-md border-gray-300"
              required
            >
              <option value="">Seleccione</option>
              {nacionalidades.map((n) => (
                <option key={n.id_nacionalidad} value={n.id_nacionalidad}>{n.nacionalidad}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <Label htmlFor="correo_electronico">Correo electrónico</Label>
          <TextInput
            onChange={handleChanges}
            value={dataForm.correo_electronico || ''}
            name="correo_electronico"
            type="email"
            placeholder="Correo electrónico"
            pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
            helperText={
              dataForm.correo_electronico && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(dataForm.correo_electronico)
                ? 'Ingrese un correo electrónico válido.'
                : undefined
            }
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="genero">Género</Label>
            <select name="genero" value={dataForm.genero || ''} onChange={handleChanges} className="w-full rounded-md border-gray-300">
              <option value="">Seleccione</option>
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
            </select>
          </div>
          <div>
            <Label htmlFor="estado_civil_idestado_civil1">Estado civil</Label>
            <select
              name="estado_civil_idestado_civil1"
              value={dataForm.estado_civil_idestado_civil1 || ''}
              onChange={handleChanges}
              className="w-full rounded-md border-gray-300"
              required
            >
              <option value="">Seleccione</option>
              {estadosCiviles.map((e) => (
                <option key={e.idestado_civil} value={e.idestado_civil}>{e.descripcion_corta}</option>
              ))}
            </select>
          </div>
        </div>

      </fieldset>
      <HR className="m-1 bg-black" />


      <div className="flex justify-center p-4">
        <Button type="submit" disabled={loading}> Inscribirme </Button>
      </div>

      {errorMsg && <div className="text-center text-red-600 font-semibold">{errorMsg}</div>}
      {successMsg && <div className="text-center text-green-700 font-semibold">{successMsg}</div>}

      {loading && <div className="text-center"> <Spinner size="xl" aria-label="Cargando..." color="purple" />
      </div>}

    </form>
  );
}
