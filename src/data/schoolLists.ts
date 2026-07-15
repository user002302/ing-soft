import { getProductById, getReplacement } from "./products";

export const SCHOOLS = [
  "Instituto Alemán de Puerto Montt",
  "Colegio San Francisco",
  "Liceo Bicentenario Andes",
  "Colegio Los Robles",
];

export const GRADES = ["1° Básico", "2° Básico", "3° Básico", "4° Básico", "5° Básico", "6° Básico"];

// Las listas de útiles varían por dos tramos etarios:
// 1°-2° Básico (6-7 años) llevan útiles básicos de iniciación.
// 3°-6° Básico (8-12 años) llevan útiles más avanzados, con complejidad creciente por curso.

interface ListItem {
  productId: string;
  quantity: number;
}

const GRADE_BASE_LISTS: Record<string, ListItem[]> = {
  // Tramo inicial (6-7 años): útiles básicos de iniciación a la escritura.
  "1° Básico": [
    { productId: "cuaderno-college-matematica", quantity: 3 },
    { productId: "lapiz-grafito-staedtler", quantity: 1 },
    { productId: "goma-borrar-pack", quantity: 1 },
    { productId: "cartuchera-triple-cierre", quantity: 1 },
  ],
  "2° Básico": [
    { productId: "cuaderno-college-matematica", quantity: 3 },
    { productId: "lapiz-grafito-staedtler", quantity: 1 },
    { productId: "goma-borrar-pack", quantity: 1 },
    { productId: "block-dibujo-croquis", quantity: 1 },
  ],
  // Tramo superior (8-12 años): útiles más avanzados, complejidad creciente por curso.
  "3° Básico": [
    { productId: "cuaderno-universitario-liso", quantity: 2 },
    { productId: "set-lapices-tiralineas", quantity: 1 },
    { productId: "goma-borrar-pack", quantity: 1 },
    { productId: "plumones-escolares-12", quantity: 1 },
  ],
  "4° Básico": [
    { productId: "cuaderno-universitario-liso", quantity: 3 },
    { productId: "set-lapices-tiralineas", quantity: 1 },
    { productId: "post-it-colores-pack", quantity: 1 },
    { productId: "corrector-cinta-tombow", quantity: 1 },
  ],
  "5° Básico": [
    { productId: "cuaderno-universitario-liso", quantity: 4 },
    { productId: "calculadora-cientifica-fx82ms", quantity: 1 },
    { productId: "agenda-2026-semanal", quantity: 1 },
    { productId: "archivador-palanca-oficio", quantity: 1 },
  ],
  "6° Básico": [
    { productId: "cuaderno-universitario-liso", quantity: 4 },
    { productId: "calculadora-cientifica-fx82ms", quantity: 1 },
    { productId: "organizador-escritorio-rosa", quantity: 1 },
    { productId: "engrapadora-metalica-oficina", quantity: 1 },
  ],
};

const SCHOOL_EXTRA_ITEM: Record<string, ListItem> = {
  "Instituto Alemán de Puerto Montt": { productId: "mochila-urbana-reforzada", quantity: 1 },
  "Colegio San Francisco": { productId: "mochila-escolar-estampada", quantity: 1 },
  "Liceo Bicentenario Andes": { productId: "libreta-argollada-scribe", quantity: 1 },
  "Colegio Los Robles": { productId: "taza-ceramica-personalizada", quantity: 1 },
};

export interface ResolvedListItem extends ListItem {
  substituted: boolean;
  originalProductId?: string;
}

export function getSchoolList(school: string, grade: string): ResolvedListItem[] {
  const items = [...(GRADE_BASE_LISTS[grade] ?? []), ...(SCHOOL_EXTRA_ITEM[school] ? [SCHOOL_EXTRA_ITEM[school]] : [])];

  return items
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      if (product.stock) {
        return { ...item, substituted: false };
      }
      const replacement = getReplacement(product);
      if (!replacement) return { ...item, substituted: false };
      return {
        productId: replacement.id,
        quantity: item.quantity,
        substituted: true,
        originalProductId: item.productId,
      };
    })
    .filter((item): item is ResolvedListItem => item !== null);
}
