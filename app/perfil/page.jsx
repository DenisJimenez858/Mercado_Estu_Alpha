"use client";

import { useState, useEffect } from 'react';
import PublicacionCard from '../../components/PublicacionCard';
import RutaProtegida from '../../components/RutaProtegida';
import { useAuth } from '../../lib/AuthContext';
import { getMisPublicaciones } from '../../lib/publicaciones';

export default function Perfil() {
  const { usuario } = useAuth();
  const [misArticulos, setMisArticulos] = useState([]);

  useEffect(() => {
    getMisPublicaciones(usuario).then(setMisArticulos);
  }, [usuario]);

  return (
    <RutaProtegida requiereAuth>
    <main className="min-h-screen p-8 max-w-6xl mx-auto font-sans">
      <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-[#00c0f3] mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-[#005da4] uppercase tracking-tighter">Mi Dashboard</h1>
          <p className="text-gray-600 mt-1">Control de mis trámites y artículos en consignación.</p>
        </div>

        <div className="bg-gray-50 p-4 rounded border border-gray-200 text-sm">
          <p className="text-gray-500 font-bold mb-1 text-xs uppercase tracking-wider">Sesión activa</p>
          <p className="font-bold text-[#005da4]">{usuario?.nombre}</p>
          <p className="text-gray-500 text-xs">{usuario?.correo}</p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-800 mb-2 border-b pb-2">
        Mis Publicaciones ({misArticulos.length})
      </h2>
      <p className="text-xs text-gray-500 mb-6">
        Las publicaciones nuevas pasan por revisión administrativa antes de aparecer en el catálogo público.
      </p>

      {misArticulos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {misArticulos.map((item) => (
            <PublicacionCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <span className="text-4xl mb-4 block">📦</span>
          <p className="text-lg font-bold text-gray-600">No tienes artículos registrados</p>
          <p className="text-gray-500">Ve a la sección de "Publicar" para comenzar a usar el mercado.</p>
        </div>
      )}
    </main>
    </RutaProtegida>
  );
}
