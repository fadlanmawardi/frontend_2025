// "use client"

// import { useState } from "react"
// import InputText from "../component/InputText"

// export default function BelajarStateObjectPage() {
//   const [profil, setProfil] = useState<{
//     nama: string
//     umur: number | null
//     email: string
//     password: string
//     isLulus: boolean
//   }>({
//     nama: "paadlan",
//     umur: 20,
//     email: "padlan@gmail.com",
//     password: "anak baik",
//     isLulus: false,
//   })

//   return (
//     <>
//       <h1>belajar state object</h1>

//       <Card value={profil.nama} label="nama"></Card>
//       <Card value={profil.umur} label="umur"></Card>
//       <Card value={profil.email} label="email"></Card>
//       <Card value={profil.password} label="password"></Card>
//       <Card
//         value={profil.isLulus ? "lulus" : "belum lulus"}
//         label="keterangan"
//       ></Card>

//       <label htmlFor="nama" title="nama">
//         <InputText
//           value={profil.nama}
//           id="nama"
//           onChange={(e) => {
//             setProfil((prevProfil) => {
//               return {
//                 ...prevProfil,
//                 nama: e.target.value,
//               }
//             })
//           }}
//         ></InputText>
//       </label>

//       <label htmlFor="email" title="email">
//         <InputText
//           value={profil.email}
//           id="email"
//           onChange={(e) => {
//             setProfil((prevProfil) => {
//               return {
//                 ...prevProfil,
//                 isLulus: true,
//                 email: e.target.value,
//               }
//             })
//           }}
//         ></InputText>
//       </label>

//       <input
//         type="radio"
//         title="belum lulus"
//         value="false"
//         checked={!profil.isLulus}
//         onChange={() => {
//           setProfil((prevprofil) => {
//             return {
//               ...prevprofil,
//               isLulus: false,
//             }
//           })
//         }}
//       />
//     </>
//   )
// }

// function Card({
//   label,
//   value,
// }: {
//   label: string
//   value: string | number | null
// }) {
//   return (
//     <div className="grid grid-cols-2 gap-5 w-[60%]">
//       <h2 className="font-bold">{label}</h2>
//       <h2 className="text-blue-600 uppercase font-bold">{value}</h2>
//     </div>
//   )
// }
