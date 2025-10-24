"use client";
import { useContext, useState } from "react";
import { AppContext } from "@/app/component/AppContext";
import AppTheme from "../component/AppTheme";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login } = useContext(AppContext);
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && name) {
      login(username, name);  
      router.push("/admin");  
    } else {
      alert("Isi semua field dulu ya 😅");
    }
  };

  return (
    <AppTheme title="Halaman Login">
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Masukkan Username"
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              marginTop: "4px",
            }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Nama</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan Nama"
            style={{
              width: "100%",
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              marginTop: "4px",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            backgroundColor: "#007bff",
            color: "white",
            padding: "10px",
            width: "100%",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </form>
    </AppTheme>
  );
}
