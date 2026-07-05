'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
  Check,
  Star,
  ShoppingCart,
  ArrowRight,
  MessageSquare,
  Settings2,
  ShieldCheck,
  Target,
  BadgeCheck,
} from 'lucide-react';
import { allProducts, type Product } from '@/data/product';

const badgeColors: Record<string, string> = {
  CALCULATOR: 'bg-green-600',
  XLSX: 'bg-green-600',
  DWG: 'bg-red-700',
  SKP: 'bg-blue-600',
  DOCX: 'bg-slate-700',
  PDF: 'bg-orange-600',
};

const ITEMS_PER_PAGE = 8;

/* ---------------------------------------------------
   Small helpers
--------------------------------------------------- */

function getPageNumbers(current: number, total: number) {
  const delta = 1;
  const range: number[] = [];
  const withDots: (number | string)[] = [];
  let last = 0;

  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
      range.push(i);
    }
  }

  range.forEach((i) => {
    if (last) {
      if (i - last === 2) withDots.push(last + 1);
      else if (i - last > 2) withDots.push('...');
    }
    withDots.push(i);
    last = i;
  });

  return withDots;
}

/* ---------------------------------------------------
   Reusable filter UI pieces
--------------------------------------------------- */

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-slate-200 py-5 first:pt-0 last:border-0">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-left">
        <span className="font-semibold text-[#04152F]">{title}</span>
        <ChevronDown size={18} className={`text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="mt-4 space-y-3">{children}</div>}
    </div>
  );
}

function RadioOption({
  label,
  count,
  checked,
  onClick,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="flex w-full items-center justify-between text-sm">
      <span className="flex items-center gap-2">
        <span
          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
            checked ? 'border-blue-600' : 'border-slate-300'
          }`}
        >
          {checked && <span className="h-2 w-2 rounded-full bg-blue-600" />}
        </span>
        <span className={checked ? 'font-medium text-[#04152F]' : 'text-slate-600'}>{label}</span>
      </span>
      {count !== undefined && <span className="text-xs text-slate-400">{count}</span>}
    </button>
  );
}

function CheckboxOption({
  label,
  count,
  checked,
  onClick,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="flex w-full items-center justify-between text-sm">
      <span className="flex items-center gap-2">
        <span
          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 ${
            checked ? 'border-blue-600 bg-blue-600' : 'border-slate-300'
          }`}
        >
          {checked && <Check size={12} className="text-white" />}
        </span>
        <span className={checked ? 'font-medium text-[#04152F]' : 'text-slate-600'}>{label}</span>
      </span>
      {count !== undefined && <span className="text-xs text-slate-400">{count}</span>}
    </button>
  );
}

function ProductCard({ product, viewMode }: { product: Product; viewMode: 'grid' | 'list' }) {
  const badgeClass = badgeColors[product.badge] ?? 'bg-slate-700';

  if (viewMode === 'list') {
    return (
      <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
        <div className="relative h-28 w-36 shrink-0 overflow-hidden rounded-xl bg-slate-100">
          <Image src={product.image} alt={product.title} fill className="object-cover" />
          <span
            className={`absolute left-2 top-2 rounded px-2 py-0.5 text-[10px] font-bold tracking-wide text-white ${badgeClass}`}
          >
            {product.badge}
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <h4 className="font-semibold text-[#04152F]">{product.title}</h4>
            <p className="text-sm text-slate-400">{product.format}</p>
            <div className="mt-2 flex items-center gap-1 text-sm">
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <span className="font-semibold text-[#04152F]">{product.rating}</span>
              <span className="text-slate-400">({product.sales}) · {product.sales} sales</span>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-lg font-bold text-[#04152F]">${product.price.toFixed(2)}</span>
            <Link
              href={`/products/${product.slug}`}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
      <div className="relative h-40 w-full bg-slate-100">
        <Image src={product.image} alt={product.title} fill className="object-cover" />
        <span
          className={`absolute left-2 top-2 rounded px-2 py-0.5 text-[10px] font-bold tracking-wide text-white ${badgeClass}`}
        >
          {product.badge}
        </span>
      </div>
      <div className="p-4">
        <h4 className="text-sm font-semibold leading-snug text-[#04152F]">{product.title}</h4>
        <p className="mt-1 text-xs text-slate-400">{product.format}</p>

        <div className="mt-2 flex items-center gap-1 text-xs">
          <Star size={13} className="fill-amber-400 text-amber-400" />
          <span className="font-semibold text-[#04152F]">{product.rating}</span>
          <span className="text-slate-400">({product.sales})</span>
        </div>
        <p className="text-xs text-slate-400">{product.sales} sales</p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-base font-bold text-[#04152F]">${product.price.toFixed(2)}</span>
          <button
            aria-label="Add to cart"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-50 hover:text-blue-600"
          >
            <ShoppingCart size={16} />
          </button>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-3 block w-full rounded-lg bg-blue-600 py-2 text-center text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

/* ---------------------------------------------------
   Main component
--------------------------------------------------- */

export default function Products() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<'all' | 'calculator' | '3d-model' | 'document'>('all');
  const [fileTypes, setFileTypes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<'all' | 'under25' | '25-50' | '50-100' | 'over100' | 'custom'>('all');
  const [customMin, setCustomMin] = useState('');
  const [customMax, setCustomMax] = useState('');
  const [software, setSoftware] = useState<string[]>([]);
  const [standards, setStandards] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleValue = (list: string[], setList: (v: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const clearAllFilters = () => {
    setCategory('all');
    setFileTypes([]);
    setPriceRange('all');
    setCustomMin('');
    setCustomMax('');
    setSoftware([]);
    setStandards([]);
    setMinRating(0);
    setSearchQuery('');
  };

  const categoryCounts = useMemo(
    () => ({
      all: allProducts.length,
      calculator: allProducts.filter((p) => p.category === 'calculator').length,
      '3d-model': allProducts.filter((p) => p.category === '3d-model').length,
      document: allProducts.filter((p) => p.category === 'document').length,
    }),
    [],
  );

  const fileTypeCounts = useMemo(
    () => ({
      xlsx: allProducts.filter((p) => p.fileFormat === 'xlsx').length,
      dwg: allProducts.filter((p) => p.fileFormat === 'dwg').length,
      skp: allProducts.filter((p) => p.fileFormat === 'skp').length,
      docx: allProducts.filter((p) => p.fileFormat === 'docx').length,
      pdf: allProducts.filter((p) => p.fileFormat === 'pdf').length,
    }),
    [],
  );

  const filteredProducts = useMemo(() => {
    let result = allProducts.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (fileTypes.length > 0 && !fileTypes.includes(p.fileFormat)) return false;
      if (software.length > 0 && !software.some((s) => p.software.includes(s))) return false;
      if (standards.length > 0 && !standards.some((s) => p.standards.includes(s))) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (searchQuery && !p.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;

      if (priceRange === 'under25' && p.price >= 25) return false;
      if (priceRange === '25-50' && (p.price < 25 || p.price > 50)) return false;
      if (priceRange === '50-100' && (p.price < 50 || p.price > 100)) return false;
      if (priceRange === 'over100' && p.price <= 100) return false;
      if (priceRange === 'custom') {
        const min = customMin ? Number(customMin) : 0;
        const max = customMax ? Number(customMax) : Infinity;
        if (p.price < min || p.price > max) return false;
      }
      return true;
    });

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return b.id - a.id;
        default:
          return b.sales - a.sales;
      }
    });

    return result;
  }, [category, fileTypes, software, standards, minRating, searchQuery, priceRange, customMin, customMax, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [category, fileTypes, priceRange, customMin, customMax, software, standards, minRating, searchQuery, sortBy]);

  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-6">
        {/* Custom Template Banner */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-blue-50 via-blue-50 to-slate-50 p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100">
                <Settings2 size={26} className="text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#04152F] sm:text-xl">Need a Custom Template?</h2>
                <p className="mt-1 max-w-xl text-sm text-slate-500">
                  Get tailored civil engineering templates, calculation sheets, and project documents built for your
                  workflow.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-blue-500" />
                    Tailored to Your Standards
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Target size={14} className="text-blue-500" />
                    Built for Your Workflow
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BadgeCheck size={14} className="text-blue-500" />
                    Professional & Reliable
                  </span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
                Contact Us for Custom Templates
                <ArrowRight size={16} />
              </button>
              <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#04152F] transition hover:bg-slate-50">
                <MessageSquare size={16} />
                Discuss Your Requirements
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Mobile filter trigger */}
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#04152F] lg:hidden"
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>

          {/* Sidebar */}
          <div
            role="presentation"
            onClick={() => setIsFilterOpen(false)}
            className={`fixed inset-0 z-50 bg-black/40 lg:static lg:z-auto lg:block lg:bg-transparent ${
              isFilterOpen ? 'block' : 'hidden'
            }`}
          >
            <aside
              onClick={(e) => e.stopPropagation()}
              className="h-full w-80 max-w-[85%] overflow-y-auto bg-white p-6 lg:h-auto lg:w-72 lg:shrink-0 lg:max-w-none lg:rounded-2xl lg:border lg:border-slate-200"
            >
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#04152F]">Filters</h3>
                <div className="flex items-center gap-4">
                  <button onClick={clearAllFilters} className="text-sm font-semibold text-blue-600 hover:text-blue-700">
                    Clear All
                  </button>
                  <button onClick={() => setIsFilterOpen(false)} className="lg:hidden">
                    <X size={20} className="text-slate-400" />
                  </button>
                </div>
              </div>

              <FilterSection title="Categories">
                <RadioOption
                  label="All Categories"
                  count={categoryCounts.all}
                  checked={category === 'all'}
                  onClick={() => setCategory('all')}
                />
                <RadioOption
                  label="Engineering Calculators"
                  count={categoryCounts.calculator}
                  checked={category === 'calculator'}
                  onClick={() => setCategory('calculator')}
                />
                <RadioOption
                  label="CAD & 3D Models"
                  count={categoryCounts['3d-model']}
                  checked={category === '3d-model'}
                  onClick={() => setCategory('3d-model')}
                />
                <RadioOption
                  label="Project Documents"
                  count={categoryCounts.document}
                  checked={category === 'document'}
                  onClick={() => setCategory('document')}
                />
              </FilterSection>

              <FilterSection title="File Type">
                <CheckboxOption
                  label="Excel (.xlsx)"
                  count={fileTypeCounts.xlsx}
                  checked={fileTypes.includes('xlsx')}
                  onClick={() => toggleValue(fileTypes, setFileTypes, 'xlsx')}
                />
                <CheckboxOption
                  label="AutoCAD (.dwg)"
                  count={fileTypeCounts.dwg}
                  checked={fileTypes.includes('dwg')}
                  onClick={() => toggleValue(fileTypes, setFileTypes, 'dwg')}
                />
                <CheckboxOption
                  label="SketchUp (.skp)"
                  count={fileTypeCounts.skp}
                  checked={fileTypes.includes('skp')}
                  onClick={() => toggleValue(fileTypes, setFileTypes, 'skp')}
                />
                <CheckboxOption
                  label="Word (.docx)"
                  count={fileTypeCounts.docx}
                  checked={fileTypes.includes('docx')}
                  onClick={() => toggleValue(fileTypes, setFileTypes, 'docx')}
                />
                <CheckboxOption
                  label="PDF (.pdf)"
                  count={fileTypeCounts.pdf}
                  checked={fileTypes.includes('pdf')}
                  onClick={() => toggleValue(fileTypes, setFileTypes, 'pdf')}
                />
              </FilterSection>

              <FilterSection title="Price">
                <RadioOption label="All Prices" checked={priceRange === 'all'} onClick={() => setPriceRange('all')} />
                <RadioOption
                  label="Under $25"
                  checked={priceRange === 'under25'}
                  onClick={() => setPriceRange('under25')}
                />
                <RadioOption
                  label="$25 - $50"
                  checked={priceRange === '25-50'}
                  onClick={() => setPriceRange('25-50')}
                />
                <RadioOption
                  label="$50 - $100"
                  checked={priceRange === '50-100'}
                  onClick={() => setPriceRange('50-100')}
                />
                <RadioOption
                  label="Over $100"
                  checked={priceRange === 'over100'}
                  onClick={() => setPriceRange('over100')}
                />

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="number"
                    placeholder="Min"
                    value={customMin}
                    onChange={(e) => setCustomMin(e.target.value)}
                    className="w-16 rounded-md border border-slate-200 px-2 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                  />
                  <span className="text-slate-400">–</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={customMax}
                    onChange={(e) => setCustomMax(e.target.value)}
                    className="w-16 rounded-md border border-slate-200 px-2 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    onClick={() => setPriceRange('custom')}
                    className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                  >
                    Apply
                  </button>
                </div>
              </FilterSection>

              <FilterSection title="Software">
                <CheckboxOption
                  label="Excel"
                  checked={software.includes('Excel')}
                  onClick={() => toggleValue(software, setSoftware, 'Excel')}
                />
                <CheckboxOption
                  label="AutoCAD"
                  checked={software.includes('AutoCAD')}
                  onClick={() => toggleValue(software, setSoftware, 'AutoCAD')}
                />
                <CheckboxOption
                  label="SketchUp"
                  checked={software.includes('SketchUp')}
                  onClick={() => toggleValue(software, setSoftware, 'SketchUp')}
                />
                <CheckboxOption
                  label="Microsoft Word"
                  checked={software.includes('Microsoft Word')}
                  onClick={() => toggleValue(software, setSoftware, 'Microsoft Word')}
                />
              </FilterSection>

              <FilterSection title="Standards">
                <div className="grid grid-cols-2 gap-x-3 gap-y-3">
                  {['ACI', 'SNI', 'AISC', 'BS', 'ASCE', 'Eurocode'].map((std) => (
                    <CheckboxOption
                      key={std}
                      label={std}
                      checked={standards.includes(std)}
                      onClick={() => toggleValue(standards, setStandards, std)}
                    />
                  ))}
                </div>
              </FilterSection>

              <FilterSection title="Rating">
                <RadioOption label="All Ratings" checked={minRating === 0} onClick={() => setMinRating(0)} />
                <RadioOption label="4.5 & above" checked={minRating === 4.5} onClick={() => setMinRating(4.5)} />
                <RadioOption label="4.0 & above" checked={minRating === 4.0} onClick={() => setMinRating(4.0)} />
                <RadioOption label="3.5 & above" checked={minRating === 3.5} onClick={() => setMinRating(3.5)} />
              </FilterSection>
            </aside>
          </div>

          {/* Main content */}
          <div className="min-w-0 flex-1">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, templates, calculators..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="appearance-none rounded-xl border border-slate-200 py-2.5 pl-4 pr-9 text-sm font-medium text-[#04152F] focus:border-blue-500 focus:outline-none"
                  >
                    <option value="popular">Sort by: Popular</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>

                <div className="flex items-center gap-1 rounded-xl border border-slate-200 p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`rounded-lg p-1.5 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
                  >
                    <LayoutGrid size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`rounded-lg p-1.5 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
            </div>

            <p className="mb-4 text-sm text-slate-500">
              Showing {paginatedProducts.length} of {filteredProducts.length} products
            </p>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 py-16 text-center text-slate-400">
                No products match your filters. Try adjusting your search.
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4'
                    : 'flex flex-col gap-4'
                }
              >
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} viewMode={viewMode} />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-1">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronsLeft size={16} />
                </button>
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                </button>

                {getPageNumbers(currentPage, totalPages).map((page, idx) =>
                  page === '...' ? (
                    <span key={`dots-${idx}`} className="px-2 text-slate-400">
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page as number)}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold transition ${
                        currentPage === page ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {page}
                    </button>
                  ),
                )}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronsRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}