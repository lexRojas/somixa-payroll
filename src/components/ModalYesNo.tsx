
"use client";

import { Button, Modal } from "flowbite-react";
import { HiOutlineExclamationCircle } from "react-icons/hi";

type ModalYesNoProps = {
    onClose: () => void;
    resolveSelection: (yes: boolean) => void;
    show: boolean;
    mensaje: string;
};


export function ModalYesNo(props: ModalYesNoProps) {

    const { onClose, resolveSelection, show, mensaje } = props

    return (
        <>

            <Modal show={show} size="md" onClose={onClose} popup>
                <Modal.Header />
                <Modal.Body>
                    <div className="text-center">
                        <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
                        <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                            {mensaje}
                        </h3>
                        <div className="flex justify-center gap-4">
                            <Button color="failure" onClick={() => resolveSelection(true)}>
                                OK
                            </Button>
                            <Button color="gray" onClick={() => resolveSelection(false)}>
                                CANCELAR
                            </Button>
                        </div>
                    </div>
                </Modal.Body>

            </Modal>
        </>
    );
}
