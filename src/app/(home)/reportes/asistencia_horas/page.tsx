"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { Table, Checkbox, TextInput, HR } from "flowbite-react";

import {
  getHorasLaboradas,
  getPeriodosPago,
  PeriodoPagoFiltro,
  RegistroHoras,
} from "./asistencia_horas_filtros";
import { obtenerDiaSemana } from "@/scripts/tools";
import useInactivityLogout from "@/app/lib/hooks";

export default function MaestroPage() {
  useInactivityLogout();

  const [formData, setFormData] = useState({
    mes: new Date().getMonth() + 1,
    año: new Date().getFullYear(),
    periodoPago: "",
    fechaInicio: "",
    fechaFinal: "",
  });

  const [periodosPago, setPeriodosPago] = useState<PeriodoPagoFiltro[]>([]);

  useEffect(() => {
    const cargarPeriodos = async () => {
      const periodos = await getPeriodosPago();
      setPeriodosPago(periodos);
    };

    cargarPeriodos();
  }, []);

  const handleNumberChanges = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: Number(value),
    }));
  };

  const handleFechaChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // Si el usuario cambia manualmente las fechas, deja de forzarse un periodo.
      periodoPago: "",
    }));
  };

  const handlePeriodoChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const periodoPago = e.target.value;
    const periodo = periodosPago.find(
      (item) => item.idperiodopago === periodoPago
    );

    setFormData((prev) => ({
      ...prev,
      periodoPago,
      fechaInicio: periodo?.fechainicio ?? "",
      fechaFinal: periodo?.fechafinal ?? "",
    }));
  };

  const limpiarFiltrosAdicionales = () => {
    setFormData((prev) => ({
      ...prev,
      periodoPago: "",
      fechaInicio: "",
      fechaFinal: "",
    }));
  };

  const fechasInvalidas =
    formData.fechaInicio !== "" &&
    formData.fechaFinal !== "" &&
    formData.fechaInicio > formData.fechaFinal;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">
        Reporte de Horas Laboradas - Filtros de Planilla
      </h1>

      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex flex-col">
          <label htmlFor="mes">Indique el mes:</label>
          <TextInput
            name="mes"
            type="number"
            min={1}
            max={12}
            placeholder="Mes"
            onChange={handleNumberChanges}
            value={formData.mes}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="año">Indique el año:</label>
          <TextInput
            name="año"
            type="number"
            placeholder="Año"
            onChange={handleNumberChanges}
            value={formData.año}
          />
        </div>

        <div className="flex flex-col min-w-56">
          <label htmlFor="periodoPago">Periodo de pago:</label>
          <select
            id="periodoPago"
            name="periodoPago"
            value={formData.periodoPago}
            onChange={handlePeriodoChange}
            className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900"
          >
            <option value="">Todos los periodos</option>
            {periodosPago.map((periodo) => (
              <option
                key={periodo.idperiodopago}
                value={periodo.idperiodopago}
              >
                {periodo.idperiodopago} - {periodo.fechainicio} a {periodo.fechafinal}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label htmlFor="fechaInicio">Fecha inicio:</label>
          <TextInput
            id="fechaInicio"
            name="fechaInicio"
            type="date"
            value={formData.fechaInicio}
            onChange={handleFechaChange}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="fechaFinal">Fecha final:</label>
          <TextInput
            id="fechaFinal"
            name="fechaFinal"
            type="date"
            value={formData.fechaFinal}
            onChange={handleFechaChange}
          />
        </div>

        <button
          type="button"
          onClick={limpiarFiltrosAdicionales}
          className="px-3 py-2 border rounded-lg text-sm hover:bg-gray-100"
        >
          Limpiar periodo / fechas
        </button>
      </div>

      {fechasInvalidas && (
        <div className="mt-2 text-sm text-red-600">
          La fecha inicial no puede ser posterior a la fecha final.
        </div>
      )}

      <HR />

      {!fechasInvalidas && (
        <HorasLaboradasEmpleadosTable
          mes={formData.mes}
          año={formData.año}
          periodoPago={formData.periodoPago}
          fechaInicio={formData.fechaInicio}
          fechaFinal={formData.fechaFinal}
        />
      )}
    </div>
  );
}

type HorasLaboradasEmpleadosTableProps = {
  mes: number;
  año: number;
  periodoPago: string;
  fechaInicio: string;
  fechaFinal: string;
};

type DiaKey = `d${
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20
  | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31}`;

function HorasLaboradasEmpleadosTable(
  props: HorasLaboradasEmpleadosTableProps
) {
  const { mes, año, periodoPago, fechaInicio, fechaFinal } = props;

  const [data, setData] = useState<RegistroHoras[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [showActivos, setShowActivos] = useState(true);
  const itemsPerPage = 10;

  const diasEnMes = new Date(año, mes, 0).getDate();

  // Solo visualiza los días comprendidos entre fechaInicio y fechaFinal.
  // Si cualquiera está vacío, ese extremo no limita las columnas.
  const diasDelMes = useMemo(() => {
    const dias = Array.from({ length: diasEnMes }, (_, i) => i + 1);

    return dias.filter((dia) => {
      const fechaDia = `${año}-${String(mes).padStart(2, "0")}-${String(
        dia
      ).padStart(2, "0")}`;

      if (fechaInicio !== "" && fechaDia < fechaInicio) return false;
      if (fechaFinal !== "" && fechaDia > fechaFinal) return false;

      return true;
    });
  }, [año, mes, diasEnMes, fechaInicio, fechaFinal]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setCurrentPage(1);

      const response = await getHorasLaboradas(
        mes,
        año,
        periodoPago,
        fechaInicio,
        fechaFinal
      );

      if (response.succesfull) {
        setData(response.data);
      } else {
        setData([]);
        console.error(response.error);
      }

      setLoading(false);
    };

    if (mes >= 1 && mes <= 12 && año > 0) {
      loadData();
    }
  }, [mes, año, periodoPago, fechaInicio, fechaFinal]);

  const empleadosFiltrados = useMemo(() => {
    if (!showActivos) return data;
    return data.filter((emp) => emp.activo);
  }, [data, showActivos]);

  const totalPages = Math.max(
    1,
    Math.ceil(empleadosFiltrados.length / itemsPerPage)
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = empleadosFiltrados.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const formatHoras = (value: number | null | undefined) => {
    const horas = Number(value ?? 0);
    return Number.isInteger(horas) ? horas.toString() : horas.toFixed(2);
  };

  if (loading) return <div>Cargando...</div>;

  return (
    <>
      <div className="flex justify-end mb-2">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <Checkbox
            checked={showActivos}
            onChange={() => setShowActivos((prev) => !prev)}
            className="accent-green-600"
          />
          <span className="text-sm">Empleados Activos</span>
        </label>
      </div>

      <div className="hidden md:block text-xs overflow-x-auto">
        <Table striped className="text-xs min-w-max">
          <Table.Head>
            <Table.HeadCell className="p-1">Código</Table.HeadCell>
            <Table.HeadCell>Nombre</Table.HeadCell>
            <Table.HeadCell className="p-1">F.Ingreso</Table.HeadCell>
            <Table.HeadCell className="p-1">F.Salida</Table.HeadCell>

            {diasDelMes.map((d) => {
              const dw = obtenerDiaSemana(d, mes, año);

              return (
                <Table.HeadCell
                  key={d}
                  className={`p-1 text-center ${
                    dw === 0 ? "bg-red-500 text-white" : ""
                  }`}
                >
                  {d}
                </Table.HeadCell>
              );
            })}

            <Table.HeadCell className="p-1 text-center font-bold">
              Total Horas
            </Table.HeadCell>
          </Table.Head>

          <Table.Body>
            {currentItems.map((emp) => (
              <Table.Row key={emp.empleado_idempleado}>
                <Table.Cell className="p-1">
                  {emp.codigo_empleado}
                </Table.Cell>
                <Table.Cell>{emp.nombre_completo}</Table.Cell>
                <Table.Cell className="p-1">{emp.fecha_ingreso}</Table.Cell>
                <Table.Cell className="p-1">
                  {emp.fecha_salida ?? ""}
                </Table.Cell>

                {diasDelMes.map((d) => {
                  const key = `d${d}` as DiaKey;
                  const value = Number(emp[key] ?? 0);

                  return (
                    <Table.Cell
                      key={d}
                      className={`p-1 text-center ${
                        value > 0 ? "bg-green-100" : ""
                      }`}
                    >
                      {formatHoras(value)}
                    </Table.Cell>
                  );
                })}

                <Table.Cell className="p-1 text-center font-bold bg-blue-50">
                  {formatHoras(emp.total_horas)}
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </div>

      <div className="md:hidden text-xs overflow-x-auto">
        <Table striped className="text-xs">
          <Table.Head>
            <Table.HeadCell className="p-1">Código</Table.HeadCell>
            <Table.HeadCell>Nombre</Table.HeadCell>
            <Table.HeadCell className="p-1">Total Horas</Table.HeadCell>
          </Table.Head>

          <Table.Body>
            {currentItems.map((emp) => (
              <Table.Row key={emp.empleado_idempleado}>
                <Table.Cell className="p-1">
                  {emp.codigo_empleado}
                </Table.Cell>
                <Table.Cell>{emp.nombre_completo}</Table.Cell>
                <Table.Cell className="p-1 font-bold">
                  {formatHoras(emp.total_horas)}
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </div>

      {empleadosFiltrados.length === 0 && (
        <div className="text-center py-4 text-gray-500">
          No hay registros para los filtros seleccionados.
        </div>
      )}

      <div className="flex justify-center items-center gap-2 mt-4">
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Anterior
        </button>

        <span>
          Página {currentPage} de {totalPages}
        </span>

        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
        >
          Siguiente
        </button>
      </div>
    </>
  );
}
