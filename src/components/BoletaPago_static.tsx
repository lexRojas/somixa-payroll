/* eslint-disable @typescript-eslint/no-explicit-any */

import {
    Html,
    Head,
    Body,
    Container,
    Text,
} from "@react-email/components";

import prisma from "@/app/lib/prisma";
import { convertDateToDDMMYYYY, extraerFechaFromPrismaDate } from "@/scripts/tools";
import { PeriodoPago } from "@prisma/client";

type typePropsBoleta = {
    libroSalario: any
}
export default async function BoletaPago_static(props: typePropsBoleta) {

    const { libroSalario } = props


    let fechaInicio: Date = new Date()
    let fechaFinal: Date = new Date()
    let periodo: string = '00000'



    if (libroSalario!.empleado.unidad_pago == 1) { // empleado por semana 
        const periodoPagoActivo: PeriodoPago | null = await prisma.periodoPago.findFirst({
            where: { idperiodopago: libroSalario!.periodopago_idperiodopago }
        })

        periodo = periodoPagoActivo!.idperiodopago
        fechaInicio = extraerFechaFromPrismaDate(new Date(periodoPagoActivo!.fechainicio!))
        fechaFinal = extraerFechaFromPrismaDate(new Date(periodoPagoActivo!.fechafinal!))

    } else { //empleado mensual 


        const data = await prisma.calendario.groupBy({
            by: ["p_quincena"],
            _min: {
                fecha: true,
            },
            _max: {
                fecha: true,
            },
            where: {
                p_quincena: libroSalario!.periodopago_idperiodopago
            },
            orderBy: {
                _min: {
                    fecha: "asc",
                },
            },
        });

        const formattedData = data.map((item) => ({
            periodo: item.p_quincena,
            fecha_inicio: item._min.fecha!, // Formato YYYY-MM-DD
            fecha_final: item._max.fecha!, // Formato YYYY-MM-DD
        }));

        if (formattedData.length > 0) {

            periodo = libroSalario!.periodopago_idperiodopago
            fechaInicio = extraerFechaFromPrismaDate(new Date(formattedData[0].fecha_inicio))
            fechaFinal = extraerFechaFromPrismaDate(new Date(formattedData[0].fecha_final))
        }
    }







    const montoDeducciones = libroSalario!.monto_deducciones_prestamos + libroSalario!.monto_deducciones_ley

    return (
        <Html>
            <Head>
                <title>Boleta de Pago</title>
            </Head>
            <Body>
                <Container style={{ padding: "20px", backgroundColor: "#f3f4f6", borderRadius: "8px" }}>
                    <Text style={{ textAlign: "center", fontSize: "20px", fontWeight: "bold", color: "black" }}>
                        SOMIXA S.A. (Cédula Jurídica: 3-101-218224)
                    </Text>

                    <Text style={{ textAlign: "center", fontSize: "20px", fontWeight: "bold", color: "#1d4ed8" }}>
                        BOLETA DE PAGO
                    </Text>
                    <Text style={{ textAlign: "center", fontSize: "16px", color: "#1d4ed8" }}>
                        {`Periodo de pago: ${periodo} (${convertDateToDDMMYYYY(fechaInicio)} al ${convertDateToDDMMYYYY(fechaFinal)})`}
                    </Text>
                    <hr style={{ marginTop: "2px", marginBottom: "1px" }} />
                    <table>
                        <tbody>

                            <tr>
                                <td> <strong>Código:</strong></td>
                                <td>{libroSalario!.empleado.codigo_empleado}</td>
                            </tr>
                            <tr>
                                <td> <strong>Nombre:</strong></td>
                                <td>{libroSalario!.empleado.persona.nombre_completo}</td>
                            </tr>
                            <tr>
                                <td> <strong>Puesto:</strong></td>
                                <td>{libroSalario!.empleado.puesto.descripcion!.toUpperCase()}</td>
                            </tr>

                            <tr>
                                <td> <strong>Proyecto:</strong></td>
                                <td>{libroSalario!.empleado.proyecto.proyecto.toUpperCase()}</td>
                            </tr>
                        </tbody>
                    </table>
                    <hr style={{ marginTop: "2px", marginBottom: "1px" }} />
                    <h2 style={{ textAlign: "center", color: "green" }}>DETALLE DE INGRESOS</h2>
                    <hr style={{ marginTop: "1px", marginBottom: "2px" }} />
                    <table style={{ width: "100%" }}>
                        <thead style={{ fontWeight: "bold", textAlign: "center" }}>

                            <tr>
                                <th>Detalle de Ingresos</th>
                                <th>Cantidad</th>
                                <th>Monto</th>
                            </tr>

                        </thead>
                        <tbody>
                            <tr>
                                <td>Horas Ordinarias</td>
                                <td style={{ textAlign: "center" }}> {libroSalario!.horas_ordinarias.toLocaleString()}</td>
                                <td style={{ textAlign: "right" }}> {parseFloat(libroSalario!.monto_ordinario.toFixed(2)).toLocaleString()}</td>
                            </tr>
                            <tr>
                                <td>Horas extras</td>
                                <td style={{ textAlign: "center" }}> {libroSalario!.horas_extras.toLocaleString()}</td>
                                <td style={{ textAlign: "right" }}> {parseFloat(libroSalario!.monto_extras.toFixed(2)).toLocaleString()}</td>
                            </tr>

                            <tr>
                                <td>Horas dobles (Dom)</td>
                                <td style={{ textAlign: "center" }}> {libroSalario!.horas_dobles.toLocaleString()}</td>
                                <td style={{ textAlign: "right" }}> {parseFloat(libroSalario!.monto_dobles.toFixed(2)).toLocaleString()}</td>
                            </tr>

                            <tr>
                                <td>Horas triples (Extras Dom)</td>
                                <td style={{ textAlign: "center" }}> {libroSalario!.horas_triples.toLocaleString()}</td>
                                <td style={{ textAlign: "right" }}> {parseFloat(libroSalario!.monto_triple.toFixed(2)).toLocaleString()}</td>
                            </tr>

                            <tr>
                                <td>Horas feriados</td>
                                <td style={{ textAlign: "center" }}> {libroSalario!.horas_feriadosobl.toLocaleString()}</td>
                                <td style={{ textAlign: "right" }}> {parseFloat(libroSalario!.monto_feriadosobl.toFixed(2)).toLocaleString()}</td>
                            </tr>


                        </tbody>
                    </table>
                    <hr style={{ marginTop: "2px", marginBottom: "2px" }} />
                    <Text style={{ fontWeight: "bold", textAlign: "right" }}>Total Salario Bruto: {parseFloat(libroSalario!.monto_salario_bruto.toFixed(2)).toLocaleString()}</Text>

                    <hr style={{ marginTop: "2px", marginBottom: "1px" }} />
                    <h2 style={{ textAlign: "center", color: "red" }}>DETALLE DE DEDUCCIONES</h2>
                    <hr style={{ marginTop: "1px", marginBottom: "2px" }} />

                    <table style={{ width: "100%" }}>

                        <thead style={{ fontWeight: "bold", textAlign: "center" }}>

                            <tr>
                                <th>Motivo deduccion</th>
                                <th>Monto</th>
                            </tr>

                        </thead>
                        <tbody>

                            {libroSalario!.LibroDeducciones.map((deduccion: { descripcion: any; montoaplicado: number; }, idx: any) => (
                                <tr key={idx}>
                                    <td>{deduccion.descripcion}</td>
                                    <td style={{ textAlign: "right" }}>{parseFloat(deduccion.montoaplicado.toFixed(2)).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                    <hr style={{ marginTop: "2px", marginBottom: "2px" }} />
                    <Text style={{ fontWeight: "bold", textAlign: "right" }}>Total Deducciones: {parseFloat(montoDeducciones.toFixed(2)).toLocaleString()}</Text>


                    <div style={{ textAlign: "center", marginTop: "10px", fontWeight: "bold", border: "solid 1px black" }}>
                        <h1 style={{ fontSize: "1.3rem" }}>Salario Neto: {parseFloat(libroSalario!.monto_salario_neto.toFixed(2)).toLocaleString()}</h1>
                    </div>

                    <hr style={{ marginTop: "2px", marginBottom: "2px" }} />
                    <p>NOTA:</p>
                    <p>Verifique su información de pago, en caso de tener dudas o reclamos debe plantearle la inquietud a su supervisor inmediato. </p>
                </Container>
            </Body>
        </Html>
    );
}
