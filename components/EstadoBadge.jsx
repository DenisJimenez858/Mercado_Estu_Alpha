export default function EstadoBadge({ estado }) {
  
  let estilos = "bg-gray-100 text-gray-800"; 

  if (estado === "En Custodia") {
    estilos = "bg-green-100 text-green-800 border-green-200";
  } else if (estado === "Registrado") {
    estilos = "bg-yellow-100 text-yellow-800 border-yellow-200";
  } else if (estado === "Vendido") {
    estilos = "bg-red-100 text-red-800 border-red-200";
  } else if (estado === "Activo") {
    estilos = "bg-blue-100 text-blue-800 border-blue-200";
  }

  return (
    <span className={`px-2 py-1 rounded text-xs font-bold border ${estilos}`}>
      {estado}
    </span>
  );
}