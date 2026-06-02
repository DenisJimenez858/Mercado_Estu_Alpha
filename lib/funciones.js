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