"use client";
import { useRef } from "react";

export default function Page() {
  const refbelajar = useRef<HTMLDivElement>(null);

  return (
    <>
      <h1>belajar useref</h1>
      <div
        ref={refbelajar}
        onMouseEnter={() => {
          console.log("re", refbelajar.current);

          if (refbelajar.current) {
            refbelajar.current.classList.remove("bg-red-600");
            refbelajar.current.classList.add("bg-blue-600");
            refbelajar.current.innerText = "belajar useref";
          }

          console.log("ok");
        }}
        onMouseLeave={() => {
          console.log("keluar");
          if (refbelajar.current) {
            refbelajar.current.classList.remove("bg-blue-600");
            refbelajar.current.classList.add("bg-red-600");
          }
        }}
        className="bg-red-600 border h-20 w-full"
      ></div>

      <button
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        onClick={() => {
          if (refbelajar.current) {
            const node = document.createElement("div");
            node.className =
              "text-white w-20 h-5 rounded-full border bg-blue-200 p-2 m-1";
            const textnode = document.createTextNode("water");
            node.appendChild(textnode);
            refbelajar.current.appendChild(node);
          }
        }}
      >
        ubah
      </button>
    </>
  );
}
