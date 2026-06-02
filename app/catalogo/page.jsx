import { publicacionesIniciales } from '../../data/datos';
import PublicacionCard from '../../components/PublicacionCard';

export default function Catalogo() {
  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto">
      <div className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-bold text-blue-800">Catálogo Disponible</h1>
        <p className="text-gray-600 mt-2">
          Explora los artículos en custodia y los servicios ofrecidos por la comunidad.
        </p>
      </div>

      {/* Grid de tarjetas usando la estructura de control .map() */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {publicacionesIniciales.map((item) => (
          <PublicacionCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}