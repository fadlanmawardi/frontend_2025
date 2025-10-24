// "use client";
// import { useState } from "react";

// interface Hasilujian {
//   mata_pelajaran: string;
//   nilai: number;
//   isremedial: boolean;
// }

// export default function StateArray() {
//   const [hasil, setHasil] = useState<Hasilujian[]>([
//     { mata_pelajaran: "Matematika", nilai: 100, isremedial: false },
//     { mata_pelajaran: "Fisika", nilai: 80, isremedial: false },
//     { mata_pelajaran: "Kimia", nilai: 90, isremedial: false },
//     { mata_pelajaran: "Biologi", nilai: 50, isremedial: true },
//     { mata_pelajaran: "PJOK", nilai: 70, isremedial: true },
//     { mata_pelajaran: "TI", nilai: 90, isremedial: true },
//     { mata_pelajaran: "Kimia Fisika", nilai: 50, isremedial: false },
//   ]);

//   const [mataPelajaran, setMataPelajaran] = useState("");
//   const [nilai, setNilai] = useState<number>(0);
//   const [isRemedial, setIsRemedial] = useState(false);

//   const handleTambah = () => {
//     if (!mataPelajaran || nilai === 0) return;

//     setHasil((prev) => [
//       ...prev,
//       {
//         mata_pelajaran: mataPelajaran,
//         nilai: nilai,
//         isremedial: isRemedial,
//       },
//     ]);

//     setMataPelajaran("");
//     setNilai(0);
//     setIsRemedial(false);
//   };

//   return (
//     <div className="p-5">
//       <h1 className="font-bold mb-3">Belajar State Array</h1>

//       <table className="border-collapse border w-full mb-5">
//         <thead>
//           <tr>
//             <th className="p-2 border">No</th>
//             <th className="p-2 border">Mata Pelajaran</th>
//             <th className="p-2 border">Nilai</th>
//             <th className="p-2 border">Keterangan</th>
//           </tr>
//         </thead>
//         <tbody>
//           {hasil.map((item, index) => (
//             <tr key={index}>
//               <td className="p-2 border text-center">{index + 1}</td>
//               <td className="p-2 border">{item.mata_pelajaran}</td>
//               <td className="p-2 border text-center">{item.nilai}</td>
//               <td className="p-2 border text-center">
//                 {item.isremedial ? "Remidial" : "Tidak"}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       { }
//       <div className="flex flex-col gap-2 mb-3">
//         <input
//           type="text"
//           placeholder="Mata Pelajaran"
//           className="border p-2"
//           value={mataPelajaran}
//           onChange={(e) => setMataPelajaran(e.target.value)}
//         />
//         <input
//           type="number"
//           placeholder="Nilai"
//           className="border p-2"
//           value={nilai}
//           onChange={(e) => setNilai(Number(e.target.value))}
//         />
//         <div>
//           <label>
//             <input
//               type="radio"
//               name="remedial"
//               checked={!isRemedial}
//               onChange={() => setIsRemedial(false)}
//             />{" "}
//             Tidak Remidial
//           </label>
//           <label className="ml-4">
//             <input
//               type="radio"
//               name="remedial"
//               checked={isRemedial}
//               onChange={() => setIsRemedial(true)}
//             />{" "}
//             Remidial
//           </label>
//         </div>
//       </div>

//       <button
//         onClick={handleTambah}
//         className="bg-blue-500 text-white px-4 py-2 rounded w-full"
//       >
//         Tambah
//       </button>
//     </div>
//   );
// }
