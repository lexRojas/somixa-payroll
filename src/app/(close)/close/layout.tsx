import type { Metadata } from "next";
import "@/app/globals.css";




export const metadata: Metadata = {
  title: "SOMIXA",
  description: "Control de Planillas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className=" antialiased" >
        <div className="container mx-auto min-h-full">
          <main className="container mx-auto  h-auto px-4  ">
            {children}
          </main>
        </div>
      </body >
    </html >
  );
}
