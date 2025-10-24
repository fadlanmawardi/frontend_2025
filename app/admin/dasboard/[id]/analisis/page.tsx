"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

export default function AnalisisPage() {
  const { id } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Analisis ID {id}</h1>
      <p className="text-gray-600 mb-4">
        Halaman ini menampilkan analisis utama untuk ID {id}.
      </p>

      <Link
        href={`/admin/dasboard/${id}/analisis/analizeee`}
        className="px-3 py-2 bg-green-600 text-white rounded-md"
      >
        Lanjut ke Analizeee
      </Link>
    </div>
  );
}
