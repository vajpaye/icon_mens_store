import { notFound } from "next/navigation";
import { getProductById, getAllProducts } from "@/lib/supabase/products";
import ProductDetailClient from "./ProductDetailClient";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const products = await getAllProducts();
    return products.map((p) => ({ id: p.id }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const product = await getProductById(id);
    if (!product) return { title: "Product Not Found" };
    return { title: `${product.name} — Threads & Co.` };
  } catch {
    return { title: "Threads & Co." };
  }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let product = null;
  let related = [];
  try {
    product = await getProductById(id);
    if (!product) return notFound();
    const all = await getAllProducts();
    related = all.filter((p) => p.category === product!.category && p.id !== id).slice(0, 4);
  } catch {
    return notFound();
  }

  return <ProductDetailClient product={product} related={related} />;
}
