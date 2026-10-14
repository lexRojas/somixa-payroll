"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PeriodoPago } from "@prisma/client";
import { activarPeriodo } from "@/app/lib/actions/periodoPago";
import { getFormateDate } from "@/scripts/tools";

type SelectorPeriodoProps = {
  periodos: PeriodoPago[];
  periodoActivoId: string | null;
};

const formatFecha = (fecha: string): string =>
  getFormateDate(fecha).replaceAll("-", "/");

export default function SelectorPeriodo({
  periodos,
  periodoActivoId,
}: SelectorPeriodoProps) {
  const router = useRouter();
  const [seleccion, setSeleccion] = useState<string>(periodoActivoId ?? "");
  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = async (nuevoValor: string) => {
    const valorAnterior = seleccion;

    if (!nuevoValor || nuevoValor === periodoActivoId) {
      return;
    }

    setProcesando(true);
    setError(null);

    const resultado = await activarPeriodo(nuevoValor);

    if (resultado.ok) {
      setSeleccion(nuevoValor);
      router.refresh();
    } else {
      setSeleccion(valorAnterior);
      setError("No fue posible cambiar el periodo activo");
    }

    setProcesando(false);
  };

  return (
    <div className="border flex flex-col ml-4 mb-4 shadow-lg p-4">
      <label
        htmlFor="selector-periodo"
        className="text-red-950 font-semibold text-xl"
      >
        PERIODO ACTIVO
      </label>
      <select
        id="selector-periodo"
        className="text-blue-950 font-medium text-lg border p-1 mt-1"
        value={seleccion}
        disabled={procesando}
        onChange={(evento) => handleChange(evento.target.value)}
      >
        <option value="">Seleccione un periodo</option>
        {periodos.map((periodo) => (
          <option
            key={periodo.idperiodopago}
            value={periodo.idperiodopago}
          >{`${periodo.idperiodopago} - ${formatFecha(periodo.fechainicio)} al ${formatFecha(periodo.fechafinal)}`}</option>
        ))}
      </select>
      {procesando && (
        <p className="text-blue-950 font-medium text-sm mt-1">
          Cambiando periodo...
        </p>
      )}
      {error && (
        <p role="alert" className="text-red-700 font-medium text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  );
}
