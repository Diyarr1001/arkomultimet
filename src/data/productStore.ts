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
}

const STORAGE_KEY = 'arko_multimet_products_v1';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'crc-low-mn',
    slug: 'crc-low-mn',
    name: 'CRC Low Mn',
    category: 'CRC Grades',
    shortDescription:
      'Low-manganese industrial charge material graded for controlled metallurgical melting and alloy preparation.',
    description:
      'CRC Low Mn is supplied for controlled metallurgical charging and precision alloy preparation where low manganese content is required. Configurable specifications and commercial details can be updated through the admin panel.',
    images: ['/images/casting-aluminium.jpg'],
    specifications: [
      { label: 'Product Name', value: 'CRC Low Mn' },
      { label: 'Category', value: 'CRC Grades' },
      { label: 'Availability', value: 'Configurable via Admin' },
    ],
    applications: [
      'Controlled alloy charge preparation',
      'Foundry raw material feedstock',
      'Industrial metallurgical processing',
    ],
    displayOrder: 1,
    featured: true,
    published: true,
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    id: 'crc-high-mn',
    slug: 'crc-high-mn',
    name: 'CRC High Mn',
    category: 'CRC Grades',
    shortDescription:
      'High-manganese industrial charge material suited for melting and alloying workflows.',
    description:
      'CRC High Mn is prepared for industrial melting and alloying workflows requiring elevated manganese contribution. Configurable specifications and commercial details can be updated through the admin panel.',
    images: ['/images/industry-machinery.jpg'],
    specifications: [
      { label: 'Product Name', value: 'CRC High Mn' },
      { label: 'Category', value: 'CRC Grades' },
      { label: 'Availability', value: 'Configurable via Admin' },
    ],
    applications: [
      'Industrial alloy formulation',
      'Foundry alloying operations',
      'Heavy-duty engineering feedstock',
    ],
    displayOrder: 2,
    featured: true,
    published: true,
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    id: 'copper-99',
    slug: 'copper-99',
    name: 'Copper 99%',
    category: 'Copper Grades',
    shortDescription:
      'High-purity 99% copper grade for electrical, thermal, and non-ferrous casting applications.',
    description:
      'Copper 99% is a high-purity copper grade suited for electrical, thermal, and non-ferrous metal casting applications. Configurable specifications and commercial details can be updated through the admin panel.',
    images: ['/images/casting-copper.jpg'],
    specifications: [
      { label: 'Product Name', value: 'Copper 99%' },
      { label: 'Category', value: 'Copper Grades' },
      { label: 'Availability', value: 'Configurable via Admin' },
    ],
    applications: [
      'Electrical & switchgear components',
      'Thermal management & heat transfer parts',
      'Precision copper alloy casting',
    ],
    displayOrder: 3,
    featured: true,
    published: true,
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    id: 'copper-92',
    slug: 'copper-92',
    name: 'Copper 92%',
    category: 'Copper Grades',
    shortDescription:
      '92% copper grade offering balanced conductivity and alloy blending versatility.',
    description:
      'Copper 92% is suited for general industrial non-ferrous casting, alloy blending, and mechanical hardware applications. Configurable specifications and commercial details can be updated through the admin panel.',
    images: ['/images/casting-copper.jpg'],
    specifications: [
      { label: 'Product Name', value: 'Copper 92%' },
      { label: 'Category', value: 'Copper Grades' },
      { label: 'Availability', value: 'Configurable via Admin' },
    ],
    applications: [
      'Industrial fittings & valve components',
      'Non-ferrous alloy blending',
      'General engineering castings',
    ],
    displayOrder: 4,
    featured: true,
    published: true,
    updatedAt: '2026-12-29T00:00:00.000Z',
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
