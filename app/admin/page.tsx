import { getAllProducts } from "@/lib/supabase/products";
import { Product } from "@/types";
import AdminClient from "./AdminClient";

export const metadata = { title: "Admin — Threads & Co." };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  let products: Product[] = [];
  try {
    products = await getAllProducts();
  } catch {
    // DB not yet set up
  }
  return <AdminClient initialProducts={products} />;
}
