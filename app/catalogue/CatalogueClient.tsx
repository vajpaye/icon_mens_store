"use client";
import { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SlidersHorizontal, X, ChevronDown, ChevronUp, Search, Heart } from "lucide-react";
import { Product, Category } from "@/types";
import { CATEGORIES, buildWhatsAppUrl } from "@/lib/data";
import { formatPrice, discountPercent, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

type SortKey = "default" | "price-asc" | "price-desc" | "new";

const categoryEmoji: Record<string, string> = {
  "formal-shirts": "👔", "casual-tshirts": "👕", jackets: "🧥",
  trousers: "👖", innerwear: "🩲", accessories: "🧣",
};
const categoryGradient: Record<string, string> = {
  "formal-shirts": "from-[#e8dfd0] to-[#d4c5b0]",
  "casual-tshirts": "from-[#dce8e0] to-[#c2d8cc]",
  jackets: "from-[#e4e0d8] to-[#ccc8c0]",
  trousers: "from-[#d8e0e8] to-[#c0ccd8]",
  innerwear: "from-[#ede8e0] to-[#ddd4c4]",
  accessories: "from-[#e0dce8] to-[#ccc8d8]",
};

const WA_SVG = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// ── Myntra-style product card ───────────────────────────────────────────────
function MyntraCard({ product }: { product: Product }) {
  const [wishlist, setWishlist] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");
  const waUrl = buildWhatsAppUrl(product, selectedSize || undefined);
  const discount = product.originalPrice ? discountPercent(product.originalPrice, product.price) : null;

  return (
    <div className="group relative bg-white rounded-lg overflow-hidden border border-[#f0ebe3] hover:shadow-lg transition-all duration-300">
      {/* Image */}
      <div className={`relative aspect-[3/4] bg-gradient-to-br overflow-hidden ${categoryGradient[product.category] ?? "from-[#e8dfd0] to-[#d4c5b0]"}`}>
        {product.images[0] ? (
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-7xl">
            {categoryEmoji[product.category] ?? "👕"}
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badge && <Badge variant={product.badge}>{product.badge}</Badge>}
          {discount && (
            <span className="bg-[#ff905a] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => setWishlist(!wishlist)}
          className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart size={14} className={wishlist ? "fill-red-500 text-red-500" : "text-[#7a6e60]"} />
        </button>

        {/* Size quick-select overlay — slides up on hover */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm px-3 py-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-[9px] font-semibold tracking-[2px] uppercase text-[#7a6e60] mb-1.5">Select Size</p>
          <div className="flex flex-wrap gap-1">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={(e) => { e.preventDefault(); setSelectedSize(s === selectedSize ? "" : s); }}
                className={cn(
                  "text-[10px] font-semibold px-2 py-1 rounded border transition-all",
                  selectedSize === s
                    ? "bg-[#1a1208] text-white border-[#1a1208]"
                    : "bg-white text-[#1a1208] border-[#e2d9c8] hover:border-[#1a1208]"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-[10px] text-[#7a6e60] font-medium uppercase tracking-wider mb-0.5 truncate">
          {product.category.replace(/-/g, " ")}
        </p>
        <Link href={`/product/${product.id}`}>
          <h3 className="text-sm font-semibold text-[#1a1208] leading-snug mb-1.5 line-clamp-2 hover:text-[#b5451b] transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mb-2.5">
          <span className="font-bold text-[#1a1208] text-sm">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-[#7a6e60] line-through">{formatPrice(product.originalPrice)}</span>
          )}
          {discount && (
            <span className="text-xs font-semibold text-[#ff905a]">({discount}% off)</span>
          )}
        </div>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 w-full bg-[#25D366] text-white text-xs font-semibold py-2 rounded hover:bg-[#1ebe5b] transition-colors"
        >
          {WA_SVG} {selectedSize ? `Order (${selectedSize})` : "Order on WhatsApp"}
        </a>
      </div>
    </div>
  );
}

// ── Filter panel section ────────────────────────────────────────────────────
function FilterSection({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#f0ebe3] pb-4 mb-4">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-sm font-bold text-[#1a1208] uppercase tracking-wider mb-3">
        {title}
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && children}
    </div>
  );
}

// ── Main catalogue client ───────────────────────────────────────────────────
export default function CatalogueClient({ initialProducts }: { initialProducts: Product[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category") as Category | null;

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "all">(initialCategory ?? "all");
  const [sort, setSort] = useState<SortKey>("default");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [mobileFilters, setMobileFilters] = useState(false);

  const allSizes = useMemo(() => {
    const s = new Set(initialProducts.flatMap((p) => p.sizes));
    return Array.from(s).sort();
  }, [initialProducts]);

  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const filtered = useMemo(() => {
    let list = [...initialProducts];
    if (activeCategory !== "all") list = list.filter((p) => p.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (selectedSizes.length) list = list.filter((p) => selectedSizes.some((s) => p.sizes.includes(s)));
    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "new") list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return list;
  }, [initialProducts, activeCategory, search, selectedSizes, priceRange, sort]);

  function toggleSize(s: string) {
    setSelectedSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  }

  const activeFilterCount = (activeCategory !== "all" ? 1 : 0) + selectedSizes.length + (priceRange[1] < 5000 || priceRange[0] > 0 ? 1 : 0);

  const FilterPanel = () => (
    <div className="w-full">
      {/* Search */}
      <div className="relative mb-5">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a6e60]" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products…"
          className="w-full pl-9 pr-4 py-2 text-sm border border-[#e2d9c8] rounded-lg bg-white focus:outline-none focus:border-[#c8a96e] transition-colors" />
        {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a6e60]"><X size={13} /></button>}
      </div>

      {/* Categories */}
      <FilterSection title="Category">
        <div className="flex flex-col gap-1">
          {[{ id: "all", label: "All Products", icon: "🛍️" }, ...CATEGORIES.map(c => ({ id: c.id, label: c.label, icon: c.icon }))].map((cat) => (
            <button key={cat.id} onClick={() => { setActiveCategory(cat.id as Category | "all"); if (mobileFilters) setMobileFilters(false); }}
              className={cn("flex items-center gap-2.5 text-sm px-3 py-2 rounded-lg text-left transition-colors",
                activeCategory === cat.id ? "bg-[#1a1208] text-[#c8a96e] font-semibold" : "text-[#1a1208] hover:bg-[#f5f0e8]")}>
              <span>{cat.icon}</span><span className="flex-1">{cat.label}</span>
              <span className="text-xs text-[#7a6e60]">
                ({cat.id === "all" ? initialProducts.length : initialProducts.filter(p => p.category === cat.id).length})
              </span>
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Sizes */}
      <FilterSection title="Size">
        <div className="flex flex-wrap gap-1.5">
          {allSizes.map((s) => (
            <button key={s} onClick={() => toggleSize(s)}
              className={cn("px-3 py-1.5 text-xs font-semibold rounded border transition-all",
                selectedSizes.includes(s) ? "bg-[#1a1208] text-white border-[#1a1208]" : "bg-white text-[#1a1208] border-[#e2d9c8] hover:border-[#1a1208]")}>
              {s}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Price */}
      <FilterSection title="Price Range">
        <div className="px-1">
          <div className="flex justify-between text-xs text-[#7a6e60] mb-2">
            <span>₹{priceRange[0].toLocaleString("en-IN")}</span>
            <span>₹{priceRange[1].toLocaleString("en-IN")}</span>
          </div>
          <input type="range" min={0} max={5000} step={50} value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
            className="w-full accent-[#1a1208]" />
        </div>
      </FilterSection>

      {/* Clear */}
      {activeFilterCount > 0 && (
        <button onClick={() => { setActiveCategory("all"); setSelectedSizes([]); setPriceRange([0, 5000]); setSearch(""); }}
          className="w-full text-xs font-semibold text-[#b5451b] border border-[#b5451b]/30 py-2 rounded-lg hover:bg-[#b5451b]/5 transition-colors">
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="font-display text-2xl font-black text-[#1a1208]">
            {activeCategory === "all" ? "All Products" : CATEGORIES.find(c => c.id === activeCategory)?.label ?? activeCategory}
          </h1>
          <p className="text-xs text-[#7a6e60] mt-0.5">{filtered.length} items</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Mobile filter toggle */}
          <button onClick={() => setMobileFilters(true)}
            className="lg:hidden flex items-center gap-1.5 text-sm font-semibold border border-[#e2d9c8] px-3 py-2 rounded-lg">
            <SlidersHorizontal size={14} />
            Filter{activeFilterCount > 0 && <span className="bg-[#b5451b] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">{activeFilterCount}</span>}
          </button>
          {/* Sort */}
          <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}
            className="text-sm border border-[#e2d9c8] rounded-lg px-3 py-2 bg-white text-[#1a1208] focus:outline-none focus:border-[#c8a96e]">
            <option value="default">Recommended</option>
            <option value="new">What&apos;s New</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-56 shrink-0 sticky top-20 self-start max-h-[calc(100vh-6rem)] overflow-y-auto">
          <FilterPanel />
        </aside>

        {/* Mobile filter drawer */}
        {mobileFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilters(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-72 bg-white overflow-y-auto p-5 shadow-2xl">
              <div className="flex items-center justify-between mb-5">
                <span className="font-bold text-[#1a1208]">Filters</span>
                <button onClick={() => setMobileFilters(false)}><X size={18} /></button>
              </div>
              <FilterPanel />
            </div>
          </div>
        )}

        {/* Grid */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="py-20 text-center text-[#7a6e60]">
              <p className="text-5xl mb-4">🕵️</p>
              <p className="font-display text-xl font-bold text-[#1a1208] mb-2">No products found</p>
              <p className="text-sm">Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
              {filtered.map((p) => <MyntraCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
