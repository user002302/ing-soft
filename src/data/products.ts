import type { Product } from "./types";
import cuadernoCollege from "../assets/products/cuaderno-college.png";
import setLapices from "../assets/products/set-lapices.png";
import organizador from "../assets/products/organizador.png";
import calculadora from "../assets/products/calculadora.png";
import lapicesDetalle from "../assets/products/lapices-detalle.png";
import lapicesThumb1 from "../assets/products/lapices-thumb1.png";
import lapicesThumb2 from "../assets/products/lapices-thumb2.png";
import lapicesThumb3 from "../assets/products/lapices-thumb3.png";

export const products: Product[] = [
  {
    id: "cuaderno-college-matematica",
    name: "Cuaderno College 100 Hojas Matemática 7mm",
    brand: "TORRE",
    category: "cuadernos",
    price: 1990,
    oldPrice: 2490,
    badge: "descuento",
    image: cuadernoCollege,
    description: "Cuaderno college de 100 hojas cuadriculadas 7mm, tapa dura resistente.",
    longDescription: [
      "Cuaderno college universitario de 100 hojas con cuadrícula de 7mm, ideal para matemática y ciencias.",
      "Tapa dura con espiral resistente, hojas de papel bond de 70g que evita el traspaso de tinta.",
    ],
    features: ["100 hojas cuadriculadas 7mm", "Tapa dura resistente", "Espiral metálico reforzado"],
    stock: true,
  },
  {
    id: "set-lapices-tiralineas",
    name: "Set 10 Lápices Tiralíneas Punta Fina 0.4mm",
    brand: "FABER-CASTELL",
    category: "lapices",
    price: 5490,
    oldPrice: 6990,
    image: setLapices,
    gallery: [lapicesDetalle, lapicesThumb1, lapicesThumb2, lapicesThumb3],
    description:
      "Lápices fineliner de alta calidad con punta engastada en metal. Ideales para dibujo técnico, bocetos y escritura detallada. Tinta a base de agua, lavable en la mayoría de los tejidos.",
    longDescription: [
      "El set de 10 lápices tiralíneas Faber-Castell es la herramienta perfecta para quienes buscan precisión y color en sus proyectos. Con su punta extrafina de 0.4 mm engastada en metal, garantizan un trazo uniforme y duradero, ideal para el uso con reglas y plantillas.",
      "Su diseño ergonómico triangular asegura un agarre cómodo, permitiendo horas de dibujo o escritura sin fatiga. La tinta a base de agua proporciona colores brillantes que no traspasan la mayoría de los papeles, manteniendo tus apuntes limpios y organizados. Perfectos para estudiantes, artistas y profesionales de oficina.",
    ],
    features: [
      "Punta de 0.4mm extrafina",
      "10 colores surtidos vibrantes",
      "Tinta base agua, no traspasa el papel",
    ],
    stock: true,
  },
  {
    id: "organizador-escritorio-rosa",
    name: "Organizador de Escritorio Multifuncional Rosa",
    brand: "GENÉRICO",
    category: "oficina",
    price: 8990,
    badge: "nuevo",
    image: organizador,
    description: "Organizador de escritorio con múltiples compartimentos para lápices, notas y accesorios.",
    longDescription: [
      "Organizador multifuncional con compartimentos de distintos tamaños para mantener tu escritorio ordenado.",
      "Fabricado en material resistente, combina funcionalidad con un diseño moderno en tono rosa pastel.",
    ],
    features: ["Múltiples compartimentos", "Material resistente", "Diseño compacto"],
    stock: true,
  },
  {
    id: "calculadora-cientifica-fx82ms",
    name: "Calculadora Científica fx-82MS 2da Edición",
    brand: "CASIO",
    category: "oficina",
    price: 14990,
    image: calculadora,
    description: "Calculadora científica con 240 funciones, ideal para secundaria y universidad.",
    longDescription: [
      "La Casio fx-82MS 2da edición incluye 240 funciones matemáticas y estadísticas.",
      "Pantalla de dos líneas que muestra la operación y el resultado simultáneamente, con carcasa resistente para uso diario.",
    ],
    features: ["240 funciones", "Pantalla de 2 líneas", "Apagado automático"],
    stock: true,
  },
  {
    id: "cuaderno-universitario-liso",
    name: "Cuaderno Universitario 160 Hojas Liso",
    brand: "TORRE",
    category: "cuadernos",
    price: 2490,
    description: "Cuaderno universitario de 160 hojas lisas, tapa forrada full color.",
    longDescription: [
      "Cuaderno universitario de gran formato con 160 hojas lisas de 70g.",
      "Tapa forrada full color con diseños exclusivos de temporada escolar.",
    ],
    features: ["160 hojas lisas", "Tapa forrada full color", "Formato universitario"],
    stock: true,
  },
  {
    id: "libreta-argollada-scribe",
    name: "Libreta Argollada Profesional A5",
    brand: "SCRIBE",
    category: "cuadernos",
    price: 3990,
    badge: "nuevo",
    description: "Libreta argollada tamaño A5 con hojas punteadas, ideal para bullet journal.",
    longDescription: [
      "Libreta profesional de tapa dura con argollas metálicas y hojas punteadas de 100g.",
      "Incluye bolsillo interior y separador de cinta.",
    ],
    features: ["Hojas punteadas 100g", "Tapa dura", "Incluye separador"],
    stock: false,
  },
  {
    id: "lapiz-grafito-staedtler",
    name: "Set 12 Lápices Grafito HB",
    brand: "STAEDTLER",
    category: "lapices",
    price: 3290,
    description: "Set de 12 lápices grafito HB de mina resistente, madera certificada.",
    longDescription: [
      "Lápices grafito HB de alta calidad, mina resistente a quiebres.",
      "Fabricados con madera de fuentes certificadas y barniz no tóxico.",
    ],
    features: ["Mina HB resistente", "Madera certificada", "Set de 12 unidades"],
    stock: true,
  },
  {
    id: "plumones-escolares-12",
    name: "Plumones Escolares Lavables x12",
    brand: "FABER-CASTELL",
    category: "lapices",
    price: 4490,
    oldPrice: 5290,
    badge: "descuento",
    description: "Plumones de colores lavables, punta gruesa, ideales para uso escolar.",
    longDescription: [
      "Plumones escolares de colores vibrantes con tinta lavable en ropa.",
      "Punta gruesa resistente, tapa de seguridad y ventilación.",
    ],
    features: ["12 colores", "Tinta lavable", "Tapa con ventilación de seguridad"],
    stock: false,
  },
  {
    id: "mochila-urbana-reforzada",
    name: "Mochila Urbana Reforzada Porta Notebook",
    brand: "TOTTO",
    category: "mochilas",
    price: 24990,
    badge: "nuevo",
    description: "Mochila urbana con compartimento acolchado para notebook de hasta 15 pulgadas.",
    longDescription: [
      "Mochila resistente al agua con compartimento acolchado para notebook de hasta 15''.",
      "Múltiples bolsillos organizadores y correas ergonómicas ajustables.",
    ],
    features: ["Porta notebook 15''", "Resistente al agua", "Correas ergonómicas"],
    stock: true,
  },
  {
    id: "mochila-escolar-estampada",
    name: "Mochila Escolar Estampada con Ruedas",
    brand: "GENÉRICO",
    category: "mochilas",
    price: 32990,
    description: "Mochila escolar con ruedas y manilla extensible, ideal para primaria.",
    longDescription: [
      "Mochila con sistema de ruedas resistente y manilla telescópica.",
      "Diseño estampado divertido con espalda acolchada y ajustable.",
    ],
    features: ["Sistema de ruedas", "Manilla extensible", "Espalda acolchada"],
    stock: false,
  },
  {
    id: "cartuchera-triple-cierre",
    name: "Cartuchera Triple Cierre Escolar",
    brand: "GENÉRICO",
    category: "mochilas",
    price: 6990,
    description: "Cartuchera con tres compartimentos de cierre, resistente y espaciosa.",
    longDescription: [
      "Cartuchera escolar con tres compartimentos separados por cierre.",
      "Material resistente al desgaste diario, fácil de limpiar.",
    ],
    features: ["Tres compartimentos", "Material resistente", "Fácil de limpiar"],
    stock: true,
  },
  {
    id: "taza-ceramica-personalizada",
    name: "Taza de Cerámica 'Mejor Día' 350ml",
    brand: "ENTRE PAPELES",
    category: "regalos",
    price: 6990,
    badge: "nuevo",
    description: "Taza de cerámica con frase motivacional, presentación en caja de regalo.",
    longDescription: [
      "Taza de cerámica de 350ml con frase impresa de alta durabilidad.",
      "Viene en caja de regalo lista para obsequiar, apta para microondas y lavavajillas.",
    ],
    features: ["350ml de capacidad", "Apta para microondas", "Incluye caja de regalo"],
    stock: true,
  },
  {
    id: "set-regalo-oso-notas",
    name: "Set de Regalo Oso de Peluche + Notas Adhesivas",
    brand: "ENTRE PAPELES",
    category: "regalos",
    price: 12990,
    description: "Set de regalo con oso de peluche pequeño y bloc de notas adhesivas decoradas.",
    longDescription: [
      "Set ideal para regalar en fechas especiales: incluye peluche de oso de 15cm y bloc de notas adhesivas con diseños exclusivos.",
      "Presentación en bolsa de regalo con moño incluido.",
    ],
    features: ["Incluye peluche 15cm", "Bloc de notas decoradas", "Bolsa de regalo incluida"],
    stock: true,
  },
  {
    id: "vela-aromatica-lavanda",
    name: "Vela Aromática de Lavanda en Frasco",
    brand: "AROMA HOME",
    category: "regalos",
    price: 8490,
    oldPrice: 9990,
    badge: "descuento",
    description: "Vela aromática de soya con esencia de lavanda, tiempo de combustión 30 horas.",
    longDescription: [
      "Vela artesanal de cera de soya con esencia natural de lavanda.",
      "Duración aproximada de 30 horas de combustión limpia en frasco de vidrio reutilizable.",
    ],
    features: ["Cera de soya", "30 horas de duración", "Frasco de vidrio reutilizable"],
    stock: true,
  },
  {
    id: "planta-suculenta-maceta",
    name: "Suculenta Natural en Maceta Decorativa",
    brand: "ENTRE PAPELES",
    category: "regalos",
    price: 5990,
    description: "Suculenta natural en maceta de cerámica decorativa, ideal como detalle de escritorio.",
    longDescription: [
      "Planta suculenta natural de bajo mantenimiento, presentada en maceta de cerámica pintada a mano.",
      "Perfecta como detalle de escritorio o regalo corporativo.",
    ],
    features: ["Bajo mantenimiento", "Maceta de cerámica", "Ideal para escritorio"],
    stock: true,
  },
  {
    id: "agenda-2026-semanal",
    name: "Agenda 2026 Semanal Tapa Dura",
    brand: "ENTRE PAPELES",
    category: "papeleria",
    price: 7990,
    badge: "nuevo",
    description: "Agenda semanal 2026 con tapa dura, cintillo separador y bolsillo interior.",
    longDescription: [
      "Agenda semanal con vista completa del año, tapa dura resistente y elástico de cierre.",
      "Incluye cintillo separador, bolsillo interior y páginas de contactos.",
    ],
    features: ["Vista semanal", "Elástico de cierre", "Bolsillo interior"],
    stock: true,
  },
  {
    id: "post-it-colores-pack",
    name: "Pack Notas Adhesivas Colores Pastel x6",
    brand: "3M",
    category: "papeleria",
    price: 3490,
    description: "Pack de 6 blocs de notas adhesivas en colores pastel, 100 hojas cada uno.",
    longDescription: [
      "Notas adhesivas de alta calidad que se pegan y despegan sin dejar residuo.",
      "Colores pastel surtidos, ideales para organizar tareas y apuntes.",
    ],
    features: ["6 blocs de 100 hojas", "Colores pastel surtidos", "Adhesivo sin residuo"],
    stock: true,
  },
  {
    id: "corrector-cinta-tombow",
    name: "Corrector en Cinta 6m",
    brand: "TOMBOW",
    category: "papeleria",
    price: 2990,
    description: "Corrector en cinta de 6 metros, aplicación seca e instantánea.",
    longDescription: [
      "Corrector en cinta de aplicación seca, sin manchas ni tiempo de secado.",
      "Cabezal ergonómico antideslizante para mayor precisión.",
    ],
    features: ["6 metros de cinta", "Aplicación instantánea", "Cabezal antideslizante"],
    stock: false,
  },
  {
    id: "block-dibujo-croquis",
    name: "Block de Dibujo Croquis 99 99 Hojas",
    brand: "TORRE",
    category: "papeleria",
    price: 2790,
    description: "Block de dibujo tamaño 99, 99 hojas de papel bond apto para lápiz y plumón.",
    longDescription: [
      "Block de dibujo de gran formato con hojas de papel bond de alta blancura.",
      "Ideal para trabajos escolares, bocetos y proyectos artísticos.",
    ],
    features: ["99 hojas", "Papel bond alta blancura", "Formato grande"],
    stock: true,
  },
  {
    id: "goma-borrar-pack",
    name: "Pack Gomas de Borrar Blancas x4",
    brand: "STAEDTLER",
    category: "papeleria",
    price: 1490,
    description: "Pack de 4 gomas de borrar blancas, no dañan el papel.",
    longDescription: [
      "Gomas de borrar de miga blanca que no dañan ni ensucian el papel.",
      "Presentación en pack de 4 unidades con funda protectora.",
    ],
    features: ["4 unidades", "No daña el papel", "Funda protectora incluida"],
    stock: true,
  },
  {
    id: "archivador-palanca-oficio",
    name: "Archivador Palanca Tamaño Oficio",
    brand: "GENÉRICO",
    category: "oficina",
    price: 3990,
    description: "Archivador de palanca tamaño oficio, forrado en polipropileno resistente.",
    longDescription: [
      "Archivador de palanca ideal para documentos tamaño oficio.",
      "Forro en polipropileno resistente a la humedad y el desgaste diario.",
    ],
    features: ["Tamaño oficio", "Forro polipropileno", "Mecanismo de palanca reforzado"],
    stock: true,
  },
  {
    id: "engrapadora-metalica-oficina",
    name: "Engrapadora Metálica de Escritorio",
    brand: "GENÉRICO",
    category: "oficina",
    price: 5490,
    description: "Engrapadora metálica de alto rendimiento, capacidad hasta 20 hojas.",
    longDescription: [
      "Engrapadora de estructura metálica reforzada para uso intensivo de oficina.",
      "Capacidad de hasta 20 hojas por engrapado, base antideslizante.",
    ],
    features: ["Capacidad 20 hojas", "Estructura metálica", "Base antideslizante"],
    stock: false,
  },
  {
    id: "silla-escritorio-ergonomica",
    name: "Silla de Escritorio Ergonómica Gris",
    brand: "OFFICE PLUS",
    category: "oficina",
    price: 89990,
    badge: "nuevo",
    description: "Silla ergonómica con soporte lumbar, altura ajustable y ruedas silenciosas.",
    longDescription: [
      "Silla de oficina ergonómica con soporte lumbar ajustable y respaldo reclinable.",
      "Altura regulable a gas y ruedas silenciosas aptas para piso flotante.",
    ],
    features: ["Soporte lumbar ajustable", "Altura regulable", "Ruedas silenciosas"],
    stock: true,
  },
];

export const CATEGORY_LABELS: Record<Product["category"], string> = {
  cuadernos: "Cuadernos",
  lapices: "Lápices",
  mochilas: "Mochilas",
  oficina: "Oficina",
  regalos: "Regalos",
  papeleria: "Papelería",
};

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function getReplacement(product: Product): Product | undefined {
  const inStockSameCategory = products.filter(
    (p) => p.id !== product.id && p.category === product.category && p.stock
  );
  const otherBrand = inStockSameCategory.find((p) => p.brand !== product.brand);
  return otherBrand ?? inStockSameCategory[0];
}

export function formatPrice(value: number) {
  return `$${value.toLocaleString("es-CL")}`;
}
