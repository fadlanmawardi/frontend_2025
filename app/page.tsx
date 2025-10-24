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
    {
      id: 5,
      title: "HOOKS",
      body: "Dalam konteks React component, hooks adalah fitur untuk menggunakan state dan lifecycle tanpa class...",
      createdAt: "2022-04-14T04:27:34.572Z",
      archived: false,
    },
    {
    id: 6,
    title: "PROPS",
    body: "Props adalah cara untuk mengirim data dari parent ke child component...",
    createdAt: "2022-04-16T10:42:11.912Z",
    archived: false,
  },
  {
  id: 7,
    title: "STATE",
    body: "State digunakan untuk menyimpan data dinamis pada komponen React...",
    createdAt: "2022-04-15T08:17:21.331Z",
    archived: false,
  },

   {
    id: 8,
    title: "ROUTER",
    body: "React Router digunakan untuk membuat navigasi halaman pada aplikasi React.",
    createdAt: "2022-04-22T09:55:43.152Z",
    archived: false,
  },
  ]);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const [search, setSearch] = useState("");

  const addNote = () => {
    if (!title || !body) return;
    const newNote: Note = {
      id: Date.now(),
      title,
      body,
      createdAt: new Date().toISOString(),
      archived: false,
    };
    setNotes([newNote, ...notes]);
    setTitle("");
    setBody("");
  };

  const deleteNote = (id: number) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const toggleArchive = (id: number) => {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, archived: !n.archived } : n
      )
    );
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) &&
      (showArchived ? n.archived : !n.archived)
  );

  return (
<div className="p-5">
  <div className="flex justify-between items-center mb-5">
    <h1 className="text-2xl font-bold">NOTES</h1>
    <input
      type="text"
      placeholder="Cari Catatan ..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="border px-3 py-1 rounded-md w-96 text-center"
    />
  </div>


      <div className="flex flex-col items-center mb-10">
        <h2 className="font-semibold mb-2">Buat Catatan</h2>
        <input
          type="text"
          placeholder="Judul"
          maxLength={50}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border px-3 py-2 mb-2 w-96 rounded-md"
        />
       <textarea
    placeholder="Catatan"
    value={body}
    onChange={(e) => setBody(e.target.value)}
    className="border px-3 py-2 w-96 h-28 rounded-md"
  ></textarea>
  <button
    onClick={addNote}
    className="bg-blue-500 text-white px-43 h-15 rounded-md"
  >
    Simpan
  </button>
      </div>

      <div className="mb-5">
        <label className="flex items-center gap-2 font-extrabold">
          <input
            type="checkbox"
            checked={showArchived}
            onChange={() => setShowArchived(!showArchived)}
          />
          Tampilkan Arsip
        </label>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {filteredNotes.map((note) => (
          <div
            key={note.id}
            className="border rounded-md shadow p-3 bg-white"
          >
            <h3 className="font-bold uppercase">{note.title}</h3>
            <p className="text-xs text-gray-500 mb-2">
              {note.createdAt}
            </p>
            <p className="text-sm mb-3">{note.body}</p>
            <div className="flex gap-2">
              <button
                onClick={() => deleteNote(note.id)}
                className="bg-purple-500 text-white px-3 py-1 rounded-md"
              >
                Delete
              </button>
              <button
                onClick={() => toggleArchive(note.id)}
                className="bg-green-600 text-white px-3 py-1 rounded-md"
              >
                Arsip
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
