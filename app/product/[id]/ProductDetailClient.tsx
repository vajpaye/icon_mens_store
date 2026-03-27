"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Heart, Share2, Truck, RotateCcw } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, discountPercent, cn } from "@/lib/utils";
import { buildWhatsAppUrl, getCategoryLabel } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";
import { ProductCard } from "@/components/product/ProductCard";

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
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function ProductDetailClient({ product, related }: { product: Product; related: Product[] }) {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [activeImg, setActiveImg] = useState(0);
  const [wishlist, setWishlist] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const discount = product.originalPrice ? discountPercent(product.originalPrice, product.price) : null;
  const waUrl = buildWhatsAppUrl(product, selectedSize || undefined, selectedColor || undefined);

  function handleOrder() {
    if (product.sizes.length > 1 && !selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    window.open(waUrl, "_blank");
  }

  const images = product.images.length > 0 ? product.images : [""];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[#7a6e60] mb-6 flex-wrap">
        <Link href="/" className="hover:text-[#b5451b]">Home</Link>
        <span>/</span>
        <Link href="/catalogue" className="hover:text-[#b5451b]">Catalogue</Link>
        <span>/</span>
        <Link href={`/catalogue?category=${product.category}`} className="hover:text-[#b5451b] capitalize">{getCategoryLabel(product.category)}</Link>
        <span>/</span>
        <span className="text-[#1a1208] font-medium truncate max-w-[200px]">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

        {/* ── Image Gallery ── */}
        <div className="flex flex-row-reverse gap-3">
          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex flex-col gap-2 w-16 shrink-0">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={cn("w-16 h-20 rounded-lg overflow-hidden border-2 transition-all",
                    activeImg === i ? "border-[#1a1208]" : "border-[#e2d9c8] hover:border-[#c8a96e]")}>
                  {img ? (
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${categoryGradient[product.category]} flex items-center justify-center text-xl`}>
                      {categoryEmoji[product.category]}
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Main image */}
          <div className={`relative flex-1 rounded-2xl overflow-hidden bg-gradient-to-br ${categoryGradient[product.category]}`}
            style={{ aspectRatio: "3/4" }}>
            {images[activeImg] ? (
              <img src={images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center" style={{ fontSize: "120px" }}>
                {categoryEmoji[product.category]}
              </div>
            )}
            {product.badge && <div className="absolute top-4 left-4"><Badge variant={product.badge}>{product.badge}</Badge></div>}
            {discount && (
              <div className="absolute top-4 right-4 bg-[#ff905a] text-white text-xs font-bold px-2.5 py-1 rounded-sm">
                -{discount}%
              </div>
            )}
            <button onClick={() => setWishlist(!wishlist)}
              className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
              <Heart size={16} className={wishlist ? "fill-red-500 text-red-500" : "text-[#7a6e60]"} />
            </button>
          </div>
        </div>

        {/* ── Product Info ── */}
        <div className="flex flex-col">
          <Link href="/catalogue" className="inline-flex items-center gap-1.5 text-xs text-[#7a6e60] hover:text-[#b5451b] mb-3 transition-colors w-fit">
            <ArrowLeft size={12} /> Back
          </Link>

          <p className="text-[10px] font-semibold tracking-[3px] uppercase text-[#b5451b] mb-1">
            {getCategoryLabel(product.category)}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-black text-[#1a1208] mb-1 leading-snug">{product.name}</h1>

          {/* Rating placeholder */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-0.5">
              {[1,2,3,4,5].map(i => (
                <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i <= 4 ? "#f59e0b" : "#e2d9c8"}>
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <span className="text-xs text-[#7a6e60]">4.2 (128 reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-5 p-4 bg-[#fdfaf4] rounded-xl border border-[#e2d9c8]">
            <span className="font-display text-3xl font-black text-[#1a1208]">{formatPrice(product.price)}</span>
            {product.originalPrice && <span className="text-base text-[#7a6e60] line-through">{formatPrice(product.originalPrice)}</span>}
            {discount && <span className="text-base font-bold text-[#ff905a]">{discount}% OFF</span>}
          </div>

          {/* Description */}
          <p className="text-sm text-[#7a6e60] leading-relaxed mb-6">{product.description}</p>

          {/* Size */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2.5">
              <p className={cn("text-sm font-bold tracking-wide", sizeError ? "text-[#b5451b]" : "text-[#1a1208]")}>
                {sizeError ? "⚠ Please select a size" : `Size${selectedSize ? ` — ${selectedSize}` : ""}`}
              </p>
              <button className="text-xs text-[#7a6e60] underline">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => { setSelectedSize(s === selectedSize ? "" : s); setSizeError(false); }}
                  className={cn("w-12 h-12 rounded-lg text-sm font-semibold border-2 transition-all",
                    selectedSize === s
                      ? "bg-[#1a1208] text-white border-[#1a1208]"
                      : "bg-white text-[#1a1208] border-[#e2d9c8] hover:border-[#1a1208]")}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Colour */}
          {product.colors.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-bold text-[#1a1208] mb-2.5">
                Colour{selectedColor ? ` — ${selectedColor}` : ""}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button key={c} onClick={() => setSelectedColor(c === selectedColor ? "" : c)}
                    className={cn("px-4 py-2 rounded-lg text-sm font-medium border-2 transition-all",
                      selectedColor === c
                        ? "bg-[#1a1208] text-white border-[#1a1208]"
                        : "bg-white text-[#1a1208] border-[#e2d9c8] hover:border-[#1a1208]")}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* CTA buttons */}
          <div className="flex gap-3 mb-6">
            <button onClick={handleOrder}
              className="flex-1 flex items-center justify-center gap-2.5 bg-[#25D366] text-white font-bold text-sm tracking-wide uppercase py-4 rounded-xl hover:bg-[#1ebe5b] transition-all hover:-translate-y-0.5 shadow-md">
              {WA_SVG} Order via WhatsApp
            </button>
            <button onClick={() => setWishlist(!wishlist)}
              className="w-14 h-14 border-2 border-[#e2d9c8] rounded-xl flex items-center justify-center hover:border-red-300 transition-colors">
              <Heart size={18} className={wishlist ? "fill-red-500 text-red-500" : "text-[#7a6e60]"} />
            </button>
            <button onClick={() => navigator.share?.({ title: product.name, url: window.location.href }).catch(() => {})}
              className="w-14 h-14 border-2 border-[#e2d9c8] rounded-xl flex items-center justify-center hover:border-[#c8a96e] transition-colors">
              <Share2 size={16} className="text-[#7a6e60]" />
            </button>
          </div>

          {/* Delivery info */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { icon: <Truck size={16} />, label: "Free Delivery", sub: "above ₹999" },
              { icon: <RotateCcw size={16} />, label: "7-Day Returns", sub: "easy returns" },
              { icon: <CheckCircle size={16} />, label: "Genuine", sub: "quality assured" },
            ].map((item) => (
              <div key={item.label} className="bg-[#fdfaf4] border border-[#e2d9c8] rounded-xl p-3 text-center">
                <div className="flex justify-center mb-1 text-[#c8a96e]">{item.icon}</div>
                <p className="text-[10px] font-bold text-[#1a1208]">{item.label}</p>
                <p className="text-[9px] text-[#7a6e60]">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-16">
          <div className="mb-8">
            <p className="text-[10px] font-semibold tracking-[3px] uppercase text-[#b5451b] mb-1">You may also like</p>
            <h2 className="font-display text-2xl font-black text-[#1a1208]">Similar Products</h2>
            <div className="w-10 h-0.5 mt-2" style={{ background: "#c8a96e" }} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
