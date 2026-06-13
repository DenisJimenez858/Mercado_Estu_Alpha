import Link from 'next/link';
import { placeholderDe } from '../lib/funciones';

export default function PublicacionCard({ item }) {
  const badgeColor = item.tipo === 'producto' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800';
  const ph = placeholderDe(item.categoria);
  const moderacion = item.estadoModeracion ?? 'Aprobado';
  const esPendiente = moderacion === 'Pendiente';
  const esRechazado = moderacion === 'Rechazado';
  const visibleAlPublico = moderacion === 'Aprobado';

  // Si no está aprobado, la tarjeta no enlaza al detalle público
  const ContenedorImagen = visibleAlPublico ? Link : 'div';
  const propsContenedor = visibleAlPublico ? { href: `/catalogo/${item.id}` } : {};

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
      {/* Banner de moderación cuando aplica */}
      {esPendiente && (
        <div className="bg-yellow-400 text-yellow-900 text-xs font-extrabold uppercase tracking-widest text-center py-1.5">
          ⏳ Pendiente de aprobación
        </div>
      )}
      {esRechazado && (
        <div className="bg-red-500 text-white text-xs font-extrabold uppercase tracking-widest text-center py-1.5">
          ✕ Rechazado por moderación
        </div>
      )}

      <ContenedorImagen {...propsContenedor} className="block relative">
        {item.imagen ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.imagen}
            alt={item.nombre}
            className={`w-full h-44 object-cover bg-gray-50 ${!visibleAlPublico ? 'opacity-70' : ''}`}
          />
        ) : (
          <div className={`w-full h-44 ${ph.bg} flex items-center justify-center text-7xl border-b ${ph.border} ${!visibleAlPublico ? 'opacity-70' : ''}`}>
            {ph.emoji}
          </div>
        )}
        <span className={`absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded uppercase ${badgeColor}`}>
          {item.tipo}
        </span>
        <span className="absolute top-3 right-3 text-xs font-semibold text-gray-700 bg-white/90 backdrop-blur px-2 py-1 rounded">
          {item.estadoRegistro}
        </span>
      </ContenedorImagen>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{item.nombre}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-grow">{item.descripcion}</p>

        {esRechazado && item.motivoRechazo && (
          <div className="bg-red-50 border border-red-200 rounded p-3 mb-3 text-xs">
            <p className="font-bold text-red-800 uppercase tracking-wider mb-1">Motivo del rechazo</p>
            <p className="text-red-700">{item.motivoRechazo}</p>
          </div>
        )}

        <div className="border-t pt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-500 text-sm">Precio:</span>
            <span className="text-xl font-bold text-blue-700">₡{item.precio.toLocaleString()}</span>
          </div>
          <div className="text-xs text-gray-500 space-y-1 mb-4">
            <p><strong>Categoría:</strong> {item.categoria} | <strong>Carrera:</strong> {item.carrera}</p>
            <p><strong>Vendedor:</strong> {item.vendedor}</p>
          </div>
          {visibleAlPublico ? (
            <Link
              href={`/catalogo/${item.id}`}
              className="block text-center w-full bg-[#005da4] text-white text-sm font-bold py-2 rounded hover:bg-[#00c0f3] transition shadow-sm"
            >
              Ver detalle
            </Link>
          ) : (
            <p className="text-center text-xs text-gray-500 italic py-2">
              {esPendiente ? 'Visible solo después de la aprobación' : 'No visible en el catálogo público'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
