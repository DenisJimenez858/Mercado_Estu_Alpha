// app/not-found.jsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
      {/* Icono o ilustración visual */}
      <div className="text-8xl mb-6">
        🧭
      </div>
      
      {/* Mensaje de Error */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4 tracking-tight">
        404 - Te has perdido
      </h1>
      
      <p className="text-lg text-gray-600 max-w-lg mb-8">
        Lo sentimos, la página que estás buscando no existe en los parametros del Mercado Estudiantil o fue movida a otra ubicación.
      </p>
      
      {/* Botón de regreso */}
      <Link 
        href="/" 
        className="bg-blue-800 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition shadow-lg text-lg flex items-center gap-2"
      >
        <span>Volver al Inicio</span>
      </Link>
    </main>
  );
}