export default function PublicacionCard({ item }) {
  
  const badgeColor = item.tipo === 'producto' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800';

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 flex flex-col justify-between hover:shadow-lg transition-shadow">
      <div>
        <div className="flex justify-between items-start mb-3">
          <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${badgeColor}`}>
            {item.tipo}
          </span>
          <span className="text-sm font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {item.estadoRegistro}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{item.nombre}</h3>
        <p className="text-sm text-gray-600 mb-4">{item.descripcion}</p>
      </div>

      <div className="mt-4 border-t pt-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-500 text-sm">Precio:</span>
          <span className="text-xl font-bold text-blue-700">₡{item.precio.toLocaleString()}</span>
        </div>
        <div className="text-xs text-gray-500 space-y-1">
          <p><strong>Categoría:</strong> {item.categoria} | <strong>Carrera:</strong> {item.carrera}</p>
          <p><strong>Vendedor:</strong> {item.vendedor}</p>
        </div>
      </div>
    </div>
  );
}