import { TextInput } from "flowbite-react";
import { IoMdSearch } from "react-icons/io";

export default function SearchComponent({ onKeyUpAction }) {
  return (
    <div className="w-4xl">      
      <TextInput id="name" type="text" icon={IoMdSearch} placeholder="Cari: low / moderate / high..." onKeyUp={onKeyUpAction} />
    </div>
  );
}
