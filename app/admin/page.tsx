"use client";
import { useContext, useEffect } from "react";
import { AppContext } from "../component/AppContext";
import { useRouter } from "next/navigation";
import Button from "../component/Button";

export default function AdminPage() {
  const { isAuth, logout, username, name } = useContext(AppContext);
  const router = useRouter();

  useEffect(() => {
    if (isAuth === false) {
      router.push("/login");
    }
  }, [isAuth, router]);

  return (
    <>
      <div
        style={{
          backgroundColor: "#ff3b3b",
          color: "white",
          padding: "10px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <strong>SMK MQ</strong>
        <div>
          <div style={{ fontSize: "12px" }}>{name}</div>
          <div style={{ fontSize: "10px" }}>@{username}</div>
        </div>
      </div>

      <div style={{ padding: "20px" }}>
        <h2>Halaman Admin</h2>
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
    </>
  );
}
