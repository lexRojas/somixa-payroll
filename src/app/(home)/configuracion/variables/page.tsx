import {
  listarHistorialConfiguracionAction,
  obtenerConfiguracionVigenteAction,
} from "@/app/lib/actions/configuracionSistema";
import VariablesSistemaForm from "./VariablesSistemaForm";

export default async function VariablesSistemaPage() {
  const [vigente, historial] = await Promise.all([
    obtenerConfiguracionVigenteAction(),
    listarHistorialConfiguracionAction(),
  ]);

  return (
    <VariablesSistemaForm
      configuracionInicial={vigente.ok ? vigente.data : null}
      historialInicial={historial.ok ? historial.data : []}
      errorInicial={!vigente.ok ? vigente.error : undefined}
    />
  );
}
