import { ChangeEvent } from "react";
import { TextInput, ToggleSwitch } from "flowbite-react";
import { salarios_type } from "@/controller/serverAction";

type FilaSalarioProps = {
    index: number;
    salario: salarios_type;
    disabled?: boolean;
    onAplicaChange: (e: ChangeEvent<HTMLInputElement>, index: number) => void;
    onAguinaldoChange: (index: number, value: boolean) => void;
    onSalarioChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>, index: number) => void;
};

// Fila de la grilla de los últimos 6 salarios de la pantalla de
// Terminaciones. Refactor sin cambio de comportamiento (DES-009).
export default function FilaSalario({
    index,
    salario,
    disabled = false,
    onAplicaChange,
    onAguinaldoChange,
    onSalarioChange,
}: FilaSalarioProps) {
    return (
        <div className=" flex flex-col gap-2 border-b pb-2 md:flex-row md:border-b-0  md:pb-0" >
            <div>
                <input
                    type="checkbox"
                    name="aplica"
                    id=""
                    onChange={(e) => onAplicaChange(e, index)}
                    checked={salario.aplica}
                />
            </div>
            <div className="flex flex-1 flex-row gap-2 items-center">
                <TextInput
                    placeholder={`Salario ${index + 1}`}
                    type="number"
                    value={salario.salario == 0 ? '' : salario.salario}
                    onChange={(e) => onSalarioChange(e, index)}
                    name="salario"
                    disabled={disabled}
                />
                <ToggleSwitch
                    label="Aplica Aguinaldo"
                    checked={salario.aplica_aguinaldo}
                    onChange={(value) => onAguinaldoChange(index, value)}
                    disabled={disabled}
                />
            </div>

            <div className="flex flex-1 flex-row gap-2 items-center">
                <TextInput
                    placeholder="Ult. día Lab"
                    type="number"
                    value={salario.last_day_work == 0 ? '' : salario.last_day_work}
                    onChange={(e) => onSalarioChange(e, index)}
                    name="last_day_work"
                    disabled={disabled} />
                <TextInput
                    className="w-24"
                    placeholder="Mes"
                    type="number"
                    value={salario.mes == 0 ? '' : salario.mes}
                    onChange={(e) => onSalarioChange(e, index)}
                    name="mes"
                    disabled={disabled} />

                <TextInput
                    className="w-24"
                    placeholder="Año"
                    type="number"
                    value={salario.year == 0 ? '' : salario.year}
                    onChange={(e) => onSalarioChange(e, index)}
                    name="year"
                    disabled={disabled} />
            </div>
        </div>
    );
}
