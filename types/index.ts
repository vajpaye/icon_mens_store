export type Category =
  | "formal-shirts"
  | "casual-tshirts"
  | "jackets"
  | "trousers"
  | "innerwear"
  | "accessories";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  description: string;
  sizes: string[];
  colors: string[];
  images: string[];
  badge?: "new" | "sale" | "bestseller";
  inStock: boolean;
  featured: boolean;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface CategoryMeta {
  id: Category;
  label: string;
  icon: string;
  count?: number;
}
