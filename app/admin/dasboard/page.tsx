"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useContext } from "react";
import { AppContext } from "@/app/component/AppContext";

export default function Navbar() {
  const { id } = useParams();
  const { name, username } = useContext(AppContext);

  return (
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
      <div style={{ display: "flex", gap: "15px" }}>
        <Link href={`/admin/dasboard/${id}/analisis/data`}>Data</Link>
        <Link href={`/admin/dasboard/${id}/analisis/users`}>Users</Link>
      </div>
      <div>
        <div style={{ fontSize: "12px" }}>{name}</div>
        <div style={{ fontSize: "10px" }}>@{username}</div>
      </div>
    </div>
  );
}
