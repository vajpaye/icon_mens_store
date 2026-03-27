"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient, createServerClient } from "@/lib/supabase/server";
import { Product, Category } from "@/types";

// ── helpers ────────────────────────────────────────────────────────────────

// DB row → Product type
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rowToProduct(row: any): Product {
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

// ── READ ───────────────────────────────────────────────────────────────────

export async function getAllProducts(): Promise<Product[]> {
  const sb = createServerClient();
  const { data, error } = await sb
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map(rowToProduct);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const sb = createServerClient();
  const { data, error } = await sb
    .from("products")
    .select("*")
    .eq("featured", true)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map(rowToProduct);
}

export async function getProductById(id: string): Promise<Product | null> {
  const sb = createServerClient();
  const { data, error } = await sb
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return rowToProduct(data);
}

export async function getProductsByCategory(category: Category): Promise<Product[]> {
  const sb = createServerClient();
  const { data, error } = await sb
    .from("products")
    .select("*")
    .eq("category", category)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map(rowToProduct);
}

// ── WRITE (admin only — uses service role) ─────────────────────────────────

export async function createProduct(
  input: Omit<Product, "id" | "createdAt">
): Promise<Product> {
  const sb = createAdminClient();
  const { data, error } = await sb
    .from("products")
    .insert({
      name: input.name,
      category: input.category,
      price: input.price,
      original_price: input.originalPrice ?? null,
      description: input.description,
      sizes: input.sizes,
      colors: input.colors,
      images: input.images,
      badge: input.badge ?? null,
      in_stock: input.inStock,
      featured: input.featured,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/catalogue");
  revalidatePath("/admin");
  return rowToProduct(data);
}

export async function updateProduct(
  id: string,
  input: Omit<Product, "id" | "createdAt">
): Promise<Product> {
  const sb = createAdminClient();
  const { data, error } = await sb
    .from("products")
    .update({
      name: input.name,
      category: input.category,
      price: input.price,
      original_price: input.originalPrice ?? null,
      description: input.description,
      sizes: input.sizes,
      colors: input.colors,
      images: input.images,
      badge: input.badge ?? null,
      in_stock: input.inStock,
      featured: input.featured,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/catalogue");
  revalidatePath("/admin");
  revalidatePath(`/product/${id}`);
  return rowToProduct(data);
}

export async function deleteProduct(id: string): Promise<void> {
  const sb = createAdminClient();
  const { error } = await sb.from("products").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/catalogue");
  revalidatePath("/admin");
}

// ── IMAGE UPLOAD via Supabase Storage ─────────────────────────────────────

export async function uploadProductImage(formData: FormData): Promise<string> {
  const file = formData.get("image") as File;
  if (!file) throw new Error("No file");

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const filename = `product-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;

  const sb = createAdminClient();
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error } = await sb.storage
    .from("products")
    .upload(filename, buffer, { contentType: file.type, upsert: false });

  if (error) throw new Error(error.message);

  const { data } = sb.storage.from("products").getPublicUrl(filename);
  return data.publicUrl;
}

export async function deleteProductImage(url: string): Promise<void> {
  const filename = url.split("/products/").pop();
  if (!filename) return;
  const sb = createAdminClient();
  await sb.storage.from("products").remove([filename]);
}
