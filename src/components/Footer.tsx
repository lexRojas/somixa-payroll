


import { Roboto_Condensed } from 'next/font/google';

import "@/app/globals.css"



const roboto_condensed = Roboto_Condensed({
    weight: '400',
    subsets: ['latin'],
    style: 'normal'

})
export default function Footer() {

    return (
        <div className="flex flex-col sm:flex-row flex-shrink items-center  sm:gap-4 mb-2 bg-teal-900 shadow-lg w-full justify-center p-1">
            <p className={`${roboto_condensed.className} text-white text-xl`} >SOMIXA S.A. Eficiencia y Calidad </p>
            <p className={`${roboto_condensed.className} text-white text-xs sm:text-xl`} >(Cédula Jurídica: 3-101-218224)</p>
        </div>

    )
}