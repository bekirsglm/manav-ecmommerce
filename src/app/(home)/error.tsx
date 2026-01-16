"use client"

import { FC } from "react";


interface Props {
    error:Error,
    reset: () => void;
}

const Error:FC<Props> = ({error, reset}) => {
  return (
    <div className="flex flex-col items-center my-20 gap-10">
     <h1 className="text-xl">UPSS! Üzgünüm, sanırım bir şeyler ters gitti :/ </h1>

     <p className="bg-red-500/20 py-5 px-5 rounded-lg text-red-700">{error.message}</p>

     <button onClick={reset} className="border-zinc-700 text-md border py-3 px-6 rounded-md hover:bg-green-500 hover:text-white transition cursor-pointer">Tekrar Dene</button>
    </div>
  );
};

export default Error;
