import { Product } from "@/types";
import Link from "next/link";
import { ArrowRight, Truck, MessageCircle, Shield } from "lucide-react";
import { getFeaturedProducts } from "@/lib/supabase/products";
import { CATEGORIES, WHATSAPP_NUMBER } from "@/lib/data";
import { ProductCard } from "@/components/product/ProductCard";

export const revalidate = 60; // ISR — revalidate every 60s

export default async function HomePage() {
  let featured: Product[] = [];
  try {
    featured = await getFeaturedProducts();
  } catch {
    // DB not yet set up — show empty state gracefully
  }

  return (
    <>
      {/* HERO */}
      <section className="relative bg-[#1a1208] overflow-hidden min-h-[560px] flex items-center">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden" aria-hidden>
          <span className="font-display font-black text-white leading-none opacity-[0.03]"
            style={{ fontSize: "clamp(120px,22vw,320px)" }}>MEN</span>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
          <span className="inline-block bg-[#b5451b] text-white text-[10px] font-semibold tracking-[3px] uppercase px-3 py-1.5 rounded-sm mb-6">
            New Collection 2025
          </span>
          <h1 className="font-display text-white font-black leading-[1.05] mb-5"
            style={{ fontSize: "clamp(2.4rem,5.5vw,4.2rem)" }}>
            Dressed for the<br />
            <span style={{ color: "#c8a96e" }}>Modern Man.</span>
          </h1>
          <p className="text-lg font-light max-w-xl leading-relaxed mb-8" style={{ color: "#a09890" }}>
            Premium men&apos;s clothing crafted for everyday confidence — formal, casual, and everything in between.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/catalogue"
              className="inline-flex items-center gap-2 font-bold text-sm tracking-wider uppercase px-7 py-3.5 rounded hover:-translate-y-0.5 transition-all"
              style={{ background: "#c8a96e", color: "#1a1208" }}>
              Shop the Collection <ArrowRight size={16} />
            </Link>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 text-white font-semibold text-sm tracking-wider uppercase px-7 py-3.5 rounded hover:bg-white/5 transition-all">
              <MessageCircle size={15} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section style={{ background: "rgba(200,169,110,0.1)", borderTop: "1px solid rgba(200,169,110,0.2)", borderBottom: "1px solid rgba(200,169,110,0.2)" }}>
        <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x" style={{ borderColor: "rgba(200,169,110,0.2)" }}>
          {[
            { icon: <Truck size={16} />, text: "Free delivery above ₹999" },
            { icon: <MessageCircle size={16} />, text: "Order via WhatsApp in minutes" },
            { icon: <Shield size={16} />, text: "Genuine quality, honest prices" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-center gap-2.5 py-3 text-sm font-medium" style={{ color: "#b5451b" }}>
              {item.icon}{item.text}
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-10">
          <p className="text-[10px] font-semibold tracking-[3px] uppercase mb-2" style={{ color: "#b5451b" }}>Browse by</p>
          <h2 className="font-display text-3xl font-black" style={{ color: "#1a1208" }}>Shop by Category</h2>
          <div className="w-12 h-0.5 mt-3" style={{ background: "#c8a96e" }} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} href={`/catalogue?category=${cat.id}`}
              className="rounded-xl p-5 text-center hover:-translate-y-1 transition-all border"
              style={{ background: "#1a1208", borderColor: "rgba(200,169,110,0.15)" }}>
              <div className="text-3xl mb-2">{cat.icon}</div>
              <div className="font-display text-sm font-bold leading-tight" style={{ color: "#c8a96e" }}>{cat.label}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[10px] font-semibold tracking-[3px] uppercase mb-2" style={{ color: "#b5451b" }}>Handpicked</p>
            <h2 className="font-display text-3xl font-black" style={{ color: "#1a1208" }}>Featured Products</h2>
            <div className="w-12 h-0.5 mt-3" style={{ background: "#c8a96e" }} />
          </div>
          <Link href="/catalogue" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold hover:underline" style={{ color: "#b5451b" }}>
            View all <ArrowRight size={14} />
          </Link>
        </div>
        {featured.length === 0 ? (
          <div className="py-16 text-center" style={{ color: "#7a6e60" }}>
            <p className="text-4xl mb-3">👔</p>
            <p className="font-display text-lg">Products coming soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* PROMO */}
      <section style={{ background: "#b5451b" }}>
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white leading-snug">
              Free Delivery on Orders Above ₹999
            </h2>
            <p className="text-white/70 mt-1 text-sm">Message us on WhatsApp — confirmed in minutes.</p>
          </div>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'd like to place an order.")}`}
            target="_blank" rel="noopener noreferrer"
            className="shrink-0 bg-white font-bold text-sm tracking-wider uppercase px-8 py-3.5 rounded hover:bg-white/90 transition-all"
            style={{ color: "#b5451b" }}>
            Order on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
