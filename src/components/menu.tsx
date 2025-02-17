"use client";

import { Button, MegaMenu, Navbar } from "flowbite-react";
import Image from "next/image";
import logo from "@/../public/images/logo.webp"
import { useRouter } from "next/navigation";




export function MenuBar() {

    const navegate = useRouter()

    const openPlanilla = () => {
        navegate.push("/procesos/planilla")
    }


    return (

        <div>
            <Navbar fluid rounded className="border-b-2" >
                <Navbar.Brand className="cursor-pointer" onClick={() => navegate.push("/")}>
                    <Image src={logo} className="mr-3 w-20 p-0" alt="Logo" />
                    <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Planillas SOMIXA</span>
                </Navbar.Brand>
                <div className="flex md:order-2">
                    <Button onClick={openPlanilla}>Ingresar Planilla</Button>
                    <Navbar.Toggle />
                </div>
                <Navbar.Collapse>
                    <MegaMenu.Dropdown toggle={<>Catálogos</>}>
                        <div className="w-40 p-3">
                            <ul className="">
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/personas">Personas</a></li>
                                <hr></hr>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/catalogos/asistencia">Asistencias</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="#">Nacionalidades</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="#">Estados Civiles</a></li>
                                <hr></hr>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="">Calendario</a></li>
                            </ul>
                        </div>
                    </MegaMenu.Dropdown>
                    <MegaMenu.Dropdown toggle={<>Procesos</>}>
                        <div className="w-40 p-3">
                            <ul className="">
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300   "><a href="/procesos/empleados">Contratar Empleados</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/procesos/fijar_planilla">Fijas periodo planillas</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/procesos/deducciones">Registrar Deducciones</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="/procesos/aplicar_planilla">Aplicar Planillas</a></li>
                                <li className="py-1 pl-1 hover:bg-opacity-50 hover:bg-gray-300"><a href="#">....</a></li>
                            </ul>
                        </div>
                    </MegaMenu.Dropdown>
                    <Navbar.Link href="#">Reportes</Navbar.Link>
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
