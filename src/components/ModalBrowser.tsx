'use client'

import { customThemeTableHead, customThemePagination } from "@/scripts/themes"
import { TextInput, Select, Flowbite, Table, Pagination, Checkbox, Modal, Button } from "flowbite-react"
import { ChangeEvent, useState, useEffect } from "react"
import { dateFromISOString, } from "@/scripts/tools"
import { MdAdsClick } from "react-icons/md"



type ModalBrowserProps<T extends Record<string, unknown>> = {
    data: T[]
    fields: { field: string; label: string, defaultfilter: boolean }[];
    itemsPerPage: number;
    handleSelection: (item: T, idx?: number) => void,
    onClose: () => void;
    show: boolean;
}

export default function ModalBrowser<T extends Record<string, unknown>>(props: ModalBrowserProps<T>) {

    const { data, fields, itemsPerPage, handleSelection, onClose, show } = props

    console.log(data, fields)

    const [currentPage, setCurrentPage] = useState(1);
    const [filteredData, setFilteredData] = useState<T[]>(data); // Estado para datos filtrados

    const [dataForm, setDataForm] = useState({
        selectorField: fields.filter(field => field.defaultfilter)[0]?.field || "", // Asegura que haya un valor inicial
        filterText: ''
    });

    // **Efecto para actualizar los datos filtrados cuando cambia el filtro**
    useEffect(() => {
        const { selectorField, filterText } = dataForm;

        if (!filterText) {
            setFilteredData(data); // Si no hay filtro, usa los datos originales
            return;
        }

        const filtered = data.filter(item =>
            item[selectorField]?.toString().toLowerCase().includes(filterText.toLowerCase())
        );

        setFilteredData(filtered);
        setCurrentPage(1); // Resetear paginación al filtrar
    }, [dataForm.filterText, dataForm.selectorField, data]);

    // **Calcular los datos a mostrar en la página actual**
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentData = filteredData.slice(indexOfFirstItem, indexOfLastItem);
    console.log(currentData)

    // **Calcular el número total de páginas**
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    // **Manejador de cambios en los filtros**
    const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setDataForm(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const isValidDate = (value: unknown): value is Date => {
        return value instanceof Date && !isNaN(value.getTime());
    };
    if (!show) {
        return;
    }

    return (
        <Modal show={show} onClose={onClose}>
            <Modal.Header>Seleccione de la lista.</Modal.Header>
            <Modal.Body>
                <div>
                    {/* FILTROS */}
                    <div className="flex flex-row text-xs gap-2 p-3">
                        <div>
                            <p>Buscar valor:</p>
                            <TextInput
                                name="filterText"
                                placeholder="Valor del filtro"
                                value={dataForm.filterText}
                                onChange={handleChanges}
                            />
                        </div>
                        <div>
                            <p>Tipo de búsqueda:</p>
                            <Select
                                name="selectorField"
                                value={dataForm.selectorField}
                                onChange={handleChanges}
                            >
                                {fields.map((item, idx) => (
                                    <option key={idx} value={item.field}>
                                        {item.label}
                                    </option>
                                ))}
                            </Select>
                        </div>
                    </div>

                    {/* TABLA */}
                    <div className="overflow-x-auto p-3">
                        <Flowbite theme={{ theme: customThemeTableHead }}>
                            <Table hoverable striped>
                                <Table.Head className="bg-slate-700">
                                    {fields.map((field, idx) => (
                                        <Table.HeadCell className="text-center" key={idx}>{field.label}</Table.HeadCell>
                                    ))}
                                    <Table.HeadCell>Acciones</Table.HeadCell>
                                </Table.Head>
                                <Table.Body className="divide-y">
                                    {currentData.map((value, index) => (
                                        <Table.Row key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                                            {fields.map((field, idx) => {
                                                const cellValue = value[field.field] as Date | string | boolean | number;
                                                let esFecha = false
                                                let cellDate = new Date()

                                                try {
                                                    cellDate = new Date(cellValue.toString())
                                                    esFecha = isValidDate(cellDate)

                                                } catch {
                                                    esFecha = false
                                                }

                                                if (esFecha) {

                                                    return (
                                                        <Table.Cell key={idx}>
                                                            {dateFromISOString(cellDate.toISOString().split("T")[0]).toLocaleDateString()}

                                                        </Table.Cell>
                                                    );
                                                } else {

                                                    return (
                                                        <Table.Cell key={idx}>
                                                            {typeof cellValue === "string" && cellValue}
                                                            {typeof cellValue === "boolean" && <div className="flex justify-center">
                                                                <Checkbox readOnly disabled checked={cellValue} />
                                                            </div>}
                                                            {typeof cellValue === "number" && Number.parseInt(cellValue.toString()).toLocaleString()}

                                                        </Table.Cell>
                                                    );
                                                }
                                            }



                                            )}
                                            <Table.Cell className="flex justify-center">
                                                <div onClick={() => handleSelection(value)} className="flex justify-center cursor-pointer"> <MdAdsClick />  </div>
                                            </Table.Cell>
                                        </Table.Row>
                                    ))}
                                </Table.Body>
                            </Table>
                        </Flowbite>
                    </div>

                    {/* PAGINACIÓN */}
                    <div className="flex flex-col sm:flex-row justify-center p-2">
                        <Flowbite theme={{ theme: customThemePagination }}>
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                                showIcons
                            />
                        </Flowbite>
                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer className="justify-center">
                <Button color="gray" onClick={onClose}>
                    Cancelar
                </Button>
            </Modal.Footer>
        </Modal>
    );
}
