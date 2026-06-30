"use client";

import { useState, useEffect } from 'react';
import PublicacionCard from '../../components/PublicacionCard';
import SkeletonCard from '../../components/SkeletonCard';
import { buscarPorNombre, filtrarPorCategoria } from '../../lib/funciones';
import { getPublicaciones } from '../../lib/publicaciones';
import { getConfig } from '../../lib/config';

export default function Catalogo() {
  const [inventario, setInventario] = useState([]);
  const [categoriasDisponibles, setCategoriasDisponibles] = useState([]);
  const [carrerasDisponibles, setCarrerasDisponibles] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [busqueda, setBusqueda] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas');
  const [carreraFiltro, setCarreraFiltro] = useState('Todas');

  useEffect(() => {
    Promise.all([
      getPublicaciones({ soloAprobadas: true }),
      getConfig(),
    ]).then(([pubs, cfg]) => {
      setInventario(pubs);
      setCategoriasDisponibles(cfg.categorias);
      setCarrerasDisponibles(cfg.carreras);
      setCargando(false);
    });
  }, []);

  let listaMostrada = filtrarPorCategoria(inventario, categoriaFiltro);
  if (carreraFiltro !== 'Todas') {
    listaMostrada = listaMostrada.filter((item) => item.carrera === carreraFiltro);
  }
  if (busqueda.trim() !== '') {
    listaMostrada = buscarPorNombre(listaMostrada, busqueda);
  }

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto">
      <div className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-bold text-blue-800">Catálogo Disponible</h1>
        <p className="text-gray-600 mt-2">
          Explora los artículos en custodia y los servicios ofrecidos por la comunidad.
        </p>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-8 flex flex-col md:flex-row gap-4">
        <div className="flex-grow">
          <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Buscar Artículo</label>
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Ej. Calculadora, Mantenimiento..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-inner"
          />
        </div>

        <div className="md:w-56">
          <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Categoría</label>
          <select
            value={categoriaFiltro}
            onChange={(e) => setCategoriaFiltro(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white shadow-inner"
          >
            <option value="Todas">Todas las categorías</option>
            {categoriasDisponibles.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="md:w-56">
          <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Carrera</label>
          <select
            value={carreraFiltro}
            onChange={(e) => setCarreraFiltro(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white shadow-inner"
          >
            <option value="Todas">Todas las carreras</option>
            {carrerasDisponibles.map((carr) => (
              <option key={carr} value={carr}>{carr}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cargando ? (
          Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
        ) : (
          listaMostrada.map((item) => (
            <PublicacionCard key={item.id} item={item} />
          ))
        )}
      </div>

      {!cargando && listaMostrada.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200 mt-6">
          <div className="text-4xl mb-4">🔍</div>
          <p className="text-xl font-bold text-gray-600">No se encontraron resultados</p>
          <p className="text-gray-500 mt-2">Intenta escribir de otra forma o cambia los filtros.</p>
        </div>
      )}
    </main>
  );
}
