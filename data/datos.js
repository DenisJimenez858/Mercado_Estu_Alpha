// data/datos.js

export const publicacionesIniciales = [
  {
    id: "prod-001",
    tipo: "producto",
    nombre: "Calculadora Científica Casio FX-991EX",
    descripcion: "Calculadora ideal para Cálculo y Física. Funciona perfectamente.",
    categoria: "Electrónica",
    carrera: "General",
    precio: 12000,
    vendedor: "Carlos Pérez",
    estadoRegistro: "En Custodia", // El artículo ya está en la oficina
    integridad: "Buen estado"
  },
  {
    id: "prod-002",
    tipo: "producto",
    nombre: "Libro: Redes de Computadoras (Tanenbaum)",
    descripcion: "Libro de texto para los cursos de redes y comunicaciones.",
    categoria: "Libros",
    carrera: "Informática",
    precio: 18000,
    vendedor: "Ana Gómez",
    estadoRegistro: "Registrado", // El estudiante aún no lo entrega físicamente
    integridad: "Como nuevo"
  },
  {
    id: "serv-001",
    tipo: "servicio",
    nombre: "Mantenimiento Preventivo de Laptops",
    descripcion: "Limpieza interna, cambio de pasta térmica y diagnóstico general.",
    categoria: "Servicios",
    carrera: "Informática",
    precio: 15000,
    vendedor: "Luis Ramírez",
    estadoRegistro: "Activo", // Los servicios no requieren custodia
    integridad: "N/A"
  },
  {
    id: "prod-003",
    tipo: "producto",
    nombre: "Gafas de Seguridad para Laboratorio",
    descripcion: "Gafas transparentes anti-empañamiento. Usadas un semestre.",
    categoria: "Laboratorio",
    carrera: "Turismo / Biología",
    precio: 3000,
    vendedor: "Sofía Castro",
    estadoRegistro: "Vendido", 
    integridad: "Usado"
  }
];