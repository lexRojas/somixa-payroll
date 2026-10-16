"use client";

import { Button, Spinner } from "flowbite-react";
import { useMemo, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  guardarConfiguracionAction,
} from "@/app/lib/actions/configuracionSistema";
import type {
  ConfiguracionSistemaDTO,
  ConfiguracionSistemaInput,
  HorarioSistema,
} from "@/modelos/configuracionSistema";
import { NOMBRES_DIAS } from "@/modelos/configuracionSistema";
import notify from "@/scripts/notify";
import {
  normalizarHorario,
  validarConfiguracionSistema,
} from "@/scripts/configuracionSistema";

type Props = {
  configuracionInicial: ConfiguracionSistemaDTO | null;
  historialInicial: ConfiguracionSistemaDTO[];
  errorInicial?: string;
};

function copiarInput(configuracion: ConfiguracionSistemaDTO): ConfiguracionSistemaInput {
  return {
    factorHorasExtras: configuracion.factorHorasExtras,
    factorHorasDobles: configuracion.factorHorasDobles,
    factorHorasTriples: configuracion.factorHorasTriples,
    horasFeriado: configuracion.horasFeriado,
    horarios: configuracion.horarios.map((horario) => ({ ...horario })),
  };
}

export default function VariablesSistemaForm({
  configuracionInicial,
  historialInicial,
  errorInicial,
}: Props) {
  const notificador = useMemo(() => new notify(), []);
  const [vigente, setVigente] = useState(configuracionInicial);
  const [historial, setHistorial] = useState(historialInicial);
  const [formulario, setFormulario] = useState<ConfiguracionSistemaInput | null>(
    configuracionInicial ? copiarInput(configuracionInicial) : null,
  );
  const [guardando, setGuardando] = useState(false);
  const [errores, setErrores] = useState<string[]>(errorInicial ? [errorInicial] : []);

  const cambiarNumero = (
    campo: "factorHorasExtras" | "factorHorasDobles" | "factorHorasTriples" | "horasFeriado",
    valor: string,
  ) => {
    setFormulario((actual) =>
      actual ? { ...actual, [campo]: Number(valor) } : actual,
    );
  };

  const cambiarHorario = (diaSemana: number, cambios: Partial<HorarioSistema>) => {
    setFormulario((actual) => {
      if (!actual) return actual;
      return {
        ...actual,
        horarios: actual.horarios.map((horario) => {
          if (horario.diaSemana !== diaSemana) return horario;
          return normalizarHorario({ ...horario, ...cambios });
        }),
      };
    });
  };

  const cancelar = () => {
    if (!vigente) return;
    setFormulario(copiarInput(vigente));
    setErrores([]);
  };

  const guardar = async () => {
    if (!formulario) return;

    const erroresValidacion = validarConfiguracionSistema(formulario);
    if (erroresValidacion.length > 0) {
      setErrores(erroresValidacion.map((error) => error.mensaje));
      notificador.showToastError("Revise los valores indicados.");
      return;
    }

    setGuardando(true);
    try {
      const resultado = await guardarConfiguracionAction(formulario);
      if (!resultado.ok) {
        setErrores(resultado.errores?.map((error) => error.mensaje) ?? [resultado.error]);
        notificador.showToastError(resultado.error);
        return;
      }

      setVigente(resultado.data);
      setFormulario(copiarInput(resultado.data));
      setHistorial((actual) => [resultado.data, ...actual]);
      setErrores([]);
      notificador.showToastSucces(`Versión ${resultado.data.numeroVersion} activada.`);
    } finally {
      setGuardando(false);
    }
  };

  if (!formulario || !vigente) {
    return (
      <section className="mx-auto mt-6 w-full max-w-4xl rounded-lg border border-red-300 bg-red-50 p-6">
        <h1 className="text-xl font-semibold text-red-800">Variables del sistema</h1>
        <p className="mt-3 text-red-700">
          {errorInicial ?? "Falta una configuración vigente y válida del sistema."}
        </p>
        <ToastContainer />
      </section>
    );
  }

  return (
    <section className="mx-auto my-6 w-full max-w-6xl space-y-6">
      <ToastContainer />
      <header className="rounded-lg border border-green-700 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-semibold text-blue-700">Variables del sistema</h1>
        <p className="mt-1 text-sm text-gray-600">
          Versión vigente {vigente.numeroVersion} · creada por {vigente.creadoPor} ·{" "}
          {new Date(vigente.fechaCreacion).toLocaleString("es-CR")}
        </p>
      </header>

      <div className="rounded-lg border bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Factores salariales</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {([
            ["factorHorasExtras", "Horas extras"],
            ["factorHorasDobles", "Horas dobles"],
            ["factorHorasTriples", "Horas triples"],
            ["horasFeriado", "Horas por feriado"],
          ] as const).map(([campo, etiqueta]) => (
            <label key={campo} className="text-sm font-medium text-gray-700">
              {etiqueta}
              <input
                className="mt-1 w-full rounded-lg border-gray-300"
                type="number"
                min={campo === "horasFeriado" ? 1 : 0.01}
                max={campo === "horasFeriado" ? 12 : 10}
                step="0.01"
                value={formulario[campo]}
                onChange={(evento) => cambiarNumero(campo, evento.target.value)}
              />
            </label>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Horario estándar semanal</h2>
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3">Día</th>
              <th className="p-3 text-center">Laborable</th>
              <th className="p-3">Entrada</th>
              <th className="p-3">Salida</th>
              <th className="p-3">Almuerzo (horas)</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5, 6, 0].map((diaSemana) => {
              const horario = formulario.horarios.find((item) => item.diaSemana === diaSemana)!;
              return (
                <tr key={diaSemana} className="border-t">
                  <td className="p-3 font-medium">{NOMBRES_DIAS[diaSemana]}</td>
                  <td className="p-3 text-center">
                    <input
                      type="checkbox"
                      checked={horario.laborable}
                      onChange={(evento) => cambiarHorario(diaSemana, { laborable: evento.target.checked })}
                    />
                  </td>
                  <td className="p-3">
                    <input
                      className="w-full rounded-lg border-gray-300 disabled:bg-gray-100"
                      type="time"
                      disabled={!horario.laborable}
                      value={horario.horaEntrada}
                      onChange={(evento) => cambiarHorario(diaSemana, { horaEntrada: evento.target.value })}
                    />
                  </td>
                  <td className="p-3">
                    <input
                      className="w-full rounded-lg border-gray-300 disabled:bg-gray-100"
                      type="time"
                      disabled={!horario.laborable}
                      value={horario.horaSalida}
                      onChange={(evento) => cambiarHorario(diaSemana, { horaSalida: evento.target.value })}
                    />
                  </td>
                  <td className="p-3">
                    <input
                      className="w-full rounded-lg border-gray-300 disabled:bg-gray-100"
                      type="number"
                      min="0"
                      step="0.01"
                      disabled={!horario.laborable}
                      value={horario.horasAlmuerzo}
                      onChange={(evento) => cambiarHorario(diaSemana, { horasAlmuerzo: Number(evento.target.value) })}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {errores.length > 0 && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800">
          <ul className="list-disc space-y-1 pl-5">
            {[...new Set(errores)].map((error) => <li key={error}>{error}</li>)}
          </ul>
        </div>
      )}

      <div className="flex justify-end gap-3">
        <Button color="gray" disabled={guardando} onClick={cancelar}>Cancelar cambios</Button>
        <Button disabled={guardando} onClick={guardar}>
          {guardando ? <><Spinner size="sm" className="mr-2" /> Guardando...</> : "Guardar nueva versión"}
        </Button>
      </div>

      <div className="rounded-lg border bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Historial de versiones</h2>
        <div className="space-y-3">
          {historial.map((version) => (
            <details key={version.versionId} className="rounded-lg border p-3">
              <summary className="cursor-pointer font-medium">
                Versión {version.numeroVersion} · {new Date(version.fechaCreacion).toLocaleString("es-CR")} · {version.creadoPor}
              </summary>
              <div className="mt-3 grid gap-2 text-sm md:grid-cols-4">
                <span>Extra: {version.factorHorasExtras}</span>
                <span>Doble: {version.factorHorasDobles}</span>
                <span>Triple: {version.factorHorasTriples}</span>
                <span>Feriado: {version.horasFeriado}</span>
              </div>
              <ul className="mt-3 grid gap-1 text-sm md:grid-cols-2">
                {[...version.horarios]
                  .sort((a, b) => (a.diaSemana || 7) - (b.diaSemana || 7))
                  .map((horario) => (
                    <li key={horario.diaSemana}>
                      {NOMBRES_DIAS[horario.diaSemana]}: {horario.laborable
                        ? `${horario.horaEntrada}–${horario.horaSalida}, almuerzo ${horario.horasAlmuerzo}`
                        : "No laborable"}
                    </li>
                  ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
