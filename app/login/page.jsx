// app/login/page.jsx
"use client"; // Directiva obligatoria en Next.js para usar interactividad (botones, inputs)

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  // Uso de variables de estado para capturar lo que el usuario escribe
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // Herramienta de Next.js para cambiar de página mediante código
  const router = useRouter();

  // Función propia que recibe el evento del formulario
  const manejarLogin = (e) => {
    e.preventDefault(); // Evita que la página se recargue

    // Estructuras de control (if/else) para validar roles
    if (usuario === 'admin' && password === '1234') {
      alert('¡Acceso concedido! Bienvenido Administrador.');
      router.push('/administracion'); // Redirige al panel
    } else if (usuario.toUpperCase() === 'C33952' && password === 'ucr2026') {
      alert('¡Acceso concedido! Bienvenido Estudiante.');
      router.push('/catalogo'); // Redirige al catálogo
    } else {
      setError('Credenciales incorrectas. Verifica tu usuario o contraseña.');
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-800">Iniciar Sesión</h1>
          <p className="text-gray-500 mt-2">Ingresa tus credenciales institucionales</p>
        </div>

        <form onSubmit={manejarLogin} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-bold mb-2 text-sm">
              Usuario (Carné o 'admin')
            </label>
            <input
              type="text"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Ej. C33952"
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

          {/* Renderizado condicional: Solo se muestra si hay un error */}
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded text-sm font-semibold text-center border border-red-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-800 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition shadow-md"
          >
            Entrar
          </button>
        </form>
        
        <div className="mt-6 border-t pt-4 text-xs text-gray-400 text-center">
          <p>Claves de acceso pre: admin/1234 | C33952/ucr2026</p>
        </div>
      </div>
    </main>
  );
}