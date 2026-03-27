import { createServerClient, createAdminClient } from "./server";
import { Product, Category } from "@/types";

// ── Row shape from Supabase (snake_case) ────────────────────────────────────
export interface ProductRow {
  id: string;
  name: string;
  category: string;
  price: number;
  original_price: number | null;
  description: string;
  sizes: string[];
  colors: string[];
  images: string[];
  badge: "new" | "sale" | "bestseller" | null;
  in_stock: boolean;
  featured: boolean;
  created_at: string;
}

export function rowToProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    category: row.category as Category,
    price: row.price,
    originalPrice: row.original_price ?? undefined,
    description: row.description,
    sizes: row.sizes ?? [],
    colors: row.colors ?? [],
    images: row.images ?? [],
    badge: row.badge ?? undefined,
    inStock: row.in_stock,
    featured: row.featured,
    createdAt: row.created_at,
  };
}

export function productToRow(p: Omit<Product, "id" | "createdAt">): Omit<ProductRow, "id" | "created_at"> {
  return {
    name: p.name,
    category: p.category,
    price: p.price,
    original_price: p.originalPrice ?? null,
    description: p.description,
    sizes: p.sizes,
    colors: p.colors,
    images: p.images,
    badge: p.badge ?? null,
    in_stock: p.inStock,
    featured: p.featured,
  };
}

// ── Read queries (public client) ────────────────────────────────────────────

export async function getAllProducts(): Promise<Product[]> {
  const sb = createServerClient();
  const { data, error } = await sb
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data as ProductRow[]).map(rowToProduct);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const sb = createServerClient();
  const { data, error } = await sb
    .from("products")
    .select("*")
    .eq("featured", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data as ProductRow[]).map(rowToProduct);
}

export async function getProductById(id: string): Promise<Product | null> {
  const sb = createServerClient();
  const { data, error } = await sb
    .from("products")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return null;
  return rowToProduct(data as ProductRow);
}

export async function getProductsByCategory(category: Category): Promise<Product[]> {
  const sb = createServerClient();
  const { data, error } = await sb
    .from("products")
    .select("*")
    .eq("category", category)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data as ProductRow[]).map(rowToProduct);
}

// ── Write operations (admin client — service role) ──────────────────────────

export async function createProduct(p: Omit<Product, "id" | "createdAt">): Promise<Product> {
  const sb = createAdminClient();
  const { data, error } = await sb
    .from("products")
    .insert(productToRow(p))
    .select()
    .single();
  if (error) throw error;
  return rowToProduct(data as ProductRow);
}

export async function updateProduct(id: string, p: Omit<Product, "id" | "createdAt">): Promise<Product> {
  const sb = createAdminClient();
  const { data, error } = await sb
    .from("products")
    .update(productToRow(p))
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return rowToProduct(data as ProductRow);
}

export async function deleteProduct(id: string): Promise<void> {
  const sb = createAdminClient();
  const { error } = await sb.from("products").delete().eq("id", id);
  if (error) throw error;
}

// ── Image upload via Supabase Storage ──────────────────────────────────────

export async function uploadProductImage(file: File): Promise<string> {
  const sb = createAdminClient();
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const path = `product-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.${ext}`;

  const { error } = await sb.storage
    .from("products")
    .upload(path, file, { contentType: file.type, upsert: false });

  if (error) throw error;

  const { data } = sb.storage.from("products").getPublicUrl(path);
  return data.publicUrl;
}

export async function deleteProductImage(url: string): Promise<void> {
  const sb = createAdminClient();
  // Extract the path from the public URL
  const path = url.split("/storage/v1/object/public/products/")[1];
  if (!path) return;
  await sb.storage.from("products").remove([path]);
}
