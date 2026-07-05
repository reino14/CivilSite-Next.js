import { notFound } from 'next/navigation';
import ProductDetail from '@/components/products/product-detail';
import { getProductBySlug } from '@/data/product-detail';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}

// Catatan: kalau project kamu masih Next.js 14 ke bawah (params BUKAN Promise),
// ganti signature di atas jadi:
//
// export default function ProductPage({ params }: { params: { slug: string } }) {
//   const product = getProductBySlug(params.slug);
//   if (!product) notFound();
//   return <ProductDetail product={product} />;
// }