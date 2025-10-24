"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/app/component/Button";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function siswapage () {
const router = useRouter();
const path =usePathname();
     
let [count, setCount] =  useState(0);

useEffect(() => {
    if (count > 5) {
        router.push(`/guru/ujian/pak/tes`);
    }
}, [count]);
    return (
     <div className="grid grid-cols-1 gap-5">

        count : {count}
        <Link href={`${path}/12/detail`}>paadlan</Link>
         <Link href={`${path}/13/detail`}>azam</Link>
          <Link href={`${path}/13/detail`}>kevin</Link>

          <Button
          onClick={() => {
            router.push(`/guru/ujian/fadlan/tes`);
          }} 
          colorSchema="blue"
          title="hilmi"
            />

            <Button
            onClick={() => {
                setCount(count + 1);
            }}
            colorSchema="blue"
            title="tambah"
            /> 
     </div>
    )
}