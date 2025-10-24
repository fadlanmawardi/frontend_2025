"use client";

import { useEffect, useState } from "react";
import InputText from "../component/InputText";
import Link from "next/link";


export default function Page() {
  const [count, setCount] = useState(0);
  let [text,setText] = useState<string>("")

  useEffect(() => {
    const interval = setInterval(() => {
         console.log("berjalan");
    setCount((c) => c + 1);
    },1000);

    return () => {
        clearInterval(interval);
    };
  },[]);

  return (
    <>
    <Link href={"/belajar-state"}>pindah</Link>
      <div className=" w-full h-screen flex-row">
        <h4 className="text-4xl">{count}</h4>
        <h2 className="text-4xl">{text}</h2>
        <InputText value={text} onChange={(e)=>{
            setText(e.target.value)
        }} />
      </div>
    </>
  );
}
