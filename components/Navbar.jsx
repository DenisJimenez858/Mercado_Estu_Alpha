"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../lib/AuthContext';

export default function Navbar() {
  const { usuario, isAdmin, autenticado, logout } = useAuth();
  const router = useRouter();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarSesion = async () => {
    setMenuAbierto(false);
    await logout();
    router.push('/');
  };

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className="w-full font-sans shadow-md z-50 relative">
      {/* Barra superior (Azul UCR) - Típica en la web institucional */}
      <div className="bg-[#005da4] text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-6xl mx-auto flex justify-end gap-6 font-semibold tracking-wide">
          <span className="hover:text-[#00c0f3] cursor-pointer transition">UCR Global</span>
          <span className="hover:text-[#00c0f3] cursor-pointer transition">Soporte TI</span>
        </div>
      </div>

      {/* Barra principal (Fondo blanco, borde inferior Celeste UCR) */}
      <nav className="bg-white border-b-4 border-[#00c0f3] px-4 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">

          {/* Logo simulando el emblema de la UCR */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="text-3xl group-hover:rotate-12 transition-transform">🌻</span>
            <div className="flex flex-col leading-none">
              <span className="text-[#005da4] text-2xl font-black uppercase tracking-tighter">
                U-Market
              </span>
              <span className="text-gray-500 text-xs font-bold tracking-[0.2em] mt-1">
                SEDE DEL SUR
              </span>
            </div>
          </Link>

          {/* Enlaces de navegación principal (desktop) */}
          <div className="hidden md:flex gap-6 lg:gap-8 items-center text-[#005da4] font-bold text-sm uppercase">
            <Link href="/catalogo" className="hover:text-[#00c0f3] transition border-b-2 border-transparent hover:border-[#00c0f3] pb-1">
              Catálogo
            </Link>
            <Link href="/registro" className="hover:text-[#00c0f3] transition border-b-2 border-transparent hover:border-[#00c0f3] pb-1">
              Publicar
            </Link>

            {/* Panel admin solo visible para rol admin */}
            {isAdmin && (
              <Link href="/administracion" className="hover:text-[#00c0f3] transition border-b-2 border-transparent hover:border-[#00c0f3] pb-1">
                Admin Panel
              </Link>
            )}

            <Link href="/perfil" className="hover:text-[#00c0f3] transition border-b-2 border-transparent hover:border-[#00c0f3] pb-1">
              Mi Perfil
            </Link>

            {autenticado ? (
              <div className="flex items-center gap-3 ml-2">
                <div className="hidden lg:flex flex-col leading-none text-right normal-case">
                  <span className="text-xs text-gray-500 font-semibold">Hola,</span>
                  <span className="text-sm text-[#005da4] font-bold truncate max-w-[140px]">
                    {usuario.nombre}
                  </span>
                </div>
                <button
                  onClick={cerrarSesion}
                  className="bg-[#0a233f] text-white px-4 py-2 rounded font-extrabold hover:bg-[#005da4] transition shadow-sm text-xs"
                >
                  CERRAR SESIÓN
                </button>
              </div>
            ) : (
              <Link href="/login" className="bg-[#ffe06a] text-[#005da4] px-6 py-2 rounded font-extrabold hover:bg-yellow-400 transition shadow-sm ml-2">
                INICIAR SESIÓN
              </Link>
            )}
          </div>

          {/* Botón hamburguesa (mobile) */}
          <button
            onClick={() => setMenuAbierto(true)}
            className="md:hidden flex flex-col gap-[6px] items-center justify-center"
            aria-label="Abrir menú de navegación"
          >
            <div className="w-6 h-0.5 bg-[#005da4]" />
            <div className="w-6 h-0.5 bg-[#005da4]" />
            <div className="w-6 h-0.5 bg-[#005da4]" />
          </button>

        </div>
      </nav>

      {/* Panel de navegación móvil */}
      {menuAbierto && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
          <div className="flex justify-between p-4 border-b">
            <Link href="/" onClick={cerrarMenu} className="flex items-center gap-3">
              <span className="text-3xl">🌻</span>
              <div className="flex flex-col leading-none">
                <span className="text-[#005da4] text-2xl font-black uppercase tracking-tighter">
                  U-Market
                </span>
                <span className="text-gray-500 text-xs font-bold tracking-[0.2em] mt-1">
                  SEDE DEL SUR
                </span>
              </div>
            </Link>
            <button
              onClick={cerrarMenu}
              aria-label="Cerrar menú de navegación"
              className="text-3xl text-[#005da4] font-bold leading-none px-2"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-col gap-0">
            <Link
              href="/catalogo"
              onClick={cerrarMenu}
              className="py-4 px-6 border-b border-gray-100 text-lg font-bold text-[#005da4]"
            >
              Catálogo
            </Link>
            <Link
              href="/registro"
              onClick={cerrarMenu}
              className="py-4 px-6 border-b border-gray-100 text-lg font-bold text-[#005da4]"
            >
              Publicar
            </Link>

            {isAdmin && (
              <Link
                href="/administracion"
                onClick={cerrarMenu}
                className="py-4 px-6 border-b border-gray-100 text-lg font-bold text-[#005da4]"
              >
                Admin Panel
              </Link>
            )}

            <Link
              href="/perfil"
              onClick={cerrarMenu}
              className="py-4 px-6 border-b border-gray-100 text-lg font-bold text-[#005da4]"
            >
              Mi Perfil
            </Link>
          </div>

          <div className="mt-auto p-6 border-t">
            {autenticado ? (
              <div className="flex flex-col gap-3">
                <div className="text-center">
                  <span className="text-xs text-gray-500 font-semibold block">Hola,</span>
                  <span className="text-sm text-[#005da4] font-bold">{usuario.nombre}</span>
                </div>
                <button
                  onClick={cerrarSesion}
                  className="bg-[#0a233f] text-white px-4 py-3 rounded font-extrabold hover:bg-[#005da4] transition shadow-sm text-sm uppercase"
                >
                  CERRAR SESIÓN
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={cerrarMenu}
                className="block text-center bg-[#ffe06a] text-[#005da4] px-6 py-3 rounded font-extrabold hover:bg-yellow-400 transition shadow-sm uppercase"
              >
                INICIAR SESIÓN
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
