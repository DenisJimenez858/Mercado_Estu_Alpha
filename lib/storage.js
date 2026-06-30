import { createClient } from './supabase';

const supabase = createClient();
const BUCKET = 'imagenes';

export async function subirImagen(file) {
  const extension = file.name.split('.').pop();
  const nombreArchivo = `${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;
  const ruta = `publicaciones/${nombreArchivo}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(ruta, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    console.error('subirImagen:', error);
    return null;
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(ruta);
  return data.publicUrl;
}

export async function eliminarImagen(url) {
  if (!url || !url.includes(BUCKET)) return;
  const partes = url.split(`${BUCKET}/`);
  if (partes.length < 2) return;
  const ruta = partes[1];

  const { error } = await supabase.storage.from(BUCKET).remove([ruta]);
  if (error) console.error('eliminarImagen:', error);
}
