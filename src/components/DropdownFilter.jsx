import { Dropdown, DropdownItem } from "flowbite-react";

export default function DropdownFilter({ onClickAction }) {
    return (
        <Dropdown label="Urutkan" dismissOnClick={true} color="alternative">
            <DropdownItem onClick={() => onClickAction('asc')}>Terendah</DropdownItem>
            <DropdownItem onClick={() => onClickAction('desc')}>Tertinggi</DropdownItem>
        </Dropdown>);
    }