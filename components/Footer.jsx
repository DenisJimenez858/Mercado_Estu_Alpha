// components/Footer.jsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0a233f] text-white border-t-4 border-[#00c0f3] pt-12 pb-6 mt-auto font-sans">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        
        {/* Columna 1: Identidad del Proyecto */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">🌻</span>
            <div className="flex flex-col leading-none">
              <span className="text-[#00c0f3] text-2xl font-black uppercase tracking-tighter">
                U-Market
              </span>
              <span className="text-gray-400 text-xs font-bold tracking-[0.2em] mt-1">
                SEDE DEL SUR
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed pr-4">
            Plataforma oficial de consignación y servicios estudiantiles. Una iniciativa para fortalecer el intercambio dentro de nuestra comunidad universitaria.
          </p>
        </div>

        {/* Columna 2: Mapa del Sitio (Navegación) */}
        <div>
          <h3 className="text-[#ffe06a] font-bold uppercase tracking-widest text-sm mb-4">Navegación</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <Link href="/catalogo" className="hover:text-[#00c0f3] transition">Explorar Catálogo</Link>
            </li>
            <li>
              <Link href="/registro" className="hover:text-[#00c0f3] transition">Publicar Artículo</Link>
            </li>
            <li>
              <Link href="/administracion" className="hover:text-[#00c0f3] transition">Panel Administrativo</Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-[#00c0f3] transition">Acceso Institucional</Link>
            </li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-[#ffe06a] font-bold uppercase tracking-widest text-sm mb-4">Soporte Técnico</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="font-semibold text-white">Oficina de Gestión de TI (GTI)</li>
            <li>Universidad de Costa Rica</li>
            <li>Sede del Sur, Golfito</li>
            <li className="pt-2">
              <a href="#" className="hover:text-[#00c0f3] transition border-b border-transparent hover:border-[#00c0f3]">
                Reportar un problema
              </a>
            </li>
          </ul>
        </div>
      </div>

      
      <div className="max-w-6xl mx-auto px-4 pt-6 border-t border-gray-700 text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <p>&copy; {new Date().getFullYear()} Universidad de Costa Rica. Todos los derechos reservados.</p>
        <p className="mt-2 md:mt-0 font-semibold tracking-wider">MERCADO ESTUDIANTIL SSUR</p>
      </div>
    </footer>
  );
}