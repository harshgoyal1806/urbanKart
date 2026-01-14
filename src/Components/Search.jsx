import { useContext, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { ShoppingContext } from "./context/ShoppingContext";

const Search = () => {
  const [value, setValue] = useState("");
  const { searchItem } = useContext(ShoppingContext);

  const handleChange = (e) => {
    const text = e.target.value;
    setValue(text);
    searchItem(text);
  };

  return (
    <div className="flex items-center gap-2">
      <input
        type="text"
        placeholder="Search for items and brands"
        className="p-2 bg-white outline-none rounded-2xl"
        value={value}
        onChange={handleChange}
      />
      <button className="p-2 text-white rounded-full bg-emerald-700">
        <FiSearch size={20} />
      </button>
    </div>
  );
};

export default Search;
