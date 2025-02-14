


import { Roboto_Condensed } from 'next/font/google';

import "@/app/globals.css"



const roboto_condensed = Roboto_Condensed({
    weight: '400',
    subsets: ['latin'],
    style: 'normal'

})
export default function Footer() {

    return (
        <div className="flex flex-shrink items-center  gap-4 mb-2 bg-teal-900 shadow-lg w-full justify-center p-1">
            <p className={`${roboto_condensed.className} text-white text-xl`} >SOMIXA S.A. Eficiencia y Calidad  (Cédula Jurídica: 3-101-218224) </p>
        </div>

    )
}