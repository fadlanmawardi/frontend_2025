// export default function Home() {
  

//   const nama = "Budi";
//   return (
//     <>
//       <div>
//         <h1 className="text-red-500">Welcome to Next.js!</h1>
//         <Card count={1} wording="test aja" />
//         <Card count={3} isView={false} />
//         <Card count={2} isView />
//         <Card count={3} isView={true} />
//       </div>
//       <h2>Testing {nama}</h2>
//     </>
//   );
// }

// function Card({
//   count,
//   wording,
//   isView,
// }: {
//   count: number;
//   wording?: string;
//   isView?: boolean;
// }) {
//   return (
//     <div className="h-48 w-48 rounded-2xl border mt-10 border-blue-500">
//       {count} <span className="text-red-400">{wording}</span>
//       {isView ? <span>OK</span> : <div>TIDAK OK</div>}
//     </div>
//   );
// }




// export default function Home() {
//   const nama = "Budi";

//   return (
//     <>
//       <div className="min-h-screen bg-white p-8">
//         <div className="flex items-center justify-center flex-col">
//             <h1 className="text-green-600 text-3xl mb-4 ">Projek <span className="text-blue-600 text-3xl mb-4 " >Dashboard</span> </h1>
//         <p className="text-gray-600 text-sm mb-8">
//           Welcome back, {nama} Santoso. Here's an overview of your current
//           project and tasks
//         </p>
//         </div>
      

//         <div className="flex justify-center gap-10">
//           <Card count={12} wording="Total projects" icon="📊" />
//           <Card count={7} wording="Completed" icon="✅" />
//           <Card count={3} wording="In Progress" icon="😁" />
//           <Card count={2} wording="Pending" icon="⏳" />
//         </div>

        
//         <div className="mt-12">
//           <h2 className="text-xl text-gray-800 mb-4">
//             Task Overview
//           </h2>
//           <div className="flex flex-col gap-4">
//             <div className="w-100 rounded-lg border border-gray-300 bg-gray-25 p-4 shadow-sm ">
//               <p className="text-gray-700 font-medium">create user authentication</p>
//             </div>
//             <div className="w-100 rounded-lg border border-gray-300 bg-gray-25 p-4 shadow-sm">
//               <p className="text-gray-700 font-medium">Desain landing page</p>
//             </div>
//             <div className="w-100 rounded-lg border border-gray-300 bg-gray-25 p-4 shadow-sm">
//               <p className="text-gray-700 font-medium">Write documentation</p>
//             </div>
//             <div className="w-100 rounded-lg border border-gray-300 bg-gray-25 p-4 shadow-sm">
//               <p className="text-gray-700 font-medium">Text payment intergration</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// function Card({
//   count,
//   wording,
//   isView,
//   icon,
// }: {
//   count: number;
//   wording?: string;
//   isView?: boolean;
//   icon?: string;
// }) {
//   return (
//     <div className="h-48 w-48 rounded-2xl border mt-10 border-blue-500 bg-white flex flex-col items-center justify-center shadow-md">
//       <div className="text-4xl mb-2">{icon ?? "📊"}</div>
//       <p className="text-3xl font-bold text-black">{count}</p>
//       {wording && <span className="text-black font-medium mt-2">{wording}</span>}
//       {isView ? (
//         <span className="text-green-600 font-bold mt-2">View More</span>
//       ) : null}
//     </div>
//   );
// }


// export default function Home() {
//   return (
//     <main className="flex min-h-screen flex-col items-center justify-between p-24">
//       <h1 className="text-4xl font-bold">Welcome to the Home Page</h1>
//       <Button wording="Satu">ok</Button>
//       <Card title="NestJS">
//         <Button wording="NEstJs">yes</Button>
//       </Card>
//       <Card title="NextJS">
//         <div className="bg-green-500">
//           <p className="text-white">
//             Saya sedang belajar NestJS untuk menjadi backend developer
//           </p>
//         </div>
//       </Card>

//       <Test title="Tabel" >
//         <table>
//           <thead>
//             <tr>
//               <th>Header 1</th>
//               <th>Header 2</th>
//               <th>Header 3</th>
//             </tr>
//           </thead>
//         </table>
//       </Test>
//        <Test title="Lingkaran">
//        <div className="h-48 w-48 rounded-full border bg-blue-500"></div>
//       </Test>
//     </main>
//   );
// }

// function Button({
//   wording,
//   children,
// }: {
//   wording: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-md dark:bg-gray-800 dark:border-gray-700">
//       <h1>{wording}</h1>
//       <div className="text-red-500 font-bold ">{children}</div>
//     </div>
//   );
// }

// function Card({
//   title,
//   children,
// }: {
//   title: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <section className=" border border-red-500 mt-5 rounded-lg  shadow-md px-2">
//       <div className="border-b border-red-500  py-2 ">
//         <h5 className="font-bold text-red-500"> {title}</h5>
//       </div>
//       <div className="py-3 text-sm p-5 rounded-2xl shadow-2xl">{children}</div>
//     </section>
//   );
// }

// function Test({ title, children }: { title:string, children: React.ReactNode }) {
//   return (
//     <div className="bg-indigo-700">
//       <p className="text-white">
//        {title}
//       </p>

//       <div className="border mt-5 px-5 bg-red-500">{children}</div>
//     </div>
//   );
// }
