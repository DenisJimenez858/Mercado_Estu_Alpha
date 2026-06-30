"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/AuthContext';
import { crearPublicacion } from '../../lib/publicaciones';
import { getConfig } from '../../lib/config';
import { comprimirImagen } from '../../lib/funciones';
import RutaProtegida from '../../components/RutaProtegida';

const MAX_TAMANO_MB = 5;

export default function Registro() {
  const router = useRouter();
  const { usuario } = useAuth();

  const [mostrarExito, setMostrarExito] = useState(false);

  const [categoriasDisponibles, setCategoriasDisponibles] = useState([]);
  const [carrerasDisponibles, setCarrerasDisponibles] = useState([]);

  const [nombreProducto, setNombreProducto] = useState('');
  const [precio, setPrecio] = useState('');
  const [tipo, setTipo] = useState('producto');

  const [carrera, setCarrera] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const [urlImagen, setUrlImagen] = useState('');
  const [archivoImagen, setArchivoImagen] = useState(null);
  const [errorImagen, setErrorImagen] = useState('');
  const [procesandoImagen, setProcesandoImagen] = useState(false);
  const inputArchivoRef = useRef(null);

  const [nombreVendedor, setNombreVendedor] = useState('');
  const [telefono, setTelefono] = useState('');

  // El archivo local tiene prioridad sobre la URL pegada
  const imagenFinal = archivoImagen || urlImagen.trim() || null;

  useEffect(() => {
    getConfig().then((cfg) => {
      setCategoriasDisponibles(cfg.categorias);
      setCarrerasDisponibles(cfg.carreras);
    });
  }, []);

  useEffect(() => {
    if (usuario?.nombre) setNombreVendedor(usuario.nombre);
  }, [usuario]);

  const manejarNombre = (e) => {
    const valorLimpio = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
    setNombreVendedor(valorLimpio);
  };

  const manejarTelefono = (e) => {
    let valor = e.target.value.replace(/\D/g, "");
    if (valor.length > 8) valor = valor.slice(0, 8);
    if (valor.length > 4) valor = `${valor.slice(0, 4)}-${valor.slice(4)}`;
    setTelefono(valor);
  };

  const manejarArchivo = async (e) => {
    const file = e.target.files?.[0];
    setErrorImagen('');
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorImagen('El archivo debe ser una imagen (PNG, JPG, WEBP).');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_TAMANO_MB * 1024 * 1024) {
      setErrorImagen(`La imagen no puede pesar más de ${MAX_TAMANO_MB} MB.`);
      e.target.value = '';
      return;
    }

    setProcesandoImagen(true);
    try {
      const dataURL = await comprimirImagen(file);
      setArchivoImagen(dataURL);
    } catch (err) {
      setErrorImagen(err.message || 'No se pudo procesar la imagen.');
    } finally {
      setProcesandoImagen(false);
    }
  };

  const quitarImagen = () => {
    setArchivoImagen(null);
    setUrlImagen('');
    setErrorImagen('');
    if (inputArchivoRef.current) inputArchivoRef.current.value = '';
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();

    await crearPublicacion({
      tipo,
      nombre: nombreProducto,
      descripcion,
      categoria,
      carrera,
      precio: Number(precio),
      vendedor: nombreVendedor,
      vendedorCorreo: usuario?.correo ?? null,
      telefono,
      imagen: imagenFinal,
    });

    setMostrarExito(true);
    setTimeout(() => router.push('/catalogo'), 2000);
  };

  return (
    <RutaProtegida requiereAuth>
    <main className="min-h-screen p-8 max-w-3xl mx-auto relative overflow-hidden">
      <div className={`fixed top-24 right-8 z-50 bg-green-500 text-white px-6 py-4 rounded-lg shadow-2xl font-bold flex items-start gap-3 transition-transform duration-500 max-w-sm ${mostrarExito ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
        <span className="text-2xl">✓</span>
        <div>
          <p className="text-sm uppercase tracking-wider opacity-80">Registro enviado</p>
          <p>Tu publicación quedó en revisión. Un administrador la aprobará antes de aparecer en el catálogo.</p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-[#00c0f3]">
        <h1 className="text-3xl font-black text-[#005da4] uppercase tracking-tighter mb-2">Publicar Artículo</h1>
        <p className="text-gray-600 mb-8 border-b pb-4">
          Llena los datos para registrar tu artículo en la oficina administrativa.
        </p>

        <form onSubmit={manejarSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-bold mb-2 text-sm">Nombre del Producto/Servicio</label>
              <input type="text" value={nombreProducto} onChange={(e) => setNombreProducto(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00c0f3]" placeholder="Ej. Calculadora Casio" required />
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-2 text-sm">Precio (₡)</label>
              <input type="number" min="1" value={precio} onChange={(e) => setPrecio(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00c0f3]" placeholder="Ej. 15000" required />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 font-bold mb-2 text-sm">Tipo</label>
              <select value={tipo} onChange={(e) => setTipo(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00c0f3] bg-white" required>
                <option value="producto">Artículo Físico</option>
                <option value="servicio">Servicio</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2 text-sm">Categoría</label>
              <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00c0f3] bg-white" required>
                <option value="">Selecciona...</option>
                {categoriasDisponibles.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2 text-sm">Carrera</label>
              <select value={carrera} onChange={(e) => setCarrera(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00c0f3] bg-white" required>
                <option value="">Selecciona...</option>
                {carrerasDisponibles.map((carr) => (
                  <option key={carr} value={carr}>{carr}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2">
            <label className="block text-gray-700 font-bold mb-2 text-sm">Descripción del Estado</label>
            <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00c0f3]" rows="3" placeholder="Describe detalles..." required></textarea>
          </div>

          <div className="pt-2 border-t mt-4">
            <label className="block text-gray-700 font-bold mb-2 text-sm">
              Imagen del producto <span className="text-gray-400 font-normal">(opcional)</span>
            </label>

            {/* Subir desde el equipo */}
            <div className="bg-gray-50 border border-gray-200 rounded p-3 mb-3">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                Desde tu equipo
              </label>
              <input
                ref={inputArchivoRef}
                type="file"
                accept="image/*"
                onChange={manejarArchivo}
                disabled={procesandoImagen}
                className="block w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-bold file:bg-[#005da4] file:text-white hover:file:bg-[#00c0f3] file:cursor-pointer cursor-pointer disabled:opacity-50"
              />
              <p className="text-xs text-gray-400 mt-2">
                Máximo {MAX_TAMANO_MB} MB. Se reduce automáticamente a 800px de ancho.
              </p>
              {procesandoImagen && (
                <p className="text-xs text-blue-600 mt-2 font-semibold">Procesando imagen...</p>
              )}
            </div>

            {/* O pegar URL */}
            <div className="bg-gray-50 border border-gray-200 rounded p-3">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                O pegar una URL
              </label>
              <input
                type="url"
                value={urlImagen}
                onChange={(e) => setUrlImagen(e.target.value)}
                disabled={archivoImagen !== null}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00c0f3] disabled:bg-gray-100 disabled:cursor-not-allowed"
                placeholder="https://..."
              />
              {archivoImagen && (
                <p className="text-xs text-gray-500 mt-2 italic">
                  Usando la imagen subida. Quita la imagen para volver a pegar una URL.
                </p>
              )}
            </div>

            {errorImagen && (
              <p className="text-sm text-red-600 mt-2 font-semibold">{errorImagen}</p>
            )}

            {/* Preview */}
            {imagenFinal && (
              <div className="mt-3 flex items-start gap-3 bg-white border border-gray-200 rounded p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imagenFinal}
                  alt="Vista previa"
                  className="h-24 w-24 object-cover rounded border border-gray-200 bg-gray-50"
                  onError={() => setErrorImagen('No se pudo cargar la imagen de la URL.')}
                />
                <div className="flex-grow">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Vista previa</p>
                  <p className="text-xs text-gray-500">
                    {archivoImagen ? 'Imagen comprimida lista para guardar.' : 'Imagen externa por URL.'}
                  </p>
                  <button
                    type="button"
                    onClick={quitarImagen}
                    className="text-red-500 hover:text-red-700 text-xs font-bold mt-2"
                  >
                    Quitar imagen
                  </button>
                </div>
              </div>
            )}

            {!imagenFinal && (
              <p className="text-xs text-gray-400 mt-2">
                Si no agregas imagen se muestra un ícono según la categoría.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4 mt-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
            <div>
              <label className="block text-gray-700 font-bold mb-2 text-sm">Tu Nombre (Solo letras)</label>
              <input type="text" value={nombreVendedor} onChange={manejarNombre} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00c0f3]" placeholder="Ej. Juan Perez" required />
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-2 text-sm">Teléfono (8 dígitos)</label>
              <input type="text" value={telefono} onChange={manejarTelefono} className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00c0f3]" placeholder="0000-0000" required />
            </div>
          </div>

          <button
            type="submit"
            disabled={mostrarExito}
            className={`w-full text-white font-bold py-3 px-4 rounded transition mt-8 shadow-sm ${mostrarExito ? 'bg-green-500 cursor-not-allowed' : 'bg-[#005da4] hover:bg-[#00c0f3]'}`}
          >
            {mostrarExito ? 'Procesando...' : 'Publicar Registro'}
          </button>
        </form>
      </div>
    </main>
    </RutaProtegida>
  );
}
