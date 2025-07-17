import { Button, TextInput } from "flowbite-react";
import { Dispatch, SetStateAction } from "react";
import { MdOutlineSearch as Lupa } from "react-icons/md";


type FieldSearchProps = {
    fieldName: string;
    fieldValue: string;
    fieldLabel: string;
    setOpenModal: Dispatch<SetStateAction<boolean>>
}


export default function FieldSearch(props: FieldSearchProps) {


    const { fieldName, fieldValue, fieldLabel, setOpenModal } = props

    return (
        <div className="flex flex-row gap-3">

            <div className="basis-25">
                <div className="mt-2 block ">
                    <p>{fieldLabel} </p>
                </div>
                <TextInput

                    value={!fieldValue ? "" : fieldValue}
                    name={fieldName}
                    type="text"
                    disabled

                />
            </div>
            <div className="flex  self-end h-10">
                <Button onClick={() => setOpenModal(true)}><Lupa size={20} />  </Button>
            </div>
        </div>
    )
}