import type { Metadata } from "next";
import "@/app/globals.css";




import Footer from "@/components/Footer";
import { MenuBar } from "@/components/menu";
import InfoPeriodo from "@/components/InfoPeriodo";






export const metadata: Metadata = {
  title: "SOMIXA 2.0",
  description: "Control de Planillas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  return (
    <html lang="es">
      <body className=" antialiased  min-h-screen flex flex-col"  >
        <div className=" container  lg:w-[80%] mx-auto  flex flex-col min-h-screen">
          <header>
            <MenuBar />
          </header>
          <main className="flex flex-grow flex-col container">
            {children}
          </main>
          <footer className="flex flex-wrap ">


            <InfoPeriodo />
            <Footer />


          </footer >
        </div>
      </body >
    </html >
  );
}
