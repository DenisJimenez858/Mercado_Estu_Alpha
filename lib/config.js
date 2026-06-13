const KEY = 'configuracionUmarket';

const CONFIG_DEFAULT = {
  categorias: ['Electrónica', 'Libros', 'Servicios', 'General', 'Laboratorio'],
  carreras: ['Informática', 'Turismo', 'Educación', 'General'],
};

function leer() {
  if (typeof window === 'undefined') return { ...CONFIG_DEFAULT };
  const data = JSON.parse(localStorage.getItem(KEY));
  if (data) return data;
  localStorage.setItem(KEY, JSON.stringify(CONFIG_DEFAULT));
  return { ...CONFIG_DEFAULT };
}

function escribir(config) {
  localStorage.setItem(KEY, JSON.stringify(config));
}

export async function getConfig() {
  return leer();
}

export async function agregarCategoria(nombre) {
  const config = leer();
  const limpio = nombre.trim();
  if (!limpio || config.categorias.includes(limpio)) return config;
  const actualizada = { ...config, categorias: [...config.categorias, limpio] };
  escribir(actualizada);
  return actualizada;
}

export async function eliminarCategoria(nombre) {
  const config = leer();
  const actualizada = { ...config, categorias: config.categorias.filter((c) => c !== nombre) };
  escribir(actualizada);
  return actualizada;
}

export async function agregarCarrera(nombre) {
  const config = leer();
  const limpio = nombre.trim();
  if (!limpio || config.carreras.includes(limpio)) return config;
  const actualizada = { ...config, carreras: [...config.carreras, limpio] };
  escribir(actualizada);
  return actualizada;
}

export async function eliminarCarrera(nombre) {
  const config = leer();
  const actualizada = { ...config, carreras: config.carreras.filter((c) => c !== nombre) };
  escribir(actualizada);
  return actualizada;
}
