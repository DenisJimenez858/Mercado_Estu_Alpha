"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../lib/AuthContext';
import { useToast } from '../../lib/ToastContext';

export default function Login() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const { login, autenticado, isAdmin, cargando } = useAuth();
  const { mostrarError } = useToast();

  useEffect(() => {
    if (cargando || !autenticado) return;
    router.push(isAdmin ? '/administracion' : '/catalogo');
  }, [cargando, autenticado, isAdmin, router]);

  const manejarLogin = async (e) => {
    e.preventDefault();
    setError('');

    const resultado = await login(correo, password);
    if (!resultado.ok) {
      setError(resultado.error);
      mostrarError(resultado.error);
      return;
    }

    if (resultado.usuario.rol === 'admin') {
      router.push('/administracion');
    } else {
      router.push('/catalogo');
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-800">Iniciar Sesión</h1>
          <p className="text-gray-500 mt-2">Ingresa tu correo autorizado</p>
        </div>

        <form onSubmit={manejarLogin} className="space-y-6">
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
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded text-sm font-semibold text-center border border-red-200">
              {error}
            </div>
          )}

          <button type="submit" className="w-full bg-blue-800 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition shadow-md">
            Entrar
          </button>

          <div className="text-sm text-gray-500 text-center border-t pt-4">
            ¿No tienes cuenta?{' '}
            <Link href="/registro-cuenta" className="text-blue-700 font-bold hover:underline">
              Regístrate aquí
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
