// app/page.jsx
import Link from 'next/link';

export default function Inicio() {
  return (
    <main className="flex flex-col items-center">
      {/* Hero Section (Sección Principal) */}
      <section className="w-full bg-blue-800 text-white py-20 px-4 text-center shadow-inner">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
            El Mercado Exclusivo para Estudiantes
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-blue-200 font-light">
            Compra, vende y ofrece servicios dentro de la comunidad universitaria de forma segura y centralizada.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/catalogo" className="bg-white text-blue-900 font-bold py-3 px-8 rounded-full hover:bg-blue-50 transition shadow-lg text-lg">
              Explorar Catálogo
            </Link>
            <Link href="/registro" className="bg-blue-600 border border-blue-400 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-500 transition shadow-lg text-lg">
              Consignar Artículo
            </Link>
          </div>
        </div>
      </section>

      {/* Sección de "Cómo Funciona" */}
      <section className="py-20 px-4 w-full max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">¿Cómo funciona la Consignación?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Paso 1 */}
          <div className="bg-white p-8 rounded-xl shadow-md text-center border border-gray-100 hover:-translate-y-1 transition-transform">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center text-blue-800 font-bold text-2xl mx-auto mb-6 shadow-sm">
              1
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Registra</h3>
            <p className="text-gray-600">Llena el formulario digital con los detalles y el precio del artículo que deseas vender o el servicio que ofreces.</p>
          </div>
          
          {/* Paso 2 */}
          <div className="bg-white p-8 rounded-xl shadow-md text-center border border-gray-100 hover:-translate-y-1 transition-transform">
            <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center text-yellow-800 font-bold text-2xl mx-auto mb-6 shadow-sm">
              2
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Entrega</h3>
            <p className="text-gray-600">Lleva tu artículo físico a la administración para que quede bajo custodia segura y el estado cambie a "Activo".</p>
          </div>
          
          {/* Paso 3 */}
          <div className="bg-white p-8 rounded-xl shadow-md text-center border border-gray-100 hover:-translate-y-1 transition-transform">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center text-green-800 font-bold text-2xl mx-auto mb-6 shadow-sm">
              3
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Conecta</h3>
            <p className="text-gray-600">Los compradores verán tu artículo en el catálogo y podrán adquirirlo directamente con respaldo institucional.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

