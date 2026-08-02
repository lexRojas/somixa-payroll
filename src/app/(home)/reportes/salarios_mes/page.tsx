"use client";

import { ChangeEvent, useEffect, useState } from "react";
import { Checkbox, HR, Table, TextInput } from "flowbite-react";

import {
  getSalariosAnuales,
  SalarioAnualEmpleado,
} from "./salarios";

import useInactivityLogout from "@/app/lib/hooks";

export default function MaestroPage() {
  useInactivityLogout();

  const [año, setAño] = useState(new Date().getFullYear());
  const [showActivos, setShowActivos] = useState(true);

  const handleChangeAño = (e: ChangeEvent<HTMLInputElement>) => {
    setAño(Number(e.target.value));
  };

  return (
    <div className="p-8">
      <h1 className="mb-4 text-2xl font-bold">
        Reporte anual de salarios por empleado
      </h1>

      <div className="flex flex-col gap-4 md:w-1/2 md:flex-row">
        <div className="flex flex-col">
          <label htmlFor="año">Indique el año:</label>

          <TextInput
            id="año"
            name="año"
            type="number"
            min={1900}
            max={2100}
            placeholder="Año"
            onChange={handleChangeAño}
            value={año}
          />
        </div>

        <div className="flex items-end pb-2">
          <label className="flex cursor-pointer select-none items-center gap-2">
            <Checkbox
              checked={showActivos}
              onChange={(event) => setShowActivos(event.target.checked)}
            />

            <span className="text-sm">
              {showActivos
                ? "Mostrar empleados activos"
                : "Mostrar empleados inactivos"}
            </span>
          </label>
        </div>
      </div>

      <HR />

      <SalariosEmpleadosTable
        año={año}
        activos={showActivos}
      />
    </div>
  );
}

type SalariosEmpleadosTableProps = {
  año: number;
  activos: boolean;
};

const meses = [
  { key: "salario_mes_1", nombre: "Enero" },
  { key: "salario_mes_2", nombre: "Febrero" },
  { key: "salario_mes_3", nombre: "Marzo" },
  { key: "salario_mes_4", nombre: "Abril" },
  { key: "salario_mes_5", nombre: "Mayo" },
  { key: "salario_mes_6", nombre: "Junio" },
  { key: "salario_mes_7", nombre: "Julio" },
  { key: "salario_mes_8", nombre: "Agosto" },
  { key: "salario_mes_9", nombre: "Septiembre" },
  { key: "salario_mes_10", nombre: "Octubre" },
  { key: "salario_mes_11", nombre: "Noviembre" },
  { key: "salario_mes_12", nombre: "Diciembre" },
] as const satisfies ReadonlyArray<{
  key: keyof SalarioAnualEmpleado;
  nombre: string;
}>;

function SalariosEmpleadosTable({
  año,
  activos,
}: SalariosEmpleadosTableProps) {
  const [data, setData] = useState<SalarioAnualEmpleado[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    let componenteActivo = true;

    const loadData = async () => {
      try {
        setLoading(true);
        setError("");
        setCurrentPage(1);

        const response = await getSalariosAnuales(año, activos);

        if (!componenteActivo) {
          return;
        }

        if (response.successful) {
          setData(response.data);
        } else {
          setData([]);
          setError(response.error);
        }
      } catch (error) {
        if (!componenteActivo) {
          return;
        }

        console.error(error);
        setData([]);
        setError("No fue posible cargar los salarios.");
      } finally {
        if (componenteActivo) {
          setLoading(false);
        }
      }
    };

    if (Number.isInteger(año) && año >= 1900 && año <= 2100) {
      loadData();
    } else {
      setData([]);
      setLoading(false);
      setError("Indique un año válido.");
    }

    return () => {
      componenteActivo = false;
    };
  }, [año, activos]);

  const totalPages = Math.max(
    1,
    Math.ceil(data.length / itemsPerPage),
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentItems = data.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  const formatCurrency = (value: number | string | null | undefined) => {
    const amount = Number(value ?? 0);

    return new Intl.NumberFormat("es-CR", {
      style: "currency",
      currency: "CRC",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number.isFinite(amount) ? amount : 0);
  };

  if (loading) {
    return <div>Cargando salarios...</div>;
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">
        {error}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="rounded-lg border bg-gray-50 p-4 text-gray-600">
        No se encontraron salarios para los empleados{" "}
        {activos ? "activos" : "inactivos"} en el año {año}.
      </div>
    );
  }

  return (
    <>
      <div className="mb-3 flex justify-between text-sm">
        <span>
          Empleados: <strong>{data.length}</strong>
        </span>

        <span>
          Estado:{" "}
          <strong>{activos ? "Activos" : "Inactivos"}</strong>
        </span>
      </div>

      {/* Tabla para computadoras */}
      <div className="hidden overflow-x-auto md:block">
        <Table striped className="min-w-max text-xs">
          <Table.Head>
            <Table.HeadCell className="sticky left-0 z-20 bg-gray-100">
              ID
            </Table.HeadCell>

            <Table.HeadCell className="sticky left-[60px] z-20 bg-gray-100">
              Cédula
            </Table.HeadCell>

            <Table.HeadCell className="sticky left-[170px] z-20 min-w-[220px] bg-gray-100">
              Nombre
            </Table.HeadCell>

            {meses.map((mes) => (
              <Table.HeadCell
                key={mes.key}
                className="min-w-[120px] text-right"
              >
                {mes.nombre}
              </Table.HeadCell>
            ))}

            <Table.HeadCell className="min-w-[140px] bg-blue-100 text-right">
              Total anual
            </Table.HeadCell>
          </Table.Head>

          <Table.Body>
            {currentItems.map((empleado) => (
              <Table.Row
                key={empleado.idempleado}
                className="bg-white"
              >
                <Table.Cell className="sticky left-0 z-10 bg-white font-medium">
                  {empleado.idempleado}
                </Table.Cell>

                <Table.Cell className="sticky left-[60px] z-10 bg-white">
                  {empleado.cedula}
                </Table.Cell>

                <Table.Cell className="sticky left-[170px] z-10 bg-white">
                  {empleado.nombre_completo}
                </Table.Cell>

                {meses.map((mes) => (
                  <Table.Cell
                    key={mes.key}
                    className="whitespace-nowrap text-right"
                  >
                    {formatCurrency(empleado[mes.key])}
                  </Table.Cell>
                ))}

                <Table.Cell className="whitespace-nowrap bg-blue-50 text-right font-bold">
                  {formatCurrency(empleado.total_salarios)}
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </div>

      {/* Tabla para dispositivos móviles */}
      <div className="space-y-4 md:hidden">
        {currentItems.map((empleado) => (
          <div
            key={empleado.idempleado}
            className="rounded-lg border bg-white p-4 shadow-sm"
          >
            <div className="mb-3 border-b pb-2">
              <p className="font-bold">
                {empleado.nombre_completo}
              </p>

              <p className="text-sm text-gray-600">
                Cédula: {empleado.cedula}
              </p>

              <p className="text-sm text-gray-600">
                ID empleado: {empleado.idempleado}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              {meses.map((mes) => (
                <div
                  key={mes.key}
                  className="flex flex-col rounded bg-gray-50 p-2"
                >
                  <span className="text-gray-500">
                    {mes.nombre}
                  </span>

                  <span className="font-medium">
                    {formatCurrency(empleado[mes.key])}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex justify-between rounded bg-blue-50 p-3">
              <span className="font-bold">Total anual</span>

              <span className="font-bold">
                {formatCurrency(empleado.total_salarios)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Paginador */}
      <div className="mt-4 flex items-center justify-center gap-2">
        <button
          type="button"
          className="rounded border px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() =>
            setCurrentPage((prev) => Math.max(prev - 1, 1))
          }
          disabled={currentPage === 1}
        >
          Anterior
        </button>

        <span>
          Página {currentPage} de {totalPages}
        </span>

        <button
          type="button"
          className="rounded border px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() =>
            setCurrentPage((prev) =>
              Math.min(prev + 1, totalPages),
            )
          }
          disabled={currentPage === totalPages}
        >
          Siguiente
        </button>
      </div>
    </>
  );
}