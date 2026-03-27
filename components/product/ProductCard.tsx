import Link from "next/link";
import { Product } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

const categoryEmoji: Record<string, string> = {
  "formal-shirts": "👔",
  "casual-tshirts": "👕",
  jackets: "🧥",
  trousers: "👖",
  innerwear: "🩲",
  accessories: "🧣",
};

const categoryGradient: Record<string, string> = {
  "formal-shirts": "from-[#e8dfd0] to-[#d4c5b0]",
  "casual-tshirts": "from-[#dce8e0] to-[#c2d8cc]",
  jackets: "from-[#e4e0d8] to-[#ccc8c0]",
  trousers: "from-[#d8e0e8] to-[#c0ccd8]",
  innerwear: "from-[#ede8e0] to-[#ddd4c4]",
  accessories: "from-[#e0dce8] to-[#ccc8d8]",
};

const WA_ICON = (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export function ProductCard({ product }: ProductCardProps) {
  const waUrl = buildWhatsAppUrl(product);

  return (
    <div className="group bg-[#fdfaf4] rounded-xl overflow-hidden border border-[#e2d9c8] hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300">
      {/* Image */}
      <Link href={`/product/${product.id}`}>
        <div
          className={`relative w-full aspect-[4/5] bg-gradient-to-br ${categoryGradient[product.category] ?? "from-[#e8dfd0] to-[#d4c5b0]"} flex items-center justify-center text-6xl cursor-pointer overflow-hidden`}
        >
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <span>{categoryEmoji[product.category] ?? "👕"}</span>
          )}
          {product.badge && (
            <div className="absolute top-3 left-3 z-10">
              <Badge variant={product.badge}>{product.badge}</Badge>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10" />
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <p className="text-[10px] font-semibold tracking-[2px] uppercase text-muted mb-1">
          {product.category.replace(/-/g, " ")}
        </p>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-display text-base font-bold text-ink leading-snug mb-2 hover:text-rust transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Sizes */}
        <div className="flex flex-wrap gap-1 mb-4">
          {product.sizes.slice(0, 5).map((s) => (
            <span
              key={s}
              className="text-[10px] font-semibold text-muted border border-[#e2d9c8] px-2 py-0.5 rounded-sm bg-white"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-[#e2d9c8]">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-black text-ink">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#25D366] text-white text-xs font-semibold px-3 py-2 rounded-md hover:bg-[#1ebe5b] transition-colors"
          >
            {WA_ICON}
            Order
          </a>
        </div>
      </div>
    </div>
  );
}
