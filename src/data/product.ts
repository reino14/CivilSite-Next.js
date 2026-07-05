export interface Product {
  id: number;
  slug: string;
  title: string;
  category: 'calculator' | '3d-model' | 'document';
  badge: string;
  fileFormat: 'xlsx' | 'dwg' | 'skp' | 'docx' | 'pdf';
  format: string;
  standards: string[];
  software: string[];
  rating: number;
  sales: number;
  price: number;
  image: string;
}

/* ---------------------------------------------------
   Satu-satunya sumber data produk — dipakai oleh products.tsx
   (listing) dan product-details.ts (generator halaman detail).
   Ganti isi array ini dengan data katalog asli kamu nanti.
--------------------------------------------------- */

export const allProducts: Product[] = [
  {
    id: 1,
    slug: 'beam-design-calculator',
    title: 'Beam Design Calculator (Concrete)',
    category: 'calculator',
    badge: 'CALCULATOR',
    fileFormat: 'xlsx',
    format: 'Excel-based calculation template (ACI 318-19)',
    standards: ['ACI'],
    software: ['Excel'],
    rating: 4.8,
    sales: 214,
    price: 39,
    image: '/images/products/beam-design-calculator.jpg',
  },
  {
    id: 2,
    slug: 'steel-connection-design-calculator',
    title: 'Steel Connection Design Calculator',
    category: 'calculator',
    badge: 'CALCULATOR',
    fileFormat: 'xlsx',
    format: 'Excel-based calculation template (AISC 360-16)',
    standards: ['AISC'],
    software: ['Excel'],
    rating: 4.9,
    sales: 162,
    price: 49,
    image: '/images/products/steel-connection-calculator.jpg',
  },
  {
    id: 3,
    slug: 'house-2d-plan-autocad-template',
    title: 'House 2D Plan AutoCAD Template',
    category: '3d-model',
    badge: 'DWG',
    fileFormat: 'dwg',
    format: 'DWG - Architectural Drawing (Metric)',
    standards: [],
    software: ['AutoCAD'],
    rating: 4.7,
    sales: 128,
    price: 29,
    image: '/images/products/house-2d-plan.jpg',
  },
  {
    id: 4,
    slug: '3d-house-model-sketchup',
    title: '3D House Model SketchUp',
    category: '3d-model',
    badge: 'SKP',
    fileFormat: 'skp',
    format: 'SKP - 3D Model (Residential)',
    standards: [],
    software: ['SketchUp'],
    rating: 4.8,
    sales: 96,
    price: 79,
    image: '/images/products/3d-house-model.jpg',
  },
  {
    id: 5,
    slug: 'daily-site-report-template',
    title: 'Daily Site Report Template',
    category: 'document',
    badge: 'DOCX',
    fileFormat: 'docx',
    format: 'DOCX - Editable Document (Print & Digital)',
    standards: [],
    software: ['Microsoft Word'],
    rating: 4.9,
    sales: 201,
    price: 19,
    image: '/images/products/daily-site-report.jpg',
  },
  {
    id: 6,
    slug: 'material-request-form-template',
    title: 'Material Request Form Template',
    category: 'document',
    badge: 'XLSX',
    fileFormat: 'xlsx',
    format: 'Excel - PDF (Project Form)',
    standards: [],
    software: ['Excel'],
    rating: 4.8,
    sales: 143,
    price: 16,
    image: '/images/products/material-request-form.jpg',
  },
  {
    id: 7,
    slug: 'rc-beam-design-calculator',
    title: 'RC Beam Design Calculator',
    category: 'calculator',
    badge: 'CALCULATOR',
    fileFormat: 'xlsx',
    format: 'Excel-based calculation template (ACI 318-19)',
    standards: ['ACI'],
    software: ['Excel'],
    rating: 4.9,
    sales: 118,
    price: 49,
    image: '/images/products/rc-beam-design-calculator.jpg',
  },
  {
    id: 8,
    slug: 'reinforced-foundation-3d-model',
    title: 'Reinforced Foundation 3D Model',
    category: '3d-model',
    badge: 'SKP',
    fileFormat: 'skp',
    format: 'SKP - 3D Model (RC Footing & Column)',
    standards: [],
    software: ['SketchUp'],
    rating: 4.8,
    sales: 87,
    price: 69,
    image: '/images/products/reinforced-foundation-3d.jpg',
  },
  {
    id: 9,
    slug: 'method-statement-template',
    title: 'Method Statement Template',
    category: 'document',
    badge: 'DOCX',
    fileFormat: 'docx',
    format: 'DOCX - Editable Document (Project Documentation)',
    standards: [],
    software: ['Microsoft Word'],
    rating: 4.8,
    sales: 782,
    price: 19,
    image: '/images/products/method-statement-template.jpg',
  },
];

export function getProductBySlugRaw(slug: string): Product | undefined {
  return allProducts.find((p) => p.slug === slug);
}