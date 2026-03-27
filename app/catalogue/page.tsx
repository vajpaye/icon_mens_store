import { Product } from "@/types";
import { Suspense } from "react";
import { getAllProducts } from "@/lib/supabase/products";
import CatalogueClient from "./CatalogueClient";

export const revalidate = 60;

export const metadata = {
  title: "Catalogue — Threads & Co.",
  description: "Browse our full collection of men's clothing.",
};

export default async function CataloguePage() {
  let products: Product[] = [];
  try {
    products = await getAllProducts();
  } catch {
    // DB not yet set up
  }

  return (
    <Suspense fallback={<div className="p-10 text-center text-[#7a6e60]">Loading…</div>}>
      <CatalogueClient initialProducts={products} />
    </Suspense>
  );
}
