// lib/funciones.js

/**
 * Función 1: Filtrar por Categoría (Recibe parámetros y retorna arreglo)
 * Uso de estructura de control: .filter()
 */
export function filtrarPorCategoria(arregloDatos, categoria) {
  if (categoria === "Todas") {
    return arregloDatos;
  }
  return arregloDatos.filter((item) => item.categoria === categoria);
}

/**
 * Función 2: Buscar por Nombre (Búsqueda interactiva)
 * Uso de métodos de cadena y .filter()
 */
export function buscarPorNombre(arregloDatos, terminoBusqueda) {
  const termino = terminoBusqueda.toLowerCase();
  return arregloDatos.filter((item) => 
    item.nombre.toLowerCase().includes(termino)
  );
}

/**
 * Función 3: Calcular Valor Total del Inventario Físico
 * Uso de estructura de control: .reduce() y condicional if
 */
export function calcularTotalInventario(arregloDatos) {
  return arregloDatos.reduce((acumulador, item) => {
    // Solo sumamos el valor si es un producto físico (no servicio)
    if (item.tipo === "producto") {
      return acumulador + item.precio;
    }
    return acumulador;
  }, 0);
}

/**
 * Función 4: Contar Registros por Estado (Estadísticas para el Admin)
 * Uso de estructura de control: .filter() y propiedad length
 */
export function contarPorEstado(arregloDatos, estado) {
  const filtrados = arregloDatos.filter((item) => item.estadoRegistro === estado);
  return filtrados.length;
}

/**
 * Función 5: Calcular Comisión de Gestión Administrativa
 * Función matemática simple que retorna un valor calculado
 */
export function calcularComision(precioOriginal, porcentaje = 0.03) {
  const comision = precioOriginal * porcentaje;
  return {
    precioBase: precioOriginal,
    comisionAdministrativa: comision,
    precioFinal: precioOriginal + comision
  };
}

const PLACEHOLDERS = {
  "Electrónica": { emoji: "💻", bg: "bg-blue-100", border: "border-blue-200" },
  "Libros": { emoji: "📚", bg: "bg-yellow-100", border: "border-yellow-200" },
  "Servicios": { emoji: "🔧", bg: "bg-green-100", border: "border-green-200" },
  "Laboratorio": { emoji: "🔬", bg: "bg-purple-100", border: "border-purple-200" },
  "General": { emoji: "📦", bg: "bg-gray-100", border: "border-gray-200" }
};

export function placeholderDe(categoria) {
  return PLACEHOLDERS[categoria] ?? PLACEHOLDERS["General"];
}

/**
 * Lee una imagen local, la redimensiona a maxAncho y la devuelve como Data URL.
 * Mientras no haya backend de archivos, esto es lo que se guarda en localStorage.
 */
export function comprimirImagen(file, maxAncho = 800, calidad = 0.85) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("El archivo no es una imagen"));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("No se pudo leer el archivo"));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error("Imagen inválida"));
      img.onload = () => {
        const ratio = Math.min(1, maxAncho / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * ratio);
        canvas.height = Math.round(img.height * ratio);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", calidad));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}