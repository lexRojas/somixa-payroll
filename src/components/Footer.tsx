import Image from "next/image"


import whatsap from "@/../public/whatsapp.webp"
import instagram from "@/../public/instagram.webp"
import facebook from '@/../public/facebook.webp'

import { Roboto_Condensed } from 'next/font/google';
import Link from "next/link";

import "@/app/globals.css"



const roboto_condensed = Roboto_Condensed({
    weight: '400',
    subsets: ['latin'],
    style: 'normal'

})
export default function Footer() {

    return (
        <div className="flex flex-shrink items-center  gap-4 mb-2 bg-red-900 shadow-lg w-full justify-center p-1">
            <Link href="https://chat.whatsapp.com/GMgzrj4qqxt5HqGhopgIcX">
                <div className="flex flex-shrink items-center gap-4">
                    <Image className="img-luminosa" alt="Whatsap" src={whatsap} style={{ width: 'clamp(10px,25px,25px)' }} ></Image>
                    <span className={`${roboto_condensed.className} text-white hover:text-blue-800`} style={{ fontSize: 'clamp(0.2rem, 1.2vw, 2rem)' }}> Whatsapp </span>
                </div>
            </Link>
            <Link href="https://www.facebook.com/profile.php?id=61567060264769">
                <div className="flex items-center gap-4">
                    <Image className="img-luminosa" alt="Whatsap" src={facebook} style={{ width: 'clamp(10px,25px,25px)' }} ></Image>
                    <span className={`${roboto_condensed.className} text-white hover:text-blue-800`} style={{ fontSize: 'clamp(0.2rem, 1.2vw, 2rem)' }}> Facebook </span>
                </div>
            </Link>
            <Link href="https://www.instagram.com/burbujas.cariari/?igsh=ZnBhYzhobjc4OXFx">
                <div className="flex items-center gap-4">
                    <Image className="img-luminosa" alt="Whatsapp" src={instagram} style={{ width: 'clamp(10px,25px,25px)' }} ></Image>
                    <span className={`${roboto_condensed.className} text-white hover:text-blue-800`} style={{ fontSize: 'clamp(0.2rem, 1.2vw, 2rem)' }} > Instagram </span>
                </div>
            </Link>
        </div>

    )
}