import { publicacionesIniciales } from '../../data/datos';
import EstadoBadge from '../../components/EstadoBadge';

export default function Administracion() {
  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto">
      <div className="mb-8 flex justify-between items-center border-b pb-4">
        <div>
          <h1 className="text-3xl font-bold text-blue-800">Panel de Control</h1>
          <p className="text-gray-600 mt-2">Gestión de artículos en consignación y actualización de estados.</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <p className="text-sm font-bold text-blue-800">Total de Registros: {publicacionesIniciales.length}</p>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
        <table className="min-w-full text-left">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="py-3 px-4 font-semibold text-gray-700">ID</th>
              <th className="py-3 px-4 font-semibold text-gray-700">Nombre / Estudiante</th>
              <th className="py-3 px-4 font-semibold text-gray-700">Tipo</th>
              <th className="py-3 px-4 font-semibold text-gray-700">Estado Actual</th>
              <th className="py-3 px-4 font-semibold text-gray-700">Acción</th>
            </tr>
          </thead>
          <tbody>
            {/* Iteramos sobre los datos usando .map() */}
            {publicacionesIniciales.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50 transition">
                <td className="py-3 px-4 text-sm font-mono text-gray-500">{item.id}</td>
                <td className="py-3 px-4">
                  <p className="font-bold text-gray-800">{item.nombre}</p>
                  <p className="text-xs text-gray-500">Vendedor: {item.vendedor}</p>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600 capitalize">{item.tipo}</td>
                <td className="py-3 px-4">
                  <EstadoBadge estado={item.estadoRegistro} />
                </td>
                <td className="py-3 px-4">
                  {/* Botón condicional: Solo aparece si el estado es 'Registrado' */}
                  {item.estadoRegistro === 'Registrado' ? (
                    <button className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition">
                      Recibir Físico
                    </button>
                  ) : (
                    <span className="text-xs text-gray-400">Sin acción pendiente</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}