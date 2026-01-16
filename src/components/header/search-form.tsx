"use client"

import { CiSearch } from "react-icons/ci";

const SearchForm = () => {
  return (
    <form  className="flex gp-3 py-2 px-4 mx-5 border-2 md:w-1/2 rounded-full">
      <button type="submit" className="text-xl text-zinc-700 cursor-pointer ">
        <CiSearch />
      </button>
      <input type="text" placeholder="Ürün veya kategori ara..." className="outline-none text-zinc-800 w-full"/>
    </form>
  );
};

export default SearchForm;
