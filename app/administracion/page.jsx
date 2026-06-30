// app/administracion/page.jsx
"use client";

import { useState, useEffect } from 'react';
import {
  getPublicaciones,
  actualizarEstado,
  getPendientes,
  aprobarPublicacion,
  rechazarPublicacion,
  eliminarPublicacion,
} from '../../lib/publicaciones';
import {
  getConfig,
  agregarCategoria as agregarCategoriaConfig,
  eliminarCategoria as eliminarCategoriaConfig,
  agregarCarrera as agregarCarreraConfig,
  eliminarCarrera as eliminarCarreraConfig,
} from '../../lib/config';
import { placeholderDe } from '../../lib/funciones';
import { useAuth } from '../../lib/AuthContext';
import { useToast } from '../../lib/ToastContext';
import RutaProtegida from '../../components/RutaProtegida';
import ModalConfirmar from '../../components/ModalConfirmar';

export default function Administracion() {
  const { usuario } = useAuth();
  const { mostrarExito, mostrarInfo } = useToast();
  const [pestanaActiva, setPestanaActiva] = useState('inventario');
  const [inventario, setInventario] = useState([]);
  const [pendientes, setPendientes] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [carreras, setCarreras] = useState([]);
  const [nuevaCategoria, setNuevaCategoria] = useState('');
  const [nuevaCarrera, setNuevaCarrera] = useState('');
  const [cargandoInventario, setCargandoInventario] = useState(true);
  const [procesandoId, setProcesandoId] = useState(null);
  const [idEliminar, setIdEliminar] = useState(null);

  const recargar = async () => {
    setInventario(await getPublicaciones({ ordenarPorRecientes: false }));
    setPendientes(await getPendientes());
  };

  useEffect(() => {
    recargar().then(() => setCargandoInventario(false));
    getConfig().then((cfg) => {
      setCategorias(cfg.categorias);
      setCarreras(cfg.carreras);
    });
  }, []);

  const recibirFisico = async (id) => {
    await actualizarEstado(id, 'En Custodia');
    await recargar();
    mostrarExito('Artículo marcado como "En Custodia".');
  };

  const aprobar = async (id) => {
    setProcesandoId(id);
    await aprobarPublicacion(id, usuario?.correo ?? 'admin');
    await recargar();
    setProcesandoId(null);
    mostrarExito('Publicación aprobada.');
  };

  const rechazar = async (id) => {
    const motivo = window.prompt('Motivo del rechazo (visible para el estudiante):');
    if (!motivo || !motivo.trim()) return;
    setProcesandoId(id);
    await rechazarPublicacion(id, usuario?.correo ?? 'admin', motivo.trim());
    await recargar();
    setProcesandoId(null);
    mostrarExito('Publicación rechazada.');
  };

  const agregarCategoria = async (e) => {
    e.preventDefault();
    const cfg = await agregarCategoriaConfig(nuevaCategoria);
    setCategorias(cfg.categorias);
    setNuevaCategoria('');
    mostrarExito('Categoría agregada.');
  };

  const eliminarCategoria = async (cat) => {
    const cfg = await eliminarCategoriaConfig(cat);
    setCategorias(cfg.categorias);
    mostrarInfo('Categoría eliminada.');
  };

  const agregarCarrera = async (e) => {
    e.preventDefault();
    const cfg = await agregarCarreraConfig(nuevaCarrera);
    setCarreras(cfg.carreras);
    setNuevaCarrera('');
    mostrarExito('Carrera agregada.');
  };

  const eliminarCarrera = async (carr) => {
    const cfg = await eliminarCarreraConfig(carr);
    setCarreras(cfg.carreras);
    mostrarInfo('Carrera eliminada.');
  };

  // --- CÁLCULOS MATEMÁTICOS ---
  const totalArticulos = inventario.length;
  const enCustodia = inventario.filter(item => item.estadoRegistro === "En Custodia").length;
  const valorRetenido = inventario
    .filter(item => item.estadoRegistro === "En Custodia")
    .reduce((acumulador, item) => acumulador + Number(item.precio), 0);

  return (
    <RutaProtegida requiereAuth requiereAdmin>
    <main className="min-h-screen p-8 max-w-6xl mx-auto font-sans">

      {/* CABECERA Y NAVEGADOR DE PESTAÑAS */}
      <div className="mb-6 border-b pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-black text-[#005da4] uppercase tracking-tighter">Panel de Control</h1>
          <p className="text-gray-600 mt-2">Gestión interna y configuración del sistema.</p>
        </div>
        
        <div className="flex bg-gray-100 rounded-lg p-1 overflow-x-auto max-w-full">
          <button
            onClick={() => setPestanaActiva('inventario')}
            className={`px-6 py-2 rounded-md text-sm font-bold transition whitespace-nowrap ${pestanaActiva === 'inventario' ? 'bg-white text-[#005da4] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Inventario
          </button>
          <button
            onClick={() => setPestanaActiva('moderacion')}
            className={`px-6 py-2 rounded-md text-sm font-bold transition flex items-center gap-2 whitespace-nowrap ${pestanaActiva === 'moderacion' ? 'bg-white text-[#005da4] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Moderación
            {pendientes.length > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                {pendientes.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setPestanaActiva('configuracion')}
            className={`px-6 py-2 rounded-md text-sm font-bold transition whitespace-nowrap ${pestanaActiva === 'configuracion' ? 'bg-white text-[#005da4] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Ajustes del Sistema
          </button>
        </div>
      </div>

      {/* --- VISTA 1: INVENTARIO (Solo se muestra si la pestaña activa es 'inventario') --- */}
      {pestanaActiva === 'inventario' && (
        <div>
          {/* Tarjetas de Métricas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg border-t-4 border-[#00c0f3] shadow-sm">
              <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Total Registros</h3>
              <p className="text-3xl font-black text-[#0a233f]">{totalArticulos}</p>
            </div>
            <div className="bg-white p-6 rounded-lg border-t-4 border-green-500 shadow-sm">
              <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Artículos en Custodia</h3>
              <p className="text-3xl font-black text-[#0a233f]">{enCustodia}</p>
            </div>
            <div className="bg-white p-6 rounded-lg border-t-4 border-[#ffe06a] shadow-sm">
              <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Valor Retenido</h3>
              <p className="text-3xl font-black text-[#0a233f]">₡ {valorRetenido.toLocaleString()}</p>
            </div>
          </div>

          {/* Tabla de Gestión */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {cargandoInventario ? (
              <div className="p-4 space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-12 bg-gray-200 rounded animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-[600px] w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0a233f] text-white text-xs uppercase tracking-widest">
                      <th className="p-4 font-semibold">ID</th>
                      <th className="p-4 font-semibold">Producto</th>
                      <th className="p-4 font-semibold">Vendedor</th>
                      <th className="p-4 font-semibold">Estado</th>
                      <th className="p-4 font-semibold text-right">Acción</th>
                      <th className="p-4 font-semibold text-right">Eliminar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-sm">
                    {inventario.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 transition">
                        <td className="p-4 text-gray-500 font-mono text-xs">{item.id.slice(0, 8)}...</td>
                        <td className="p-4 font-bold text-[#005da4]">{item.nombre}</td>
                        <td className="p-4 text-gray-600">{item.vendedor}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            item.estadoRegistro === 'En Custodia'
                              ? 'bg-green-100 text-green-800 border border-green-200'
                              : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                          }`}>
                            {item.estadoRegistro}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          {item.estadoRegistro !== 'En Custodia' ? (
                            <button
                              onClick={() => recibirFisico(item.id)}
                              className="bg-[#00c0f3] text-white px-4 py-1.5 rounded font-bold hover:bg-[#005da4] transition shadow-sm text-xs min-w-[110px]"
                            >
                              Recibir Físico
                            </button>
                          ) : (
                            <span className="text-gray-400 font-bold text-xs">Recibido ✓</span>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => setIdEliminar(item.id)}
                            className="bg-red-500 text-white px-4 py-1.5 rounded font-bold hover:bg-red-600 transition shadow-sm text-xs min-w-[90px]"
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {inventario.length === 0 && (
                  <div className="p-8 text-center text-gray-500">No hay artículos registrados en el sistema.</div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- VISTA 2: MODERACIÓN --- */}
      {pestanaActiva === 'moderacion' && (
        <div>
          <div className="bg-white p-6 rounded-lg border-t-4 border-red-500 shadow-sm mb-6">
            <h2 className="text-xl font-bold text-[#005da4] mb-2">Cola de moderación</h2>
            <p className="text-gray-600 text-sm">
              Como representamos a una institución pública, cada publicación debe ser revisada antes
              de aparecer en el catálogo. Verifica que la imagen, descripción y datos sean apropiados.
            </p>
          </div>

          {cargandoInventario ? (
            <div className="bg-white p-12 rounded-lg border border-gray-200 text-center text-gray-500">
              Cargando pendientes...
            </div>
          ) : pendientes.length === 0 ? (
            <div className="bg-white p-12 rounded-lg border border-gray-200 text-center">
              <span className="text-5xl mb-3 block">✓</span>
              <p className="text-lg font-bold text-gray-700">No hay publicaciones pendientes</p>
              <p className="text-gray-500 text-sm">La cola está al día. Buen trabajo.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendientes.map((item) => {
                const ph = placeholderDe(item.categoria);
                return (
                  <article
                    key={item.id}
                    className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden flex flex-col md:flex-row"
                  >
                    {/* Imagen / placeholder */}
                    {item.imagen ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.imagen}
                        alt={item.nombre}
                        className="w-full md:w-48 h-48 object-cover bg-gray-50 flex-shrink-0"
                      />
                    ) : (
                      <div className={`w-full md:w-48 h-48 ${ph.bg} flex items-center justify-center text-6xl border-r ${ph.border} flex-shrink-0`}>
                        {ph.emoji}
                      </div>
                    )}

                    <div className="p-5 flex-grow flex flex-col">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded uppercase bg-blue-100 text-blue-800">
                          {item.tipo}
                        </span>
                        <span className="text-xs text-gray-400 font-mono">{item.id}</span>
                        <span className="text-xs text-gray-500">
                          enviado el {item.creadoEn ? new Date(item.creadoEn).toLocaleDateString('es-CR') : 's/f'}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#005da4] mb-1">{item.nombre}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-3">{item.descripcion}</p>

                      <div className="text-xs text-gray-500 grid grid-cols-2 gap-x-4 gap-y-1 mb-4">
                        <p><strong>Categoría:</strong> {item.categoria}</p>
                        <p><strong>Carrera:</strong> {item.carrera}</p>
                        <p><strong>Precio:</strong> ₡{Number(item.precio).toLocaleString()}</p>
                        <p><strong>Vendedor:</strong> {item.vendedor}</p>
                        {item.vendedorCorreo && (
                          <p className="col-span-2"><strong>Correo:</strong> {item.vendedorCorreo}</p>
                        )}
                      </div>

                      <div className="mt-auto flex flex-wrap gap-2">
                        <button
                          onClick={() => aprobar(item.id)}
                          disabled={procesandoId === item.id}
                          className="bg-green-600 text-white px-4 py-2 rounded font-bold text-sm hover:bg-green-700 transition shadow-sm min-w-[100px] disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          {procesandoId === item.id ? '...' : '✓ Aprobar'}
                        </button>
                        <button
                          onClick={() => rechazar(item.id)}
                          disabled={procesandoId === item.id}
                          className="bg-red-600 text-white px-4 py-2 rounded font-bold text-sm hover:bg-red-700 transition shadow-sm min-w-[100px] disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          {procesandoId === item.id ? '...' : '✕ Rechazar'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* --- VISTA 3: CONFIGURACIÓN DEL SISTEMA --- */}
      {pestanaActiva === 'configuracion' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* GESTOR DE CATEGORÍAS */}
          <div className="bg-white p-6 rounded-lg border-t-4 border-[#005da4] shadow-sm">
            <h2 className="text-xl font-bold text-[#005da4] mb-4">Categorías del Catálogo</h2>
            
            <form onSubmit={agregarCategoria} className="flex gap-2 mb-6">
              <input 
                type="text" 
                value={nuevaCategoria}
                onChange={(e) => setNuevaCategoria(e.target.value)}
                placeholder="Nueva categoría..."
                className="flex-grow px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00c0f3]"
              />
              <button type="submit" className="bg-[#005da4] text-white px-4 py-2 rounded font-bold hover:bg-[#00c0f3] transition">
                Agregar
              </button>
            </form>

            <ul className="space-y-2">
              {categorias.map((cat, index) => (
                <li key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded border border-gray-100">
                  <span className="font-semibold text-gray-700">{cat}</span>
                  <button onClick={() => eliminarCategoria(cat)} className="text-red-500 hover:text-red-700 text-sm font-bold">
                    Eliminar
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* GESTOR DE CARRERAS */}
          <div className="bg-white p-6 rounded-lg border-t-4 border-[#ffe06a] shadow-sm">
            <h2 className="text-xl font-bold text-[#005da4] mb-4">Carreras de la Sede</h2>
            
            <form onSubmit={agregarCarrera} className="flex gap-2 mb-6">
              <input 
                type="text" 
                value={nuevaCarrera}
                onChange={(e) => setNuevaCarrera(e.target.value)}
                placeholder="Nueva carrera..."
                className="flex-grow px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#ffe06a]"
              />
              <button type="submit" className="bg-[#ffe06a] text-[#005da4] px-4 py-2 rounded font-bold hover:bg-yellow-400 transition">
                Agregar
              </button>
            </form>

            <ul className="space-y-2">
              {carreras.map((carr, index) => (
                <li key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded border border-gray-100">
                  <span className="font-semibold text-gray-700">{carr}</span>
                  <button onClick={() => eliminarCarrera(carr)} className="text-red-500 hover:text-red-700 text-sm font-bold">
                    Eliminar
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>
      )}

      <ModalConfirmar
        abierto={idEliminar !== null}
        titulo="Eliminar registro"
        mensaje="¿Eliminar este registro permanentemente?"
        textoConfirmar="Eliminar"
        onConfirmar={async () => {
          await eliminarPublicacion(idEliminar);
          setIdEliminar(null);
          await recargar();
          mostrarInfo('Registro eliminado.');
        }}
        onCancelar={() => setIdEliminar(null)}
      />
    </main>
    </RutaProtegida>
  );
}