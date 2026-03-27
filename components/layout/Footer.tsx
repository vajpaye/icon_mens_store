import Link from "next/link";
import { MessageCircle, MapPin, Phone } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-ink text-[#7a6e60]">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="font-display text-2xl font-black text-warm mb-3">Threads &amp; Co.</div>
          <p className="text-sm leading-relaxed text-[#5a5248]">
            Premium men's clothing for the modern man. Visit our store or order directly on WhatsApp.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-semibold tracking-[3px] uppercase text-warm mb-4">Quick Links</h4>
          <div className="flex flex-col gap-3">
            {[
              { href: "/", label: "Home" },
              { href: "/catalogue", label: "Catalogue" },
              { href: "/about", label: "About & Contact" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="text-sm hover:text-cream transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs font-semibold tracking-[3px] uppercase text-warm mb-4">Contact</h4>
          <div className="flex flex-col gap-3 text-sm">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#25D366] transition-colors"
            >
              <MessageCircle size={14} />
              WhatsApp Us
            </a>
            <a href="tel:+919999999999" className="flex items-center gap-2 hover:text-cream transition-colors">
              <Phone size={14} />
              +91 99999 99999
            </a>
            <p className="flex items-start gap-2">
              <MapPin size={14} className="mt-0.5 shrink-0" />
              Your Store Address, Hyderabad
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 px-6 py-4 max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2 text-xs text-[#4a4035]">
        <span>© {new Date().getFullYear()} Threads &amp; Co. All rights reserved.</span>
        <span>Made for local business ♥</span>
      </div>
    </footer>
  );
}
