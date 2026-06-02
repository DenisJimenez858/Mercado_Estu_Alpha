// components/Footer.jsx

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h2 className="text-xl font-bold text-blue-400">U-Market Ssur</h2>
          <p className="text-sm text-gray-400 mt-1">Plataforma oficial de consignación estudiantil.</p>
        </div>
        
        <div className="text-sm text-gray-400 text-center md:text-right space-y-1">
          <p>Soporte Técnico: Oficina de Gestión de TI (GTI)</p>
          <p>&copy; {new Date().getFullYear()} Universidad de Costa Rica - Sede del Sur</p>
        </div>
      </div>
    </footer>
  );
}