export default function analisis({params} : {params:{id:string,analisisId:string}}) {
    return (
    <div >
      <h1>Halaman Analisis</h1>
      <p>ID Dashboard: {params.id}</p>
      <p>ID Analisis: {params.analisisId}</p>
    </div>
  );
}