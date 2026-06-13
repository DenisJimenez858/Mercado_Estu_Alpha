import { publicacionesIniciales } from '../data/datos';

const KEY = 'inventarioUmarket';

function leer() {
  if (typeof window === 'undefined') return [...publicacionesIniciales];
  const data = JSON.parse(localStorage.getItem(KEY));
  return data ?? [...publicacionesIniciales];
}

function escribir(lista) {
  localStorage.setItem(KEY, JSON.stringify(lista));
}

export async function getPublicaciones({
  ordenarPorRecientes = true,
  soloAprobadas = false,
} = {}) {
  let lista = leer();
  if (soloAprobadas) lista = lista.filter((p) => p.estadoModeracion === 'Aprobado');
  if (!ordenarPorRecientes) return lista;
  return [...lista].sort((a, b) => {
    const fa = a.creadoEn ?? '';
    const fb = b.creadoEn ?? '';
    return fb.localeCompare(fa);
  });
}

export async function getPublicacion(id) {
  return leer().find((p) => p.id === id) ?? null;
}

export async function crearPublicacion(datos) {
  const nueva = {
    id: `item-${Date.now()}`,
    creadoEn: new Date().toISOString(),
    estadoRegistro: 'Registrado',
    integridad: 'Por definir',
    imagen: null,
    estadoModeracion: 'Pendiente',
    ...datos,
  };
  const lista = leer();
  escribir([nueva, ...lista]);
  return nueva;
}

export async function actualizarEstado(id, estadoRegistro) {
  const lista = leer();
  const actualizada = lista.map((p) => (p.id === id ? { ...p, estadoRegistro } : p));
  escribir(actualizada);
  return actualizada.find((p) => p.id === id);
}

export async function getMisPublicaciones(usuario) {
  if (!usuario) return [];
  const lista = await getPublicaciones();
  const correo = usuario.correo;
  const nombre = usuario.nombre.toLowerCase();
  return lista.filter((item) => {
    if (item.vendedorCorreo) return item.vendedorCorreo === correo;
    return item.vendedor && item.vendedor.toLowerCase() === nombre;
  });
}

// --- Moderación ---

export async function getPendientes() {
  const lista = leer().filter((p) => p.estadoModeracion === 'Pendiente');
  return [...lista].sort((a, b) => (a.creadoEn ?? '').localeCompare(b.creadoEn ?? ''));
}

export async function aprobarPublicacion(id, revisorCorreo) {
  const lista = leer();
  const actualizada = lista.map((p) =>
    p.id === id
      ? {
          ...p,
          estadoModeracion: 'Aprobado',
          revisadoPor: revisorCorreo,
          revisadoEn: new Date().toISOString(),
          motivoRechazo: null,
        }
      : p
  );
  escribir(actualizada);
  return actualizada.find((p) => p.id === id);
}

export async function rechazarPublicacion(id, revisorCorreo, motivo) {
  const lista = leer();
  const actualizada = lista.map((p) =>
    p.id === id
      ? {
          ...p,
          estadoModeracion: 'Rechazado',
          revisadoPor: revisorCorreo,
          revisadoEn: new Date().toISOString(),
          motivoRechazo: motivo,
        }
      : p
  );
  escribir(actualizada);
  return actualizada.find((p) => p.id === id);
}
