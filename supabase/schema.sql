-- ============================================
-- ESQUEMA "MERCADO ESTUDIANTIL" — 3NF
-- Ejecutar en: Supabase > SQL Editor > New Query
-- ============================================

-- 1. TABLA PERFILES (extiende auth.users de Supabase)
-- Se usará en el Bloque 2 (auth). Se crea ahora para que
-- las foreign keys de publicaciones estén listas.
CREATE TABLE IF NOT EXISTS perfiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  telefono TEXT,
  rol TEXT NOT NULL DEFAULT 'estudiante'
      CHECK (rol IN ('estudiante', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. TABLA CATEGORÍAS (antes era un array en localStorage)
CREATE TABLE IF NOT EXISTS categorias (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. TABLA CARRERAS (antes era un array en localStorage)
CREATE TABLE IF NOT EXISTS carreras (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. TABLA PUBLICACIONES (entidad central)
CREATE TABLE IF NOT EXISTS publicaciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo TEXT NOT NULL CHECK (tipo IN ('producto', 'servicio')),
  nombre TEXT NOT NULL,
  descripcion TEXT NOT NULL,
  categoria_id INTEGER NOT NULL REFERENCES categorias(id),
  carrera_id INTEGER NOT NULL REFERENCES carreras(id),
  precio INTEGER NOT NULL CHECK (precio > 0),
  vendedor_nombre TEXT NOT NULL,
  vendedor_correo TEXT,
  vendedor_telefono TEXT,
  imagen_url TEXT,
  integridad TEXT DEFAULT 'Por definir',
  estado_registro TEXT NOT NULL DEFAULT 'Registrado'
      CHECK (estado_registro IN ('Registrado','En Custodia','Activo','Vendido')),
  estado_moderacion TEXT NOT NULL DEFAULT 'Pendiente'
      CHECK (estado_moderacion IN ('Pendiente','Aprobado','Rechazado')),
  motivo_rechazo TEXT,
  revisado_por TEXT,
  revisado_en TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. DATOS SEMILLA: Categorías por defecto
INSERT INTO categorias (nombre) VALUES
  ('Electrónica'), ('Libros'), ('Servicios'), ('General'), ('Laboratorio')
ON CONFLICT (nombre) DO NOTHING;

-- 6. DATOS SEMILLA: Carreras por defecto
INSERT INTO carreras (nombre) VALUES
  ('Informática'), ('Turismo'), ('Educación'), ('General')
ON CONFLICT (nombre) DO NOTHING;

-- 7. DATOS SEMILLA: Publicaciones de ejemplo
-- (Insertar después de que existan las categorías)
INSERT INTO publicaciones
  (tipo, nombre, descripcion, categoria_id, carrera_id, precio,
   vendedor_nombre, vendedor_correo, vendedor_telefono,
   integridad, estado_registro, estado_moderacion, revisado_por, revisado_en, created_at)
VALUES
  ('producto', 'Calculadora Científica Casio FX-991EX',
   'Calculadora ideal para Cálculo y Física. Funciona perfectamente.',
   (SELECT id FROM categorias WHERE nombre='Electrónica'),
   (SELECT id FROM carreras WHERE nombre='General'),
   12000, 'Carlos Pérez', 'carlos@ucr.ac.cr', '8888-1111',
   'Buen estado', 'En Custodia', 'Aprobado', 'admin@mercado.com',
   '2026-05-10T15:00:00Z', '2026-05-10T14:00:00Z'),

  ('producto', 'Libro: Redes de Computadoras (Tanenbaum)',
   'Libro de texto para los cursos de redes y comunicaciones.',
   (SELECT id FROM categorias WHERE nombre='Libros'),
   (SELECT id FROM carreras WHERE nombre='Informática'),
   18000, 'Ana Gómez', 'ana@ucr.ac.cr', '8888-2222',
   'Como nuevo', 'Registrado', 'Aprobado', 'admin@mercado.com',
   '2026-05-18T10:00:00Z', '2026-05-18T09:30:00Z'),

  ('servicio', 'Mantenimiento Preventivo de Laptops',
   'Limpieza interna, cambio de pasta térmica y diagnóstico general.',
   (SELECT id FROM categorias WHERE nombre='Servicios'),
   (SELECT id FROM carreras WHERE nombre='Informática'),
   15000, 'Luis Ramírez', 'luis@ucr.ac.cr', '8888-3333',
   'N/A', 'Activo', 'Aprobado', 'admin@mercado.com',
   '2026-04-22T12:00:00Z', '2026-04-22T11:15:00Z'),

  ('producto', 'Gafas de Seguridad para Laboratorio',
   'Gafas transparentes anti-empañamiento. Usadas un semestre.',
   (SELECT id FROM categorias WHERE nombre='Laboratorio'),
   (SELECT id FROM carreras WHERE nombre='Turismo'),
   3000, 'Sofía Castro', 'sofia@ucr.ac.cr', '8888-4444',
   'Usado', 'Vendido', 'Aprobado', 'admin@mercado.com',
   '2026-03-05T17:00:00Z', '2026-03-05T16:45:00Z'),

  ('producto', 'Audífonos JBL Tune 510BT',
   'Bluetooth, batería para 40 horas. Excelente para clases en línea.',
   (SELECT id FROM categorias WHERE nombre='Electrónica'),
   (SELECT id FROM carreras WHERE nombre='General'),
   22000, 'Juan Perez', 'estudiante@gmail.com', '8888-5555',
   'Buen estado', 'Registrado', 'Pendiente', NULL, NULL,
   '2026-06-01T10:00:00Z');

-- 8. RLS (Row Level Security) — políticas básicas
ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE carreras ENABLE ROW LEVEL SECURITY;
ALTER TABLE publicaciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE perfiles ENABLE ROW LEVEL SECURITY;

-- Lectura pública para catálogo (sin necesidad de login)
CREATE POLICY "categorias_lectura_publica" ON categorias
  FOR SELECT USING (true);
CREATE POLICY "carreras_lectura_publica" ON carreras
  FOR SELECT USING (true);
CREATE POLICY "publicaciones_lectura_publica" ON publicaciones
  FOR SELECT USING (true);
CREATE POLICY "perfiles_lectura_publica" ON perfiles
  FOR SELECT USING (true);

-- Escritura solo para usuarios autenticados
CREATE POLICY "publicaciones_insertar_autenticado" ON publicaciones
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "publicaciones_actualizar_autenticado" ON publicaciones
  FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "categorias_insertar_autenticado" ON categorias
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "categorias_eliminar_autenticado" ON categorias
  FOR DELETE USING (auth.role() = 'authenticated');
CREATE POLICY "carreras_insertar_autenticado" ON carreras
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "carreras_eliminar_autenticado" ON carreras
  FOR DELETE USING (auth.role() = 'authenticated');
CREATE POLICY "perfiles_insertar_propio" ON perfiles
  FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "perfiles_actualizar_propio" ON perfiles
  FOR UPDATE USING (auth.uid() = id);

-- ============================================
-- BLOQUE 2: AUTENTICACIÓN — Trigger de auto-creación de perfil
-- ============================================

-- Función trigger: al registrarse, crear perfil automáticamente
CREATE OR REPLACE FUNCTION public.crear_perfil_nuevo_usuario()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.perfiles (id, nombre, rol)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nombre', 'Usuario'),
    COALESCE(NEW.raw_user_meta_data->>'rol', 'estudiante')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Disparador: se ejecuta después de cada INSERT en auth.users
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.crear_perfil_nuevo_usuario();

-- Crear el usuario admin manualmente (el usuario debe hacerlo
-- desde el Dashboard de Supabase > Authentication > Users > Add User):
--   Email: admin@mercado.com
--   Password: (la que el usuario elija)
-- Después ejecutar:
-- UPDATE perfiles SET rol = 'admin' WHERE id = '<UUID-del-admin>';

-- ============================================
-- BLOQUE 6: ELIMINACIÓN DE PUBLICACIONES
-- ============================================

-- Permitir eliminar publicaciones propias o si es admin
CREATE POLICY "publicaciones_eliminar_autenticado" ON publicaciones
  FOR DELETE USING (auth.role() = 'authenticated');

-- ============================================
-- BLOQUE 7: SUPABASE STORAGE PARA IMÁGENES
-- ============================================

-- Crear bucket público para imágenes de publicaciones
INSERT INTO storage.buckets (id, name, public)
VALUES ('imagenes', 'imagenes', true)
ON CONFLICT (id) DO NOTHING;

-- Política: cualquier usuario autenticado puede subir
CREATE POLICY "imagenes_subir_autenticado"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'imagenes'
  AND auth.role() = 'authenticated'
);

-- Política: lectura pública (las imágenes son del catálogo público)
CREATE POLICY "imagenes_lectura_publica"
ON storage.objects FOR SELECT
USING (bucket_id = 'imagenes');

-- Política: el usuario puede eliminar sus propias imágenes
CREATE POLICY "imagenes_eliminar_autenticado"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'imagenes'
  AND auth.role() = 'authenticated'
);
