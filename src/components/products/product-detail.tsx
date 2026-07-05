'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Star,
  ShieldCheck,
  BadgeCheck,
  FileCheck,
  Lock,
  Zap,
  Target,
  Headphones,
  FileText,
  ShoppingCart,
  ClipboardList,
  BarChart3,
  Users,
  Check,
  MessageSquare,
} from 'lucide-react';

/* ---------------------------------------------------
   Types
--------------------------------------------------- */

interface GalleryImage {
  src: string;
  alt: string;
}

interface IncludedFile {
  name: string;
  type: 'xlsx' | 'pdf' | 'docx' | 'other';
  description?: string;
}

interface ActionShot {
  image: string;
  title: string;
  description: string;
}

interface RelatedProduct {
  slug: string;
  title: string;
  image: string;
  badge: string;
  price: number;
  rating: number;
  reviews: number;
  purchases: number;
}

interface Review {
  name: string;
  role: string;
  verified: boolean;
  rating: number;
  comment: string;
  timeAgo: string;
}

export interface ProductDetailData {
  breadcrumb: { label: string; href: string }[];
  title: string;
  subtitle: string;
  price: number;
  rating: number;
  reviewCount: number;
  purchaseCount: number;
  badges: string[];
  images: GalleryImage[];
  description: string;
  features: string[];
  includedFiles: IncludedFile[];
  licenseNote: string;
  specs: { label: string; value: string }[];
  overviewFeatures: string[];
  actionShots: ActionShot[];
  relatedProducts: RelatedProduct[];
  reviews: Review[];
  ratingBreakdown: { stars: number; percent: number }[];
}

/* ---------------------------------------------------
   Sample data — ganti dengan data produk asli (mis. hasil
   fetch berdasarkan slug di app/products/[slug]/page.tsx)
--------------------------------------------------- */

export const sampleProduct: ProductDetailData = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Engineering Calculators', href: '/products?category=calculator' },
    { label: 'RC Beam Design Calculator', href: '#' },
  ],
  title: 'RC Beam Design Calculator',
  subtitle: 'Editable Excel template for reinforced concrete beam design',
  price: 29,
  rating: 4.9,
  reviewCount: 128,
  purchaseCount: 1245,
  badges: ['ACI 318', 'Editable', 'Code-Compliant', 'Ready to Use'],
  images: [
    { src: '/images/products/rc-beam-calculator/main.jpg', alt: 'RC Beam Design Calculator overview' },
    { src: '/images/products/rc-beam-calculator/thumb-1.jpg', alt: 'Input sheet' },
    { src: '/images/products/rc-beam-calculator/thumb-2.jpg', alt: 'Reinforcement design' },
    { src: '/images/products/rc-beam-calculator/thumb-3.jpg', alt: 'Design summary' },
    { src: '/images/products/rc-beam-calculator/thumb-4.jpg', alt: 'Report output' },
  ],
  description:
    'Design reinforced concrete beams faster and with confidence. Our RC Beam Design Calculator is an easy-to-use Excel template built in accordance with ACI 318-19 to help you deliver accurate, code-compliant designs in minutes.',
  features: [
    'Automated flexural, shear, and deflection checks',
    'Clear inputs, color-coded cells, and locked formulas',
    'Detailed design summary with reinforcement schedules',
    'Printable outputs and professional report layout',
    'Ideal for engineers, consultants, and design teams',
  ],
  includedFiles: [
    { name: 'RC_Beam_Design_Calculator.xlsx', type: 'xlsx', description: 'The main editable Excel calculation template.' },
    { name: 'User_Guide.pdf', type: 'pdf', description: 'Step-by-step instructions for using the template correctly.' },
    {
      name: 'Sample_Calculation (Step-by-Step)',
      type: 'pdf',
      description: 'A worked example to help you get started quickly.',
    },
  ],
  licenseNote: 'Single-use license. For team or multi-license users, contact us.',
  specs: [
    { label: 'File Format', value: 'Excel (.xlsx) + PDF' },
    { label: 'Standards', value: 'ACI 318-19' },
    { label: 'Software Compatibility', value: 'Microsoft Excel 2016 or later' },
    { label: 'Update Support', value: 'Free updates for 12 months' },
    { label: 'Delivery Type', value: 'Digital Download (Instant Access)' },
    { label: 'License Type', value: 'Single-User License' },
  ],
  overviewFeatures: [
    'Flexural design with singly or doubly reinforced sections',
    'Shear design with stirrup spacing and capacity checks',
    'Deflection and crack width verification',
    'Clear, professional report layout ready to print',
    'Fully editable and easy to adapt for your projects',
  ],
  actionShots: [
    {
      image: '/images/products/rc-beam-calculator/action-1.jpg',
      title: 'Input & Material Data',
      description: 'Enter geometry, materials, loads, and parameters with ease.',
    },
    {
      image: '/images/products/rc-beam-calculator/action-2.jpg',
      title: 'Reinforcement Design',
      description: 'Automated flexural and shear design details.',
    },
    {
      image: '/images/products/rc-beam-calculator/action-3.jpg',
      title: 'Design Summary',
      description: 'Clear summary of results and code compliance checks.',
    },
    {
      image: '/images/products/rc-beam-calculator/action-4.jpg',
      title: 'Report Output',
      description: 'Professional print-ready report for documentation.',
    },
  ],
  relatedProducts: [
    {
      slug: 'steel-connection-design-calculator',
      title: 'Steel Connection Design Calculator',
      image: '/images/products/steel-connection-calculator.jpg',
      badge: 'CALCULATOR',
      price: 27,
      rating: 4.9,
      reviews: 34,
      purchases: 876,
    },
    {
      slug: 'reinforced-foundation-3d-model',
      title: 'Reinforced Foundation 3D Model',
      image: '/images/products/reinforced-foundation-3d.jpg',
      badge: 'SKP',
      price: 34,
      rating: 4.9,
      reviews: 103,
      purchases: 1102,
    },
    {
      slug: 'method-statement-template',
      title: 'Method Statement Template',
      image: '/images/products/method-statement-template.jpg',
      badge: 'DOCX',
      price: 19,
      rating: 4.8,
      reviews: 143,
      purchases: 782,
    },
    {
      slug: 'daily-site-report-template',
      title: 'Daily Site Report Template',
      image: '/images/products/daily-site-report.jpg',
      badge: 'DOCX',
      price: 15,
      rating: 4.9,
      reviews: 201,
      purchases: 1340,
    },
  ],
  reviews: [
    {
      name: 'John D.',
      role: 'Civil Engineer',
      verified: true,
      rating: 5,
      comment: 'Excellent template! It saved me hours of work on our project. Very accurate and easy to use.',
      timeAgo: '2 weeks ago',
    },
    {
      name: 'Sarah M.',
      role: 'Structural Engineer',
      verified: true,
      rating: 5,
      comment: 'Professional design and well-structured sheets. The reports are client-ready and it follows ACI 318-19 perfectly.',
      timeAgo: '3 weeks ago',
    },
    {
      name: 'Michael T.',
      role: 'Project Consultant',
      verified: true,
      rating: 5,
      comment: 'Great tool for everyday design. The checks are reliable and it follows ACI 318-19 perfectly.',
      timeAgo: '1 month ago',
    },
  ],
  ratingBreakdown: [
    { stars: 5, percent: 92 },
    { stars: 4, percent: 5 },
    { stars: 3, percent: 2 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 0 },
  ],
};

const badgeIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Editable: BadgeCheck,
  'Code-Compliant': ShieldCheck,
  'Ready to Use': FileCheck,
};

const fileTypeStyles: Record<string, { bg: string; color: string }> = {
  xlsx: { bg: 'bg-green-50', color: 'text-green-600' },
  pdf: { bg: 'bg-red-50', color: 'text-red-600' },
  docx: { bg: 'bg-blue-50', color: 'text-blue-600' },
  other: { bg: 'bg-slate-50', color: 'text-slate-600' },
};

const trustItems = [
  { icon: Lock, title: 'Secure Checkout', description: '100% secure payment' },
  { icon: Zap, title: 'Instant Access After Payment', description: 'Download immediately' },
  { icon: Target, title: 'Built for Accuracy', description: 'Engineered for precision' },
  { icon: Headphones, title: 'Expert Support', description: "We're here to help every step of the way" },
];

const whatsInside = [
  { icon: ClipboardList, title: 'Comprehensive Sheets', description: 'Complete input sheets for geometry, materials, loads, and design parameters with clear guidance.' },
  { icon: BarChart3, title: 'Design Outputs', description: 'Automated design summary, reinforcement checks, and pass/fail results.' },
  { icon: ShieldCheck, title: 'Code Standards', description: 'Based on ACI 318-19 with built-in formulas and compliance checks.' },
  { icon: Users, title: 'Built for Professionals', description: 'Trusted by civil engineers, consultants, and construction professionals worldwide.' },
];

const howItWorks = [
  { title: 'Purchase & Download', description: 'Complete your purchase and get instant access to download all files.' },
  { title: 'Open in Excel', description: 'Open the template in Microsoft Excel 2016 or later — no add-ins required.' },
  { title: 'Input Your Project Data', description: 'Enter your beam geometry, material properties, and loading parameters.' },
  { title: 'Review Automated Checks', description: 'The calculator instantly runs flexural, shear, and deflection checks.' },
  { title: 'Export & Print', description: 'Generate a clean, professional report ready to share or print.' },
];

type TabKey = 'overview' | 'specifications' | 'how-it-works' | 'what-you-receive';

const tabs: { key: TabKey; label: string }[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'specifications', label: 'Specifications' },
  { key: 'how-it-works', label: 'How It Works' },
  { key: 'what-you-receive', label: 'What You Receive' },
];

function RatingStars({ rating, size = 14 }: { rating: number; size?: number }) {
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} className={i < rounded ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'} />
      ))}
    </div>
  );
}

function initials(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

/* ---------------------------------------------------
   Main component
--------------------------------------------------- */

export default function ProductDetail({
  product = sampleProduct,
  onAddToCart,
  onBuyNow,
}: {
  product?: ProductDetailData;
  onAddToCart?: (product: ProductDetailData) => void;
  onBuyNow?: (product: ProductDetailData) => void;
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [justAdded, setJustAdded] = useState(false);
  const thumbRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);

  const scrollThumbs = () => {
    thumbRef.current?.scrollBy({ left: 160, behavior: 'smooth' });
  };

  const scrollReviews = () => {
    reviewsRef.current?.scrollBy({ left: reviewsRef.current.clientWidth * 0.85, behavior: 'smooth' });
  };

  const handleAddToCart = () => {
    setJustAdded(true);
    onAddToCart?.(product);
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-6">
        {/* Breadcrumb */}
        <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
          {product.breadcrumb.map((crumb, idx) => (
            <span key={crumb.label} className="flex items-center gap-1.5">
              {idx > 0 && <ChevronRight size={14} className="text-slate-300" />}
              {idx === product.breadcrumb.length - 1 ? (
                <span className="font-medium text-[#04152F]">{crumb.label}</span>
              ) : (
                <Link href={crumb.href} className="hover:text-blue-600">
                  {crumb.label}
                </Link>
              )}
            </span>
          ))}
        </nav>

        {/* Gallery + Info */}
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Gallery */}
          <div>
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={product.images[activeImage]?.src}
                  alt={product.images[activeImage]?.alt ?? product.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-green-600 text-white shadow">
                <FileText size={16} />
              </span>
            </div>

            <div className="relative mt-4">
              <div
                ref={thumbRef}
                className="flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      activeImage === idx ? 'border-blue-600' : 'border-transparent'
                    }`}
                  >
                    <Image src={img.src} alt={img.alt} fill className="object-cover" />
                  </button>
                ))}
              </div>
              {product.images.length > 4 && (
                <button
                  onClick={scrollThumbs}
                  aria-label="More thumbnails"
                  className="absolute right-0 top-1/2 hidden h-8 w-8 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-white text-[#04152F] shadow ring-1 ring-slate-200 md:flex"
                >
                  <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Info panel */}
          <div>
            <h1 className="text-2xl font-bold text-[#04152F] sm:text-3xl">{product.title}</h1>
            <p className="mt-2 text-slate-500">{product.subtitle}</p>

            <div className="mt-4 text-3xl font-bold text-blue-600">USD {product.price.toFixed(2)}</div>

            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <RatingStars rating={product.rating} />
              <span className="font-semibold text-[#04152F]">{product.rating}/5</span>
              <span>({product.reviewCount} reviews)</span>
              <span>· {product.purchaseCount.toLocaleString()} purchases</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {product.badges.map((badge) => {
                const Icon = badgeIcons[badge];
                return (
                  <span
                    key={badge}
                    className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 shadow ring-1 ring-slate-100"
                  >
                    {Icon && <Icon size={13} />}
                    {badge}
                  </span>
                );
              })}
            </div>

            <p className="mt-5 text-sm leading-6 text-slate-600">{product.description}</p>

            <ul className="mt-4 space-y-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                  <Check size={16} className="mt-0.5 shrink-0 text-blue-600" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* Included Files */}
            <div className="mt-6 rounded-2xl border border-slate-200 p-4">
              <p className="mb-3 text-sm font-semibold text-[#04152F]">Included Files</p>
              <div className="flex flex-wrap gap-3">
                {product.includedFiles.map((file) => {
                  const style = fileTypeStyles[file.type] ?? fileTypeStyles.other;
                  return (
                    <div
                      key={file.name}
                      className="flex min-w-[140px] flex-1 items-center gap-2 rounded-xl border border-slate-100 p-2.5"
                    >
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${style.bg}`}>
                        <FileText size={18} className={style.color} />
                      </span>
                      <span className="text-xs font-medium text-slate-600">{file.name}</span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                <ShieldCheck size={13} />
                {product.licenseNote}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-500"
              >
                <ShoppingCart size={18} />
                {justAdded ? 'Added to Cart ✓' : 'Add to Cart'}
              </button>
              <button
                onClick={() => onBuyNow?.(product)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Buy Now
              </button>
            </div>
            <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-[#04152F] transition hover:bg-slate-50">
              <MessageSquare size={16} />
              Contact Us for Custom Templates
            </button>
          </div>
        </div>

        {/* Trust Bar */}
        <div className="mt-12 grid grid-cols-1 gap-6 rounded-2xl bg-blue-50 p-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <Icon size={24} className="mt-0.5 shrink-0 text-blue-600" />
                <div>
                  <h4 className="text-sm font-semibold text-[#04152F]">{item.title}</h4>
                  <p className="mt-0.5 text-xs text-slate-500">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* What's Inside */}
        <div className="mt-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-[#04152F]">What's Inside</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whatsInside.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-slate-200 p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h4 className="mt-4 font-semibold text-[#04152F]">{item.title}</h4>
                  <p className="mt-2 text-sm text-slate-500">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex gap-6 overflow-x-auto border-b border-slate-200">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`shrink-0 whitespace-nowrap border-b-2 px-1 pb-3 text-sm font-semibold transition ${
                  activeTab === tab.key ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-[#04152F]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="pt-8">
            {activeTab === 'overview' && (
              <div className="grid gap-10 lg:grid-cols-2">
                <div>
                  <p className="text-sm leading-6 text-slate-600">{product.description}</p>
                  <ul className="mt-4 space-y-2.5">
                    {product.overviewFeatures.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                        <Check size={16} className="mt-0.5 shrink-0 text-blue-600" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  {product.specs.map((spec, idx) => (
                    <div
                      key={spec.label}
                      className={`flex items-center justify-between px-4 py-3 text-sm ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}
                    >
                      <span className="text-slate-500">{spec.label}</span>
                      <span className="font-medium text-[#04152F]">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-slate-200">
                {product.specs.map((spec, idx) => (
                  <div
                    key={spec.label}
                    className={`flex items-center justify-between px-5 py-4 text-sm ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}
                  >
                    <span className="text-slate-500">{spec.label}</span>
                    <span className="font-medium text-[#04152F]">{spec.value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'how-it-works' && (
              <div className="mx-auto max-w-2xl space-y-6">
                {howItWorks.map((step, idx) => (
                  <div key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-semibold text-[#04152F]">{step.title}</h4>
                      <p className="mt-1 text-sm text-slate-500">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'what-you-receive' && (
              <div className="mx-auto grid max-w-2xl gap-4">
                {product.includedFiles.map((file) => {
                  const style = fileTypeStyles[file.type] ?? fileTypeStyles.other;
                  return (
                    <div key={file.name} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${style.bg}`}>
                        <FileText size={20} className={style.color} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#04152F]">{file.name}</p>
                        {file.description && <p className="text-xs text-slate-500">{file.description}</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Action shots */}
        <div className="mt-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-[#04152F]">
            See the {product.title} in Action
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {product.actionShots.map((shot) => (
              <div key={shot.title}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                  <Image src={shot.image} alt={shot.title} fill className="object-cover" />
                </div>
                <h4 className="mt-3 text-sm font-semibold text-[#04152F]">{shot.title}</h4>
                <p className="mt-1 text-xs text-slate-500">{shot.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-2xl font-bold text-[#04152F]">Related Products</h3>
            <Link
              href="/products"
              className="hidden items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:inline-flex"
            >
              View All Products
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {product.relatedProducts.map((rp) => (
              <Link
                key={rp.slug}
                href={`/products/${rp.slug}`}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
              >
                <div className="relative h-36 w-full bg-slate-100">
                  <Image src={rp.image} alt={rp.title} fill className="object-cover" />
                  <span className="absolute left-2 top-2 rounded bg-[#04152F] px-2 py-0.5 text-[10px] font-bold text-white">
                    {rp.badge}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-semibold text-[#04152F]">{rp.title}</h4>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#04152F]">USD {rp.price.toFixed(2)}</span>
                    <ShoppingCart size={15} className="text-slate-400" />
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {rp.rating} ({rp.reviews}) · {rp.purchases.toLocaleString()} purchases
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="mt-16">
          <h3 className="mb-8 text-2xl font-bold text-[#04152F]">Customer Reviews</h3>
          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            <div>
              <div className="text-5xl font-bold text-blue-600">{product.rating}</div>
              <RatingStars rating={product.rating} size={18} />
              <p className="mt-2 text-sm text-slate-500">Based on {product.reviewCount} reviews</p>

              <div className="mt-5 space-y-2">
                {product.ratingBreakdown.map((row) => (
                  <div key={row.stars} className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="w-6">{row.stars}★</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-amber-400" style={{ width: `${row.percent}%` }} />
                    </div>
                    <span className="w-8 text-right">{row.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                ref={reviewsRef}
                className="flex gap-4 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {product.reviews.map((review) => (
                  <div
                    key={review.name}
                    className="w-[85%] shrink-0 rounded-2xl border border-slate-200 p-5 sm:w-[calc(50%-8px)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                        {initials(review.name)}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#04152F]">{review.name}</p>
                        <p className="text-xs text-slate-400">
                          {review.role}
                          {review.verified && ' · Verified Buyer'}
                        </p>
                      </div>
                    </div>
                    <RatingStars rating={review.rating} size={13} />
                    <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
                    <p className="mt-3 text-xs text-slate-400">{review.timeAgo}</p>
                  </div>
                ))}
              </div>

              {product.reviews.length > 2 && (
                <button
                  onClick={scrollReviews}
                  aria-label="More reviews"
                  className="absolute right-0 top-1/2 hidden h-10 w-10 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-white text-[#04152F] shadow-lg ring-1 ring-slate-200 md:flex"
                >
                  <ChevronRight size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}