"use client";

import { useState } from "react";

interface Note {
  id: number;
  title: string;
  body: string;
  createdAt: string;
  archived: boolean;
}

export default function NotesApp() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: 1,
      title: "BABEL",
      body: "Babel merupakan tools open-source yang digunakan untuk mengubah sintaks ECMAScript 2015+ ...",
      createdAt: "2022-04-14T04:27:34.572Z",
      archived: false,
    },
    {
      id: 2,
      title: "FUNCTIONAL COMPONENT",
      body: "Functional component merupakan React component yang dibuat menggunakan fungsi JavaScript...",
      createdAt: "2022-04-14T04:27:34.572Z",
      archived: false,
    },
    {
      id: 3,
      title: "MODULARIZATION",
      body: "Dalam konteks pemrograman JavaScript, modularization merupakan teknik dalam memecah kode...",
      createdAt: "2022-04-14T04:27:34.572Z",
      archived: false,
    },
    {
      id: 4,
      title: "LIFECYCLE",
      body: "Dalam konteks React component, lifecycle merupakan kumpulan method yang menjadi siklus hidup...",
      createdAt: "2022-04-14T04:27:34.572Z",
      archived: false,
    },
  ]);
}
