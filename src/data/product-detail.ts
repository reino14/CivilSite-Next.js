import { allProducts, type Product } from './product';
import { sampleProduct, type ProductDetailData } from '@/components/products/product-detail';

/* ---------------------------------------------------
   Curated overrides — produk yang detail page-nya sudah
   ditulis tangan sepersis mungkin dengan mockup (mis. RC Beam
   Design Calculator). Tambahkan produk lain ke sini kalau
   kamu mau kontrol penuh atas konten detail page-nya.
--------------------------------------------------- */

const overrides: Record<string, ProductDetailData> = {
  'rc-beam-design-calculator': sampleProduct,
};

/* ---------------------------------------------------
   Generator — otomatis membangun ProductDetailData dari
   data produk yang ringan (Product), untuk produk yang
   belum punya override manual. Ini yang bikin produk baru
   yang kamu tambahkan ke data/products.ts langsung punya
   halaman detail yang jalan, tanpa perlu ditulis manual.
--------------------------------------------------- */

function categoryLabel(category: Product['category']): string {
  switch (category) {
    case 'calculator':
      return 'Engineering Calculators';
    case '3d-model':
      return 'CAD & 3D Models';
    case 'document':
      return 'Project Documents';
    default:
      return 'Products';
  }
}

const featureTemplates: Record<Product['category'], string[]> = {
  calculator: [
    'Automated calculations aligned with recognized design standards',
    'Clear inputs, color-coded cells, and locked formulas',
    'Detailed design summary with pass/fail checks',
    'Printable outputs and professional report layout',
    'Ideal for engineers, consultants, and design teams',
  ],
  '3d-model': [
    'Accurate geometry ready for design and coordination',
    'Clean, organized layers and components',
    'Compatible with standard industry software',
    'Easy to customize for your specific project',
    'Ideal for presentations, coordination, and detailing',
  ],
  document: [
    'Professionally formatted and ready to use',
    'Fully editable to match your project and branding',
    'Clear structure that is easy to fill in on site or in the office',
    'Print-ready and digital-friendly',
    'Ideal for daily project documentation and reporting',
  ],
};

const actionShotTemplates = [
  { title: 'Input & Parameters', description: 'Enter your project data and parameters with ease.' },
  { title: 'Design Process', description: 'Automated design steps tailored to your inputs.' },
  { title: 'Summary & Checks', description: 'Clear summary of results and compliance checks.' },
  { title: 'Final Output', description: 'Professional, ready-to-use output for your project.' },
];

function buildBreadcrumb(product: Product) {
  return [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: categoryLabel(product.category), href: `/products?category=${product.category}` },
    { label: product.title, href: '#' },
  ];
}

function buildBadges(product: Product): string[] {
  const badges: string[] = [];
  if (product.standards.length > 0) badges.push(product.standards[0]);
  badges.push('Editable');
  if (product.standards.length > 0) badges.push('Code-Compliant');
  badges.push('Ready to Use');
  return badges;
}

function buildGalleryImages(product: Product) {
  // Placeholder: pakai gambar utama yang sama untuk tiap slot gallery.
  // Ganti tiap src di bawah dengan foto/screenshot berbeda per produk kalau sudah ada.
  return [
    { src: product.image, alt: product.title },
    { src: product.image, alt: `${product.title} detail 1` },
    { src: product.image, alt: `${product.title} detail 2` },
    { src: product.image, alt: `${product.title} detail 3` },
  ];
}

function buildIncludedFiles(product: Product) {
  const baseName = product.title.replace(/[^a-zA-Z0-9]+/g, '_');
  switch (product.fileFormat) {
    case 'xlsx':
      return [
        { name: `${baseName}.xlsx`, type: 'xlsx' as const, description: 'The main editable Excel file.' },
        { name: 'User_Guide.pdf', type: 'pdf' as const, description: 'Step-by-step instructions for using this template.' },
      ];
    case 'dwg':
      return [
        { name: `${baseName}.dwg`, type: 'other' as const, description: 'The main AutoCAD drawing file.' },
        { name: 'Reference_Notes.pdf', type: 'pdf' as const, description: 'Layer guide and usage notes.' },
      ];
    case 'skp':
      return [
        { name: `${baseName}.skp`, type: 'other' as const, description: 'The main SketchUp model file.' },
        { name: 'Reference_Notes.pdf', type: 'pdf' as const, description: 'Component guide and usage notes.' },
      ];
    case 'docx':
      return [{ name: `${baseName}.docx`, type: 'docx' as const, description: 'The main editable Word document.' }];
    default:
      return [{ name: `${baseName}.pdf`, type: 'pdf' as const, description: 'The main document file.' }];
  }
}

const formatLabelMap: Record<Product['fileFormat'], string> = {
  xlsx: 'Excel (.xlsx)',
  dwg: 'AutoCAD (.dwg)',
  skp: 'SketchUp (.skp)',
  docx: 'Word (.docx)',
  pdf: 'PDF (.pdf)',
};

function buildSpecs(product: Product) {
  return [
    { label: 'File Format', value: formatLabelMap[product.fileFormat] },
    { label: 'Standards', value: product.standards.length > 0 ? product.standards.join(', ') : 'General best practice' },
    { label: 'Software Compatibility', value: product.software.join(', ') },
    { label: 'Update Support', value: 'Free updates for 12 months' },
    { label: 'Delivery Type', value: 'Digital Download (Instant Access)' },
    { label: 'License Type', value: 'Single-User License' },
  ];
}

function buildReviews(product: Product) {
  return [
    {
      name: 'A. Rahman',
      role: 'Civil Engineer',
      verified: true,
      rating: 5,
      comment: `Really solid ${product.title.toLowerCase()}. Saved me a lot of time and the results were accurate.`,
      timeAgo: '2 weeks ago',
    },
    {
      name: 'S. Wijaya',
      role: 'Project Consultant',
      verified: true,
      rating: 5,
      comment: 'Well organized and easy to adapt to our project needs. Would recommend to other engineers.',
      timeAgo: '1 month ago',
    },
  ];
}

function buildRatingBreakdown(rating: number) {
  if (rating >= 4.8) {
    return [
      { stars: 5, percent: 90 },
      { stars: 4, percent: 7 },
      { stars: 3, percent: 2 },
      { stars: 2, percent: 1 },
      { stars: 1, percent: 0 },
    ];
  }
  if (rating >= 4.5) {
    return [
      { stars: 5, percent: 78 },
      { stars: 4, percent: 15 },
      { stars: 3, percent: 5 },
      { stars: 2, percent: 1 },
      { stars: 1, percent: 1 },
    ];
  }
  return [
    { stars: 5, percent: 60 },
    { stars: 4, percent: 25 },
    { stars: 3, percent: 10 },
    { stars: 2, percent: 3 },
    { stars: 1, percent: 2 },
  ];
}

export function buildRelatedProducts(product: Product, all: Product[] = allProducts) {
  const sameCategory = all.filter((p) => p.id !== product.id && p.category === product.category);
  const others = all.filter((p) => p.id !== product.id && p.category !== product.category);
  const picks = [...sameCategory, ...others].slice(0, 4);

  return picks.map((p) => ({
    slug: p.slug,
    title: p.title,
    image: p.image,
    badge: p.badge,
    price: p.price,
    rating: p.rating,
    reviews: p.sales,
    purchases: p.sales,
  }));
}

export function generateProductDetail(product: Product): ProductDetailData {
  return {
    breadcrumb: buildBreadcrumb(product),
    title: product.title,
    subtitle: product.format,
    price: product.price,
    rating: product.rating,
    reviewCount: product.sales,
    purchaseCount: product.sales,
    badges: buildBadges(product),
    images: buildGalleryImages(product),
    description: `${product.title} is a ${categoryLabel(product.category).toLowerCase()} resource built to help engineering teams work faster and with more confidence. ${product.format}.`,
    features: featureTemplates[product.category],
    includedFiles: buildIncludedFiles(product),
    licenseNote: 'Single-use license. For team or multi-license users, contact us.',
    specs: buildSpecs(product),
    overviewFeatures: featureTemplates[product.category],
    actionShots: actionShotTemplates.map((shot) => ({ ...shot, image: product.image })),
    relatedProducts: buildRelatedProducts(product),
    reviews: buildReviews(product),
    ratingBreakdown: buildRatingBreakdown(product.rating),
  };
}

/* ---------------------------------------------------
   Fungsi utama yang dipanggil dari app/products/[slug]/page.tsx
--------------------------------------------------- */

export function getProductBySlug(slug: string): ProductDetailData | undefined {
  const product = allProducts.find((p) => p.slug === slug);

  if (overrides[slug]) {
    // Tetap pakai konten hand-authored (deskripsi, fitur, specs, reviews),
    // tapi related products selalu dihitung ulang dari katalog asli
    // supaya link & harga selalu sinkron dengan listing.
    return {
      ...overrides[slug],
      relatedProducts: product ? buildRelatedProducts(product) : overrides[slug].relatedProducts,
    };
  }

  if (!product) return undefined;
  return generateProductDetail(product);
}