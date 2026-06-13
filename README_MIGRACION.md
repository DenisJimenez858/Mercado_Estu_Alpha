# Guía de Entrega y Migración: Mercado Estudiantil Ssur (Versión Beta)

¡Bienvenido al equipo de desarrollo de **Mercado Estudiantil Ssur**! Este documento detalla el estado actual de la plataforma, las decisiones de arquitectura que tomamos en la fase Beta y el mapa de ruta técnico para los siguientes commits hacia la Versión 1.0 de producción.

---

## 1. Estado Actual del Proyecto (Lo que ya está listo)

El proyecto está construido utilizando **Next.js (App Router)**, **React (Hooks de Estado y Efecto)** y **Tailwind CSS**. Hemos logrado una fidelidad visual del 100% con la línea gráfica institucional de la Universidad de Costa Rica (UCR) y una persistencia local robusta.

### Características implementadas:
* **Identidad Visual Nativa:** Header y Footer completamente adaptados con la paleta de colores del Manual de Marca Institucional de la UCR (Azul, Celeste y Amarillo UCR), utilizando iconos y microinteracciones coherentes.
* **Catálogo Dinámico Reactivo:** Filtra artículos en tiempo real por coincidencia de texto y por categoría sin necesidad de recargar la página, consumiendo la capa lógica centralizada.
* **Formulario de Publicación Protegido:** Cuenta con validaciones estrictas en el frontend:
    * *Nombre:* Expresiones regulares que bloquean cualquier caracter que no sea letra.
    * *Teléfono:* Filtra letras en tiempo real, limita el ingreso a 8 dígitos exactos e inserta automáticamente un guion intermedio (`0000-0000`) en la interfaz (UX mejorada).
    * *Sistema de Toasts:* Alertas flotantes personalizadas que reemplazan los `alert()` nativos del navegador antes de redirigir suavemente al usuario.
* **Panel de Administración por Pestañas:** * *Pestaña de Inventario:* Tabla interactiva para recibir artículos físicos en custody. El botón muta el estado del registro de "Registrado" a "En Custodia" y desaparece de forma condicional para evitar reenvíos.
    * *Métricas en Vivo:* Cálculos matemáticos en tiempo real utilizando `.reduce()` y `.filter()` para mostrar el total de registros, artículos custodiados y el valor económico total retenido en colones.
    * *Pestaña de Ajustes:* Diccionario de datos dinámico que permite añadir o eliminar Carreras y Categorías directamente desde la interfaz, alimentando instantáneamente los combobox de toda la app (sin tocar el código).
* **Dashboard Personal del Estudiante:** Espacio en la ruta `/perfil` que aísla y renderiza exclusivamente las publicaciones que pertenecen al estudiante autenticado.
* **Manejo de Excepciones Globales:** Archivo `not-found.jsx` personalizado para controlar errores 404 con el diseño estético de la aplicación.

### Persistencia de Datos Actual:
Actualmente, la aplicación simula una base de datos relacional de manera local guardando las mutaciones y arreglos JSON dentro del `localStorage` del navegador (`inventarioUmarket` y `configuracionUmarket`). Esto permitió probar los flujos e interacciones velozmente en un entorno de desarrollo cerrado.

---

## 2. Hoja de Ruta Técnico: Siguientes Commits (Hacia la Versión 1.0)

Para transformar esta maqueta lógica local en una plataforma multiusuario distribuida en la nube, el siguiente desarrollador debe priorizar los siguientes bloques técnicos en los próximos commits:

### Commit A: Migración Completa de Persistencia (Conexión a Supabase)
* **Objetivo:** Sustituir la simulación de `localStorage` por una base de datos en la nube.
* **Tareas:**
    1.  Crear un proyecto gratuito en [Supabase](https://supabase.com/) e inicializar la base de datos PostgreSQL.
    2.  Instalar el cliente oficial en el proyecto (`npm install @supabase/supabase-js`).
    3.  Configurar las credenciales en un archivo de variables de entorno seguro (`.env.local`).
    4.  Crear las tablas relacionales (`publicaciones`, `categorias`, `carreras`) con llaves primarias, foráneas y tipos de datos estrictos (ej. `precio` como *numeric* o *integer*, `telefono` como *varchar*).
    5.  Reemplazar los métodos de guardado y lectura locales por consultas asíncronas de Supabase (`supabase.from('publicaciones').select('*')`).

### Commit B: Sistema de Autenticación y Seguridad Estudiantil
* **Objetivo:** Restringir el acceso a la plataforma únicamente a la comunidad universitaria autorizada.
* **Tareas:**
    1.  Implementar **Supabase Auth** o **NextAuth.js**.
    2.  Configurar restricciones en el Login para validar que el dominio del correo electrónico termine estrictamente en extensiones oficiales autorizadas (como `@ucr.ac.cr`).
    3.  Crear una tabla de perfiles que mapee el número de carné único de cada estudiante para vincularlo de forma automática con las publicaciones que realiza.

### Commit C: Control de Roles y Protección de Rutas (Middleware)
* **Objetivo:** Evitar que usuarios malintencionados o estudiantes regulares accedan a la consola administrativa manipulando la URL.
* **Tareas:**
    1.  Agregar una propiedad `rol` (ej. 'estudiante', 'admin') en la sesión del usuario autenticado.
    2.  Crear un archivo **`middleware.js`** en la raíz de Next.js para interceptar las peticiones.
    3.  Proteger la ruta `/administracion`: si un token JWT intenta acceder y su rol no es 'admin', redirigir de forma automática a la página de inicio o lanzar el error 404 personalizado.
    4.  Activar las políticas **RLS (Row Level Security)** directamente en el panel de Supabase para asegurar que un estudiante solo pueda modificar o eliminar sus propias filas en la tabla de base de datos.

### Commit D: Robustecimiento de Validaciones en el Backend (Capa de Servidor)
* **Objetivo:** Blindar la base de datos contra inyecciones de código o datos corruptos enviados fuera de la interfaz gráfica.
* **Tareas:**
    1.  Las validaciones actuales de JavaScript en React protegen visualmente los inputs, pero pueden saltarse usando herramientas como Postman. Es mandatorio implementar validaciones en el servidor antes de ejecutar un `INSERT`.
    2.  Utilizar una librería de esquemas como **Zod** para parsear y validar los objetos que llegan al backend (asegurar longitudes máximas de texto, formatos de teléfono y limpieza de caracteres peligrosos).

### Commit E: Despliegue Continuo (CI/CD)
* **Objetivo:** Publicar la aplicación en internet con un enlace permanente que se actualice solo con cada commit.
* **Tareas:**
    1.  Vincular el repositorio de GitHub con una cuenta en **Vercel**.
    2.  Inyectar las variables de entorno de Supabase de manera segura en el panel de control de Vercel.
    3.  Configurar la rama `main` como rama de producción para que cada compilación exitosa actualice el sitio en vivo de forma automatizada.
