import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-blue-800 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo / Nombre */}
        <Link href="/" className="text-xl font-bold hover:text-blue-200 transition">
          U-Market Ssur
        </Link>

        {/* Enlaces de navegación corregidos */}
        <div className="flex gap-6 items-center">
          <Link href="/catalogo" className="hover:text-blue-200 transition">
            Catálogo
          </Link>
          <Link href="/registro" className="hover:text-blue-200 transition">
            Consignar
          </Link>
          <Link href="/administracion" className="hover:text-blue-200 transition font-semibold">
            Admin Panel
          </Link>
          {/* Nuevo botón de Login */}
          <Link href="/login" className="bg-white text-blue-800 px-4 py-1 rounded-full font-bold hover:bg-blue-100 transition shadow-sm">
            Iniciar Sesión
          </Link>
        </div>
      </div>
    </nav>
  );
}