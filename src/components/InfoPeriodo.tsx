import prisma from "@/app/lib/prisma";
import SelectorPeriodo from "@/components/SelectorPeriodo";

export default async function InfoPeriodo() {
  const periodos = await prisma.periodoPago.findMany({
    orderBy: { fechainicio: "asc" },
  });

  const periodoActivo = periodos.find((periodo) => periodo.abierto) ?? null;

  return (
    <SelectorPeriodo
      periodos={periodos}
      periodoActivoId={periodoActivo?.idperiodopago ?? null}
    />
  );
}
