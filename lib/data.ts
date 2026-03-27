import { Category, CategoryMeta, Product } from "@/types";

export const CATEGORIES: CategoryMeta[] = [
  { id: "formal-shirts", label: "Formal Shirts", icon: "👔" },
  { id: "casual-tshirts", label: "Casual T-Shirts", icon: "👕" },
  { id: "jackets", label: "Jackets & Blazers", icon: "🧥" },
  { id: "trousers", label: "Trousers", icon: "👖" },
  { id: "innerwear", label: "Innerwear", icon: "🩲" },
  { id: "accessories", label: "Accessories", icon: "🧣" },
];

export const WHATSAPP_NUMBER = "919999999999";

export const CATEGORY_EMOJI: Record<string, string> = {
  "formal-shirts": "👔",
  "casual-tshirts": "👕",
  jackets: "🧥",
  trousers: "👖",
  innerwear: "🩲",
  accessories: "🧣",
};

export const CATEGORY_GRADIENT: Record<string, string> = {
  "formal-shirts": "from-[#e8dfd0] to-[#d4c5b0]",
  "casual-tshirts": "from-[#dce8e0] to-[#c2d8cc]",
  jackets: "from-[#e4e0d8] to-[#ccc8c0]",
  trousers: "from-[#d8e0e8] to-[#c0ccd8]",
  innerwear: "from-[#ede8e0] to-[#ddd4c4]",
  accessories: "from-[#e0dce8] to-[#ccc8d8]",
};

export function getCategoryLabel(id: Category): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function buildWhatsAppUrl(product: Product, size?: string, color?: string): string {
  const msg = `Hi, I'm interested in *${product.name}* (₹${product.price.toLocaleString("en-IN")})${size ? ` — Size: ${size}` : ""}${color ? `, Colour: ${color}` : ""}. Is it available?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
