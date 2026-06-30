"use client";

import Link from 'next/link';
import { useAuth } from '../lib/AuthContext';

export default function RutaProtegida({ requiereAuth = true, requiereAdmin = false, children }) {
  const { usuario, isAdmin, cargando } = useAuth();

  if (cargando) {
    return (
      <main className="min-h-screen flex items-center justify-center p-8">
        <p className="text-gray-500">Cargando...</p>
      </main>
    );
  }

  if (requiereAuth && !usuario) {
    return (
      <main className="min-h-screen p-8 max-w-6xl mx-auto">
        <div className="bg-white p-12 rounded-xl shadow-sm border-t-4 border-[#ffe06a] text-center">
          <span className="text-5xl mb-4 block">🔒</span>
          <h1 className="text-2xl font-black text-[#005da4] uppercase tracking-tighter mb-2">
            Acceso requerido
          </h1>
          <p className="text-gray-600 mb-6">
            Debes iniciar sesión para ver esta sección.
          </p>
          <Link
            href="/login"
            className="inline-block bg-[#005da4] text-white px-6 py-3 rounded font-bold hover:bg-[#00c0f3] transition shadow-sm"
          >
            Ir a Iniciar Sesión
          </Link>
        </div>
      </main>
    );
  }

  if (requiereAdmin && !isAdmin) {
    return (
      <main className="min-h-screen p-8 max-w-6xl mx-auto">
        <div className="bg-white p-12 rounded-xl shadow-sm border-t-4 border-[#ffe06a] text-center">
          <span className="text-5xl mb-4 block">🔒</span>
          <h1 className="text-2xl font-black text-[#005da4] uppercase tracking-tighter mb-2">
            Acceso restringido
          </h1>
          <p className="text-gray-600 mb-6">
            No tienes permisos para acceder a esta sección.
          </p>
          <Link
            href="/"
            className="inline-block bg-[#005da4] text-white px-6 py-3 rounded font-bold hover:bg-[#00c0f3] transition shadow-sm"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
    );
  }

  return children;
}
