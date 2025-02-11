import { Button, Modal, Table, TextInput } from "flowbite-react"
import { ChangeEvent, useEffect, useState } from "react"
import check from '@/../public/images/check.webp'
import Image from "next/image";
import { Vista_Empleados } from "@/modelos/modelos";

type ModalPersonasProps = {
    onClose: () => void;
    resolveSelection: (persona: Vista_Empleados) => void;
    show: boolean;
};


function ModalPersonasContratadas(props: ModalPersonasProps) {

    const { onClose, resolveSelection, show } = props

    const [data, setData] = useState<Vista_Empleados[]>([])
    const [filter, setFilter] = useState<Vista_Empleados[]>([])

    const [formData, setformData] = useState({
        key_filter: '',
        descripcion_filter: ''
    })


    const handleChanges = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const updateFormData = { ...formData, [name]: value };

        setformData(updateFormData)


        const filter = data.filter((value) => {

            const key_validation = updateFormData.key_filter
                ? value.idpersona.toString()
                    .toLowerCase()
                    .includes(formData.key_filter.toLowerCase())
                : true;

            const descripcion_validation = updateFormData.descripcion_filter
                ? value.nombre_completo!
                    .toLowerCase()
                    .includes(updateFormData.descripcion_filter.toLowerCase())
                : true;

            return key_validation && descripcion_validation;
        });

        setFilter(filter);
    };

    useEffect(() => {

        const getData = async () => {
            const response = await fetch('/api/vista_empleados');
            const data: Vista_Empleados[] = await response.json();

            setData(data)
            setFilter(data)

        }

        getData();

        return () => {

        }
    }, [])

    if (!show) {
        return null;
    }

    return (
        <Modal show={show} onClose={onClose}>
            <Modal.Header>Lista de personas (Disponibles)</Modal.Header>
            <Modal.Body>

                <div className="flex py-3 gap-1">
                    <TextInput
                        className="w-[40%]"
                        name="key_filter"
                        type="text"
                        placeholder="Buscar x Código"
                        value={formData.key_filter}
                        onChange={handleChanges}
                    />

                    <TextInput
                        className="w-[60%]"
                        name="descripcion_filter"
                        type="text"
                        placeholder="Buscar x Nombre"
                        value={formData.descripcion_filter}
                        onChange={handleChanges}
                    />
                </div>


                <Table hoverable>
                    <Table.Head>
                        <Table.HeadCell>Código</Table.HeadCell>
                        <Table.HeadCell>Nombre</Table.HeadCell>
                        <Table.HeadCell>Seleccionar</Table.HeadCell>
                    </Table.Head>

                    <Table.Body className="divide-y">

                        {filter.map((value) => (
                            <Table.Row
                                key={value.idpersona}
                                className="bg-white dark:border-gray-700 dark:bg-gray-800"

                            >
                                <Table.Cell>{value.codigo_empleado}</Table.Cell>
                                <Table.Cell>{value.nombre_completo}</Table.Cell>
                                <Table.Cell onClick={() => resolveSelection(value)} className="flex justify-center cursor-pointer"> <Image src={check} alt="check" width={20} /> </Table.Cell>
                            </Table.Row>
                        ))}

                    </Table.Body>
                </Table>

            </Modal.Body>
            <Modal.Footer className="justify-center">
                <Button color="gray" onClick={onClose}>
                    Cancelar
                </Button>
            </Modal.Footer>
        </Modal>

    )
}
export default ModalPersonasContratadas