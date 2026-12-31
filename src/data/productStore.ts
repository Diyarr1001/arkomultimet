export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  images: string[];
  specifications: ProductSpec[];
  applications: string[];
  displayOrder: number;
  featured: boolean;
  published: boolean;
  updatedAt: string;
  verificationNote?: string;
}

const STORAGE_KEY = 'arko_multimet_products_v1';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'crc-low-mn',
    slug: 'crc-low-mn',
    name: 'CRC Low Mn',
    category: 'CRC Grades',
    shortDescription:
      'Low-manganese industrial charge material graded for melting and alloy preparation.',
    description:
      'CRC Low Mn is supplied as charge material for melting and alloy preparation where low manganese content is specified. Detailed chemical composition, sizing, weight tolerances, and commercial terms are available on quotation and pending final approval.',
    images: ['/images/casting-aluminium-640.webp'],
    specifications: [
      { label: 'Material / Grade', value: 'CRC Low Mn (chemical limits pending approval)' },
      { label: 'Category', value: 'CRC Grades' },
      { label: 'Dimensions / Form', value: 'Pending confirmation' },
      { label: 'Unit / Batch Weight', value: 'Pending confirmation' },
      { label: 'Manufacturing Process', value: 'Sorting and grading for furnace charging' },
    ],
    applications: [
      'Alloy charge preparation',
      'Foundry raw material feedstock',
      'Industrial metallurgical processing',
    ],
    displayOrder: 1,
    featured: true,
    published: true,
    updatedAt: '2026-12-31T00:00:00.000Z',
    verificationNote: 'Technical specification values pending company approval. Image is illustrative.',
  },
  {
    id: 'crc-high-mn',
    slug: 'crc-high-mn',
    name: 'CRC High Mn',
    category: 'CRC Grades',
    shortDescription:
      'High-manganese industrial charge material suited for melting and alloying workflows.',
    description:
      'CRC High Mn is prepared for industrial melting and alloying workflows where elevated manganese contribution is required. Detailed chemical composition, sizing, weight tolerances, and commercial terms are available on quotation and pending final approval.',
    images: ['/images/industry-machinery-640.webp'],
    specifications: [
      { label: 'Material / Grade', value: 'CRC High Mn (chemical limits pending approval)' },
      { label: 'Category', value: 'CRC Grades' },
      { label: 'Dimensions / Form', value: 'Pending confirmation' },
      { label: 'Unit / Batch Weight', value: 'Pending confirmation' },
      { label: 'Manufacturing Process', value: 'Sorting and grading for furnace charging' },
    ],
    applications: [
      'Alloy formulation',
      'Foundry alloying operations',
      'Industrial engineering feedstock',
    ],
    displayOrder: 2,
    featured: true,
    published: true,
    updatedAt: '2026-12-31T00:00:00.000Z',
    verificationNote: 'Technical specification values pending company approval. Image is illustrative.',
  },
  {
    id: 'copper-99',
    slug: 'copper-99',
    name: 'Copper 99%',
    category: 'Copper Grades',
    shortDescription:
      '99% copper grade for electrical, thermal, and non-ferrous casting applications.',
    description:
      'Copper 99% is a high-purity copper grade intended for electrical, thermal, and non-ferrous metal casting applications. Assay certificates, form factors, and delivery quantities are confirmed on quotation.',
    images: ['/images/casting-copper-640.webp'],
    specifications: [
      { label: 'Material / Grade', value: 'Copper 99% (assay pending approval)' },
      { label: 'Category', value: 'Copper Grades' },
      { label: 'Dimensions / Form', value: 'Pending confirmation' },
      { label: 'Unit / Batch Weight', value: 'Pending confirmation' },
      { label: 'Manufacturing Process', value: 'Non-ferrous melting and casting supply' },
    ],
    applications: [
      'Electrical and switchgear components',
      'Thermal transfer parts',
      'Non-ferrous copper alloy casting',
    ],
    displayOrder: 3,
    featured: true,
    published: true,
    updatedAt: '2026-12-31T00:00:00.000Z',
    verificationNote: 'Technical specification values pending company approval. Image is illustrative.',
  },
  {
    id: 'copper-92',
    slug: 'copper-92',
    name: 'Copper 92%',
    category: 'Copper Grades',
    shortDescription:
      '92% copper grade for non-ferrous casting, alloy blending, and mechanical hardware.',
    description:
      'Copper 92% is intended for general industrial non-ferrous casting, alloy blending, and mechanical hardware applications. Exact impurity limits, dimensions, and delivery schedules are confirmed on quotation.',
    images: ['/images/casting-copper-640.webp'],
    specifications: [
      { label: 'Material / Grade', value: 'Copper 92% (assay pending approval)' },
      { label: 'Category', value: 'Copper Grades' },
      { label: 'Dimensions / Form', value: 'Pending confirmation' },
      { label: 'Unit / Batch Weight', value: 'Pending confirmation' },
      { label: 'Manufacturing Process', value: 'Non-ferrous alloy blending and casting supply' },
    ],
    applications: [
      'Industrial fittings and valve components',
      'Non-ferrous alloy blending',
      'General engineering castings',
    ],
    displayOrder: 4,
    featured: true,
    published: true,
    updatedAt: '2026-12-31T00:00:00.000Z',
    verificationNote: 'Technical specification values pending company approval. Image is illustrative.',
  },
  {
    id: 'fish-cutting',
    slug: 'fish-cutting',
    name: 'Fish Cutting',
    category: 'Processed Cutting Grades',
    shortDescription:
      'Processed metal cutting grade prepared for furnace charging and batch melting.',
    description:
      'Fish Cutting refers to processed metal material cut for convenient furnace charging and batch handling. Exact base metal, sizing, and availability are pending company confirmation before technical publication.',
    images: ['/images/casting-zinc-640.webp'],
    specifications: [
      { label: 'Material / Grade', value: 'Fish Cutting (base metal pending confirmation)' },
      { label: 'Category', value: 'Processed Cutting Grades' },
      { label: 'Dimensions / Form', value: 'Pending confirmation' },
      { label: 'Unit / Batch Weight', value: 'Pending confirmation' },
      { label: 'Manufacturing Process', value: 'Cutting and sorting for furnace charging' },
    ],
    applications: [
      'Induction and crucible furnace charging',
      'Batch alloy preparation',
      'Foundry melting operations',
    ],
    displayOrder: 5,
    featured: false,
    published: true,
    updatedAt: '2026-12-31T00:00:00.000Z',
    verificationNote: 'Retained from existing catalog data; technical meaning and base metal pending confirmation.',
  },
];

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getAllProducts(): Product[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
      return [...INITIAL_PRODUCTS];
    }
    const parsed = JSON.parse(raw) as Product[];
    return parsed.sort((a, b) => a.displayOrder - b.displayOrder);
  } catch {
    return [...INITIAL_PRODUCTS];
  }
}

export function saveAllProducts(products: Product[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  window.dispatchEvent(new Event('arko-products-updated'));
}

export function getPublishedProducts(): Product[] {
  return getAllProducts().filter((p) => p.published);
}

export function getFeaturedPublishedProducts(): Product[] {
  return getPublishedProducts().filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return getPublishedProducts().find((p) => p.slug === slug);
}

export function resetProductsToDefault(): void {
  saveAllProducts([...INITIAL_PRODUCTS]);
}
