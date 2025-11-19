import Link from "next/link";
import logo from '@/../public/images/logo.webp'
import Image from "next/image";

export default function close() {


    return (

        <div className="my-[10%] flex flex-col w-full md:w-1/4 m-auto bg-white bg-opacity-60  rounded-md border-solid border-2 border-green-700 p-4">


            <Image src={logo} width={200} height={200} alt="logo" className="mx-auto my-10" />



            <div className="flex flex-1  flex-col">
                <h1 className="text-center font-bold text-2xl">Su sesion ha expirado!</h1>
                <p className="text-center font-bold text-l">Vuelva a iniciar sesion para continuar: </p>
            </div>
            <br />
            <br />
            <Link className="text-center border rounded-sm bg-blue-600 text-white p-2 hover:bg-yellow-300" href="/login">Ir a Login!!!</Link>


        </div>



    )

}