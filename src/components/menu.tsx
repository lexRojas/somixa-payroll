"use client";

import { Button, MegaMenu, Navbar } from "flowbite-react";
import Image from "next/image";
import logo from "@/../public/images/logo.webp"
import { useRouter } from "next/navigation";




export function MenuBar() {

    const navegate = useRouter()

    const openPlanilla = () => {
        navegate.push("/procesos/planilla_masiva")
    }


    return (

        <div>
            <Navbar fluid rounded className="border-b-2" >
                <Navbar.Brand className="cursor-pointer" onClick={() => navegate.push("/")}>
                    <Image src={logo} className="mr-3 w-20 p-0" alt="Logo" />
                    <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Planillas SOMIXA V2.0</span>
                </Navbar.Brand>
                <div className="flex md:order-2">
                    <Button onClick={openPlanilla}>Ingresar Planilla Masiva</Button>
                    <Navbar.Toggle />
                </div>
                <Navbar.Collapse>
                    <MegaMenu.Dropdown toggle={<>Catálogos</>}>
                        <div className="w-40 p-3">
                            <ul className="">

                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/personas">Persona</a></li>
                                <hr></hr>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/proyecto">Proyecto</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/asistencia">Asistencia</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/nacionalidad">Nacionalidad</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/estadocivil">Estados Civil</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/puesto">Puesto</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/poliza">Poliza</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/banco">Banco</a></li>
                                <hr></hr>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/periodopago">Periodo de Pago</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/calendario">Calendario</a></li>
                                <hr></hr>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/datosempresa">Datos Empresa</a></li>
                            </ul>
                        </div>
                    </MegaMenu.Dropdown>
                    <MegaMenu.Dropdown toggle={<>Procesos</>}>
                        <div className="w-40 p-3">
                            <ul className="">
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300   "><a href="/procesos/empleados">Contratar Empleados</a></li>
                                <hr></hr>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/procesos/fijar_planilla">Fijas periodo planillas</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/procesos/planilla">Planilla Individual</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/procesos/deducciones">Registrar Deducciones</a></li>
                                <hr></hr>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/procesos/aplicar_planilla">Planilla Semanal</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/procesos/aplicar_planilla_mensual">Planilla Quincenal</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/procesos/aplicar_planilla_ccss">Planilla CCSS</a></li>
                                <hr></hr>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/procesos/liquidacion">Calculo de Terminaciones</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/procesos/ver_liquidaciones">Aprobar Terminaciones</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="#">....</a></li>
                            </ul>
                        </div>
                    </MegaMenu.Dropdown>
                    <MegaMenu.Dropdown toggle={<>Reportes</>}>
                        <div className="w-40 p-3">
                            <ul className="">
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/reportes/maestro">Maestro</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/reportes/salarios_mes">Libro Salarios CCSS</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/reportes/contrato">Contrato Trabajo</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/reportes/carta35">Articulo 35</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/reportes/asistencia">Asistencia x mes</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/reportes/asistencia_horas">Horas x mes</a></li>

                            </ul>

                        </div>
                    </MegaMenu.Dropdown>

                    <MegaMenu.Dropdown toggle={<>Configuración</>}>
                        <div className="w-48 p-3">
                            <ul>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/configuracion/variables">Variables del sistema</a></li>
                            </ul>
                        </div>
                    </MegaMenu.Dropdown>



                    <MegaMenu.Dropdown toggle={<>Seguridad</>}>
                        <div className="w-40 p-3">
                            <ul className="">
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/seguridad/usuarios">Usuarios</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="#">....</a></li>
                            </ul>
                        </div>
                    </MegaMenu.Dropdown>
                </Navbar.Collapse>
            </Navbar>
        </div>
    );
}
