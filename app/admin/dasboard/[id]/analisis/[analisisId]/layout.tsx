"use client";
import { useParams, useRouter } from "next/navigation";
import { useContext, useEffect } from "react";
import { AppContext } from "@/app/component/AppContext";
import Button from "@/app/component/Button";

export default function AnalisisPage() {
  const { analisisiz } = useParams();
  const { isAuth, logout, name } = useContext(AppContext);
  const router = useRouter();

  useEffect(() => {
    if (isAuth === false) {
      router.push("/login");
    }
  }, [isAuth, router]);

  return (
    <div>
      <h2>Halaman {analisisiz}</h2>
      <p>Selamat datang {name || "User"}!</p>
      <Button
        title="Logout"
        colorSchema="blue"
        onClick={() => {
          logout();
          router.push("/login");
        }}
      />
    </div>
  );
}
