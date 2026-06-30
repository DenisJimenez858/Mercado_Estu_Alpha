import { createClient } from './supabase';

const supabase = createClient();

export async function getConfig() {
  const [categoriasRes, carrerasRes] = await Promise.all([
    supabase.from('categorias').select('nombre').order('nombre'),
    supabase.from('carreras').select('nombre').order('nombre'),
  ]);

  if (categoriasRes.error) console.error('getConfig (categorias):', categoriasRes.error);
  if (carrerasRes.error) console.error('getConfig (carreras):', carrerasRes.error);

  return {
    categorias: (categoriasRes.data ?? []).map((c) => c.nombre),
    carreras: (carrerasRes.data ?? []).map((c) => c.nombre),
  };
}

export async function agregarCategoria(nombre) {
  const limpio = nombre.trim();
  if (limpio) {
    const { error } = await supabase.from('categorias').insert({ nombre: limpio });
    if (error && error.code !== '23505') console.error('agregarCategoria:', error);
  }
  return getConfig();
}

export async function eliminarCategoria(nombre) {
  const { error } = await supabase.from('categorias').delete().eq('nombre', nombre);
  if (error) console.error('eliminarCategoria:', error);
  return getConfig();
}

export async function agregarCarrera(nombre) {
  const limpio = nombre.trim();
  if (limpio) {
    const { error } = await supabase.from('carreras').insert({ nombre: limpio });
    if (error && error.code !== '23505') console.error('agregarCarrera:', error);
  }
  return getConfig();
}

export async function eliminarCarrera(nombre) {
  const { error } = await supabase.from('carreras').delete().eq('nombre', nombre);
  if (error) console.error('eliminarCarrera:', error);
  return getConfig();
}
