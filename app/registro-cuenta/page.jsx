"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../lib/AuthContext';
import { useToast } from '../../lib/ToastContext';

export default function RegistroCuenta() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
  const [error, setError] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');
  const [enviando, setEnviando] = useState(false);
  const router = useRouter();
  const { registrar, autenticado, cargando } = useAuth();
  const { mostrarExito, mostrarError } = useToast();

  useEffect(() => {
    if (cargando || !autenticado) return;
    router.push('/catalogo');
  }, [cargando, autenticado, router]);

  const manejarNombre = (e) => {
    const valorLimpio = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
    setNombre(valorLimpio);
  };

  const manejarRegistro = async (e) => {
    e.preventDefault();
    setError('');
    setMensajeExito('');

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    if (password !== confirmarPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setEnviando(true);
    const resultado = await registrar(correo, password, nombre);
    setEnviando(false);

    if (!resultado.ok) {
      setError(resultado.error);
      mostrarError(resultado.error);
      return;
    }

    mostrarExito('Cuenta creada con éxito.');

    if (resultado.sesionActiva) {
      setMensajeExito('Cuenta creada con éxito. Redirigiendo...');
      setTimeout(() => router.push('/catalogo'), 1500);
    } else {
      setMensajeExito('Cuenta creada. Revisa tu correo para confirmar tu cuenta antes de iniciar sesión.');
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-800">Crear Cuenta</h1>
          <p className="text-gray-500 mt-2">Únete al Mercado Estudiantil</p>
        </div>

        <form onSubmit={manejarRegistro} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-bold mb-2 text-sm">
              Nombre completo
            </label>
            <input
              type="text"
              value={nombre}
              onChange={manejarNombre}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Ej. Juan Pérez"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2 text-sm">
              Correo Electrónico
            </label>
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Ej. estudiante@gmail.com"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2 text-sm">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Mínimo 6 caracteres"
              minLength={6}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2 text-sm">
              Confirmar Contraseña
            </label>
            <input
              type="password"
              value={confirmarPassword}
              onChange={(e) => setConfirmarPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="••••••••"
              minLength={6}
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded text-sm font-semibold text-center border border-red-200">
              {error}
            </div>
          )}

          {mensajeExito && (
            <div className="bg-green-50 text-green-700 p-3 rounded text-sm font-semibold text-center border border-green-200">
              {mensajeExito}
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="w-full bg-blue-800 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition shadow-md disabled:opacity-60"
          >
            {enviando ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>

          <div className="text-sm text-gray-500 text-center border-t pt-4">
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" className="text-blue-700 font-bold hover:underline">
              Inicia sesión
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
