import Link from "next/link";

export default function close() {


    return (

        <div className="mx-auto max-w-md border-2 p-5 text-xl mt-10 border-green-950 rounded-lg text-center ">

            <h1>Su sesion ha expirado!</h1>
            <p>Vuelva a iniciar sesion para continuar: </p>
            <Link  href="/login">Ir a Login!!!</Link>


        </div>



    )

}