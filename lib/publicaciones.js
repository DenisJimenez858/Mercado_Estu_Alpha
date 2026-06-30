import { createClient } from './supabase';

const supabase = createClient();

const SELECT_CON_RELACIONES = '*, categorias(nombre), carreras(nombre)';

function mapPublicacion(row) {
  if (!row) return null;
  return {
    id: row.id,
    tipo: row.tipo,
    nombre: row.nombre,
    descripcion: row.descripcion,
    categoria: row.categorias?.nombre ?? null,
    carrera: row.carreras?.nombre ?? null,
    precio: row.precio,
    vendedor: row.vendedor_nombre,
    vendedorCorreo: row.vendedor_correo,
    telefono: row.vendedor_telefono,
    imagen: row.imagen_url,
    creadoEn: row.created_at,
    estadoRegistro: row.estado_registro,
    integridad: row.integridad,
    estadoModeracion: row.estado_moderacion,
    motivoRechazo: row.motivo_rechazo,
    revisadoPor: row.revisado_por,
    revisadoEn: row.revisado_en,
  };
}

export async function getPublicaciones({
  ordenarPorRecientes = true,
  soloAprobadas = false,
} = {}) {
  let query = supabase.from('publicaciones').select(SELECT_CON_RELACIONES);

  if (soloAprobadas) query = query.eq('estado_moderacion', 'Aprobado');
  if (ordenarPorRecientes) query = query.order('created_at', { ascending: false });

  const { data, error } = await query;
  if (error) {
    console.error('getPublicaciones:', error);
    return [];
  }
  return data.map(mapPublicacion);
}

export async function getPublicacion(id) {
  const { data, error } = await supabase
    .from('publicaciones')
    .select(SELECT_CON_RELACIONES)
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('getPublicacion:', error);
    return null;
  }
  return mapPublicacion(data);
}

export async function crearPublicacion(datos) {
  const { data: categoria, error: errorCategoria } = await supabase
    .from('categorias')
    .select('id')
    .eq('nombre', datos.categoria)
    .maybeSingle();

  if (errorCategoria || !categoria) {
    console.error('crearPublicacion (categoria):', errorCategoria);
    return null;
  }

  const { data: carrera, error: errorCarrera } = await supabase
    .from('carreras')
    .select('id')
    .eq('nombre', datos.carrera)
    .maybeSingle();

  if (errorCarrera || !carrera) {
    console.error('crearPublicacion (carrera):', errorCarrera);
    return null;
  }

  const { data, error } = await supabase
    .from('publicaciones')
    .insert({
      tipo: datos.tipo,
      nombre: datos.nombre,
      descripcion: datos.descripcion,
      categoria_id: categoria.id,
      carrera_id: carrera.id,
      precio: datos.precio,
      vendedor_nombre: datos.vendedor,
      vendedor_correo: datos.vendedorCorreo,
      vendedor_telefono: datos.telefono,
      imagen_url: datos.imagen,
    })
    .select(SELECT_CON_RELACIONES)
    .single();

  if (error) {
    console.error('crearPublicacion:', error);
    return null;
  }
  return mapPublicacion(data);
}

export async function actualizarEstado(id, estadoRegistro) {
  const { data, error } = await supabase
    .from('publicaciones')
    .update({ estado_registro: estadoRegistro })
    .eq('id', id)
    .select(SELECT_CON_RELACIONES)
    .maybeSingle();

  if (error) {
    console.error('actualizarEstado:', error);
    return null;
  }
  return mapPublicacion(data);
}

export async function getMisPublicaciones(usuario) {
  if (!usuario) return [];

  const { data, error } = await supabase
    .from('publicaciones')
    .select(SELECT_CON_RELACIONES)
    .eq('vendedor_correo', usuario.correo)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('getMisPublicaciones:', error);
    return [];
  }
  return data.map(mapPublicacion);
}

// --- Moderación ---

export async function getPendientes() {
  const { data, error } = await supabase
    .from('publicaciones')
    .select(SELECT_CON_RELACIONES)
    .eq('estado_moderacion', 'Pendiente')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('getPendientes:', error);
    return [];
  }
  return data.map(mapPublicacion);
}

export async function aprobarPublicacion(id, revisorCorreo) {
  const { data, error } = await supabase
    .from('publicaciones')
    .update({
      estado_moderacion: 'Aprobado',
      revisado_por: revisorCorreo,
      revisado_en: new Date().toISOString(),
      motivo_rechazo: null,
    })
    .eq('id', id)
    .select(SELECT_CON_RELACIONES)
    .maybeSingle();

  if (error) {
    console.error('aprobarPublicacion:', error);
    return null;
  }
  return mapPublicacion(data);
}

export async function rechazarPublicacion(id, revisorCorreo, motivo) {
  const { data, error } = await supabase
    .from('publicaciones')
    .update({
      estado_moderacion: 'Rechazado',
      revisado_por: revisorCorreo,
      revisado_en: new Date().toISOString(),
      motivo_rechazo: motivo,
    })
    .eq('id', id)
    .select(SELECT_CON_RELACIONES)
    .maybeSingle();

  if (error) {
    console.error('rechazarPublicacion:', error);
    return null;
  }
  return mapPublicacion(data);
}

// --- Eliminación y edición ---

export async function eliminarPublicacion(id) {
  const { data: pub } = await supabase
    .from('publicaciones')
    .select('imagen_url')
    .eq('id', id)
    .maybeSingle();

  if (pub?.imagen_url) {
    const { eliminarImagen } = await import('./storage');
    await eliminarImagen(pub.imagen_url);
  }

  const { error } = await supabase
    .from('publicaciones')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('eliminarPublicacion:', error);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function editarPublicacion(id, datos) {
  const { data: categoria, error: errorCategoria } = await supabase
    .from('categorias')
    .select('id')
    .eq('nombre', datos.categoria)
    .maybeSingle();

  if (errorCategoria || !categoria) {
    console.error('editarPublicacion (categoria):', errorCategoria);
    return null;
  }

  const { data: carrera, error: errorCarrera } = await supabase
    .from('carreras')
    .select('id')
    .eq('nombre', datos.carrera)
    .maybeSingle();

  if (errorCarrera || !carrera) {
    console.error('editarPublicacion (carrera):', errorCarrera);
    return null;
  }

  const { data, error } = await supabase
    .from('publicaciones')
    .update({
      tipo: datos.tipo,
      nombre: datos.nombre,
      descripcion: datos.descripcion,
      categoria_id: categoria.id,
      carrera_id: carrera.id,
      precio: datos.precio,
      vendedor_nombre: datos.vendedor,
      vendedor_correo: datos.vendedorCorreo,
      vendedor_telefono: datos.telefono,
      imagen_url: datos.imagen,
      estado_moderacion: 'Pendiente',
      motivo_rechazo: null,
      revisado_por: null,
      revisado_en: null,
    })
    .eq('id', id)
    .select(SELECT_CON_RELACIONES)
    .maybeSingle();

  if (error) {
    console.error('editarPublicacion:', error);
    return null;
  }
  return mapPublicacion(data);
}
