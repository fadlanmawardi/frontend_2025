"use client";

import { useContext, useState } from "react";
import Button from "../component/Button";
import InputText from "../component/InputText";
import clsx from "clsx";
import { AppContext } from "../component/AppContext";

export default function BelajarStatePage() {
  const appContext = useContext(AppContext)
  const {toggleTheme, theme} = appContext
  let [count, setCount] = useState<number>(0);
  let [text, setText] = useState<string>("");
  let [isOn, setIsOn] = useState<boolean>(false);

  return (
    <>
      <h1>siap belajar State</h1>

      {theme === "dark" ? "ini malam" : "ini siang"}

      <Button
      onClick={() => {
        toggleTheme();
      }}
      title="ubah tema"
      colorSchema="blue"
      ></Button>

      

      <div
        className={clsx(
          "border mt-5 w-28 h-28 rounded-full flex items-center justify-center",
          {
            "bg-red-600": isOn === true,
            "bg-black": isOn === false,
          }
        )}
      ></div>

      <div className="border h-36 mb-5 flex items-center justify-center border-blue-600">
        {text}
      </div>

      <InputText
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setCount(count + 1);
        }}
      ></InputText>

      <div className="border w-28 h-28 rounded-full flex items-center justify-center border-red-500">
        {count}
      </div>

      <Button
        onClick={() => {
          setCount(count + 1); 
        }}
        colorSchema="red"
        width="md"
        title="Tambah"
      />

      <Button
        onClick={() => {
          setCount(count - 1); 
        }}
        colorSchema="blue"
        width="md"
        title="kurang"
      />
    </>
  );
}
