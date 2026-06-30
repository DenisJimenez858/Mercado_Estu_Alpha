"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../lib/AuthContext';
import { useToast } from '../../../lib/ToastContext';
import { getPublicacion, editarPublicacion } from '../../../lib/publicaciones';
import { getConfig } from '../../../lib/config';
import { subirImagen } from '../../../lib/storage';
import RutaProtegida from '../../../components/RutaProtegida';

const MAX_TAMANO_MB = 5;

export default function EditarPublicacion() {
  const router = useRouter();
  const { id } = useParams();
  const { usuario, cargando: cargandoAuth } = useAuth();
  const { mostrarExito, mostrarError } = useToast();

  const [cargando, setCargando] = useState(true);
  const [publicacion, setPublicacion] = useState(null);
  const [enviando, setEnviando] = useState(false);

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
  const [previewUrl, setPreviewUrl] = useState(null);
  const [imagenExistente, setImagenExistente] = useState(null);
  const [errorImagen, setErrorImagen] = useState('');
  const inputArchivoRef = useRef(null);

  const [nombreVendedor, setNombreVendedor] = useState('');
  const [telefono, setTelefono] = useState('');

  // El archivo local tiene prioridad sobre la URL pegada, y esta sobre la imagen ya guardada
  const imagenFinal = previewUrl || urlImagen.trim() || imagenExistente || null;

  useEffect(() => {
    Promise.all([getPublicacion(id), getConfig()]).then(([item, cfg]) => {
      setPublicacion(item);
      setCategoriasDisponibles(cfg.categorias);
      setCarrerasDisponibles(cfg.carreras);

      if (item) {
        setNombreProducto(item.nombre);
        setPrecio(String(item.precio));
        setTipo(item.tipo);
        setCategoria(item.categoria ?? '');
        setCarrera(item.carrera ?? '');
        setDescripcion(item.descripcion);
        setNombreVendedor(item.vendedor);
        setTelefono(item.telefono ?? '');

        if (item.imagen) {
          if (item.imagen.startsWith('http')) {
            setUrlImagen(item.imagen);
          } else {
            setImagenExistente(item.imagen);
          }
        }
      }

      setCargando(false);
    });
  }, [id]);

  // Libera el blob URL anterior cuando cambia o al desmontar
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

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

  const manejarArchivo = (e) => {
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

    setArchivoImagen(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const quitarImagen = () => {
    setArchivoImagen(null);
    setPreviewUrl(null);
    setUrlImagen('');
    setImagenExistente(null);
    setErrorImagen('');
    if (inputArchivoRef.current) inputArchivoRef.current.value = '';
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);

    let imagenParaGuardar = null;
    if (archivoImagen) {
      const urlSubida = await subirImagen(archivoImagen);
      if (!urlSubida) {
        setEnviando(false);
        mostrarError('No se pudo subir la imagen.');
        return;
      }
      imagenParaGuardar = urlSubida;
    } else if (urlImagen.trim()) {
      imagenParaGuardar = urlImagen.trim();
    } else if (imagenExistente) {
      imagenParaGuardar = imagenExistente;
    }

    const resultado = await editarPublicacion(id, {
      tipo,
      nombre: nombreProducto,
      descripcion,
      categoria,
      carrera,
      precio: Number(precio),
      vendedor: nombreVendedor,
      vendedorCorreo: usuario?.correo ?? null,
      telefono,
      imagen: imagenParaGuardar,
    });

    if (!resultado) {
      setEnviando(false);
      mostrarError('No se pudo actualizar.');
      return;
    }

    mostrarExito('Publicación actualizada. Fue re-enviada a moderación.');
    setTimeout(() => router.push('/perfil'), 2000);
  };

  const esDueno = Boolean(publicacion) && Boolean(usuario) && publicacion.vendedorCorreo === usuario.correo;

  return (
    <RutaProtegida requiereAuth>
    <main className="min-h-screen p-8 max-w-3xl mx-auto relative overflow-hidden">
      {(cargando || cargandoAuth) ? (
        <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-[#00c0f3] text-center text-gray-500">
          Cargando...
        </div>
      ) : (!publicacion || !esDueno) ? (
        <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-red-400 text-center">
          <p className="text-lg font-bold text-gray-700 mb-2">
            {!publicacion ? 'Publicación no encontrada.' : 'No tienes permiso para editar esta publicación.'}
          </p>
          <Link href="/perfil" className="text-[#005da4] font-bold hover:underline">
            Volver a Mi Perfil
          </Link>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-[#00c0f3]">
          <h1 className="text-3xl font-black text-[#005da4] uppercase tracking-tighter mb-2">Editar Publicación</h1>
          <p className="text-gray-600 mb-8 border-b pb-4">
            Actualiza los datos de tu publicación. Los cambios vuelven a pasar por revisión administrativa.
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
                  className="block w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-bold file:bg-[#005da4] file:text-white hover:file:bg-[#00c0f3] file:cursor-pointer cursor-pointer disabled:opacity-50"
                />
                <p className="text-xs text-gray-400 mt-2">
                  Máximo {MAX_TAMANO_MB} MB.
                </p>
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
                      {archivoImagen ? 'Imagen lista para subir.' : 'Imagen externa por URL.'}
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
              disabled={enviando}
              className={`w-full text-white font-bold py-3 px-4 rounded transition mt-8 shadow-sm ${enviando ? 'bg-green-500 cursor-not-allowed' : 'bg-[#005da4] hover:bg-[#00c0f3]'}`}
            >
              {enviando ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </form>
        </div>
      )}
    </main>
    </RutaProtegida>
  );
}
