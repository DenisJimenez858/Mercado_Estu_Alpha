"use client";

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import EstadoBadge from '../../../components/EstadoBadge';
import { calcularComision, placeholderDe } from '../../../lib/funciones';
import { getPublicacion } from '../../../lib/publicaciones';
import { useAuth } from '../../../lib/AuthContext';

export default function DetallePublicacion({ params }) {
  const { id } = use(params);
  const { autenticado } = useAuth();

  const [item, setItem] = useState(undefined);
  const [revelarContacto, setRevelarContacto] = useState(false);

  useEffect(() => {
    getPublicacion(id).then(setItem);
  }, [id]);

  if (item === undefined) {
    return (
      <main className="min-h-screen p-8 max-w-4xl mx-auto">
        <p className="text-gray-500">Cargando publicación...</p>
      </main>
    );
  }

  if (item === null) notFound();
  if (item.estadoModeracion !== 'Aprobado') notFound();

  const comision = calcularComision(item.precio);
  const esServicio = item.tipo === 'servicio';
  const ph = placeholderDe(item.categoria);

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto font-sans">
      <Link
        href="/catalogo"
        className="inline-flex items-center gap-2 text-[#005da4] font-bold text-sm mb-6 hover:text-[#00c0f3] transition"
      >
        ← Volver al catálogo
      </Link>

      <article className="bg-white rounded-xl shadow-sm border-t-4 border-[#00c0f3] overflow-hidden">
        {/* Imagen o placeholder */}
        {item.imagen ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.imagen}
            alt={item.nombre}
            className="w-full h-64 md:h-80 object-cover bg-gray-50"
          />
        ) : (
          <div className={`w-full h-64 md:h-80 ${ph.bg} flex items-center justify-center text-9xl border-b ${ph.border}`}>
            {ph.emoji}
          </div>
        )}

        <header className="p-8 border-b border-gray-100">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`text-xs font-bold px-3 py-1 rounded uppercase tracking-wider ${
              esServicio ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
            }`}>
              {item.tipo}
            </span>
            <EstadoBadge estado={item.estadoRegistro} />
            <span className="text-xs font-mono text-gray-400">{item.id}</span>
          </div>
          <h1 className="text-3xl font-black text-[#005da4] tracking-tight mb-2">
            {item.nombre}
          </h1>
          <p className="text-gray-600 leading-relaxed">{item.descripcion}</p>
          {item.creadoEn && (
            <p className="text-xs text-gray-400 mt-3">
              Publicado el {new Date(item.creadoEn).toLocaleDateString('es-CR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          )}
        </header>

        <section className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-gray-100">
          <div>
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Detalles</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <dt className="text-gray-500">Categoría</dt>
                <dd className="font-semibold text-gray-800">{item.categoria}</dd>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <dt className="text-gray-500">Carrera</dt>
                <dd className="font-semibold text-gray-800">{item.carrera}</dd>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <dt className="text-gray-500">Estado físico</dt>
                <dd className="font-semibold text-gray-800">{item.integridad}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Vendedor</dt>
                <dd className="font-semibold text-gray-800">{item.vendedor}</dd>
              </div>
            </dl>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Precio</h2>
            <p className="text-4xl font-black text-[#005da4] mb-4">
              ₡{item.precio.toLocaleString()}
            </p>
            {!esServicio && (
              <div className="text-xs text-gray-500 space-y-1 border-t border-gray-200 pt-3">
                <p className="flex justify-between">
                  <span>Comisión administrativa (3%):</span>
                  <span className="font-semibold">₡{comision.comisionAdministrativa.toLocaleString()}</span>
                </p>
                <p className="flex justify-between font-bold text-gray-700">
                  <span>Total estimado:</span>
                  <span>₡{comision.precioFinal.toLocaleString()}</span>
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="p-8 bg-gray-50">
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Contactar al vendedor</h2>

          {!autenticado ? (
            <div className="bg-white border border-yellow-200 rounded p-4 text-sm">
              <p className="text-gray-700">
                🔒 Debes <Link href="/login" className="text-[#005da4] font-bold underline">iniciar sesión</Link> para ver los datos de contacto.
              </p>
            </div>
          ) : !revelarContacto ? (
            <button
              onClick={() => setRevelarContacto(true)}
              className="bg-[#005da4] text-white px-6 py-3 rounded font-bold hover:bg-[#00c0f3] transition shadow-sm"
            >
              Mostrar contacto
            </button>
          ) : (
            <div className="bg-white border border-gray-200 rounded p-4 text-sm space-y-1">
              <p><strong className="text-gray-500">Nombre:</strong> {item.vendedor}</p>
              {item.telefono && (
                <p><strong className="text-gray-500">Teléfono:</strong> <a href={`tel:${item.telefono.replace(/-/g, '')}`} className="text-[#005da4] font-bold">{item.telefono}</a></p>
              )}
              {item.vendedorCorreo && (
                <p><strong className="text-gray-500">Correo:</strong> <a href={`mailto:${item.vendedorCorreo}`} className="text-[#005da4] font-bold">{item.vendedorCorreo}</a></p>
              )}
              {!item.telefono && !item.vendedorCorreo && (
                <p className="text-gray-500 italic">Este registro no tiene datos de contacto. Acércate a la oficina administrativa.</p>
              )}
            </div>
          )}
        </section>
      </article>
    </main>
  );
}
