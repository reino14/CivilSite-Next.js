'use client';

import Image from 'next/image';
import { useRef } from 'react';
import {
  Calculator,
  Box,
  FileText,
  ShieldCheck,
  Clock3,
  Target,
  Headphones,
  Star,
  ChevronRight,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';

/* ---------------------------------------------------
   Data — ganti dengan data asli dari katalog produk kamu
--------------------------------------------------- */

const tools = [
  {
    icon: Calculator,
    title: 'Engineering Calculator',
    description: 'Accurate, editable calculation templates aligned with major international codes.',
    linkLabel: 'Browse Calculators',
    href: '/products?category=calculator',
  },
  {
    icon: Box,
    title: 'CAD & 3D Models',
    description: 'High-quality CAD blocks, details, and 3D models to speed up design.',
    linkLabel: 'Explore Models',
    href: '/products?category=3d-model',
  },
  {
    icon: FileText,
    title: 'Project Documents',
    description: 'Ready-to-use documents for contracts, BOQs, method statements and more.',
    linkLabel: 'View Documents',
    href: '/products?category=document',
  },
];

const products = [
  {
    image: '/images/products/shopping-mall-floor-plan.jpg',
    badge: 'TEMPLATE',
    title: 'Shopping Mall Floor Plan',
    format: 'AutoCAD DWG',
    description: 'Detailed architectural floor plan for shopping mall layout.',
    rating: 4.8,
    reviews: '214 purchases',
    price: 24,
  },
  {
    image: '/images/products/rc-beam-design-calculator.jpg',
    badge: 'CALCULATOR',
    title: 'RC Beam Design Calculator',
    format: 'Excel Template',
    description: 'ACI-318 compliant RC beam design calculator with auto checks.',
    rating: 4.9,
    reviews: '1.2k sales',
    price: 35,
  },
  {
    image: '/images/products/reinforced-foundation-3d.jpg',
    badge: '3D MODEL',
    title: 'Reinforced Foundation 3D',
    format: 'SketchUp Model',
    description: 'Parametric reinforced footing model with rebar detailing.',
    rating: 4.7,
    reviews: '356 sold',
    price: 49,
  },
  {
    image: '/images/products/method-statement-template.jpg',
    badge: 'DOCUMENT',
    title: 'Method Statement Template',
    format: 'MS Word Template',
    description: 'Professional method statement template for construction projects.',
    rating: 4.8,
    reviews: '782 sales',
    price: 18,
  },
];

const trustItems = [
  {
    icon: ShieldCheck,
    title: 'Code Compliant',
    description: 'Aligned with ACI, ASCE, BS, Eurocode & more.',
  },
  {
    icon: Clock3,
    title: 'Save Time',
    description: 'Ready-to-use templates that speed up your work.',
  },
  {
    icon: Target,
    title: 'Accurate & Reliable',
    description: 'Engineered for precision you can trust.',
  },
  {
    icon: Headphones,
    title: 'Expert Support',
    description: "We're here to help at every step.",
  },
];

function RatingStars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rounded ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}
        />
      ))}
    </div>
  );
}

export default function Features() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollNext = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: scrollRef.current.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-[#04152F] md:text-4xl">
            Tools Built for Civil Engineering Workflows
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-blue-600" />
        </div>

        {/* Tools Grid */}
        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#04152F]">{tool.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{tool.description}</p>
                <a
                  href={tool.href}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                >
                  {tool.linkLabel}
                  <ArrowRight size={16} />
                </a>
              </div>
            );
          })}
        </div>

        {/* Trending Now */}
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-2xl font-bold text-[#04152F]">Trending Now</h3>
          <a
            href="/products"
            className="hidden items-center gap-1 text-sm font-semibold text-blue-600 transition hover:text-blue-700 sm:inline-flex"
          >
            View All Products
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Product Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {products.map((product) => (
              <div
                key={product.title}
                className="w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
              >
                <div className="relative h-44 w-full bg-slate-100">
                  <Image src={product.image} alt={product.title} fill className="object-cover" />
                  <span className="absolute left-3 top-3 rounded-md bg-[#04152F] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white">
                    {product.badge}
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="font-semibold text-[#04152F]">{product.title}</h4>
                  <p className="text-xs text-slate-400">{product.format}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-500">{product.description}</p>

                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <RatingStars rating={product.rating} />
                    <span className="font-semibold text-[#04152F]">{product.rating}</span>
                    <span className="text-slate-400">· {product.reviews}</span>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold text-[#04152F]">${product.price.toFixed(2)}</span>
                    <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500">
                      View Product
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={scrollNext}
            aria-label="Next products"
            className="absolute right-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-white text-[#04152F] shadow-lg ring-1 ring-slate-200 transition hover:bg-slate-50 md:flex"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Trust Bar */}
        <div className="mt-16 rounded-2xl bg-blue-50 p-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <Icon size={28} className="mt-0.5 shrink-0 text-blue-600" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#04152F] sm:text-base">{item.title}</h4>
                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#04152F] p-8 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600">
              <ShieldCheck size={24} className="text-white" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">Need something custom?</h4>
              <p className="mt-1 max-w-md text-sm text-slate-300">
                Our team can create tailored templates, calculators and documents for your unique project needs.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <button className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-500">
              <MessageCircle size={18} />
              Contact Us Today
            </button>
            <span className="text-xs text-slate-400">Fast response · Personal support</span>
          </div>
        </div>
      </div>
    </section>
  );
}