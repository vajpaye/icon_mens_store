"use client";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";


export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      {/* Header */}
      <div className="mb-14 max-w-2xl">
        <p className="text-[10px] font-semibold tracking-[3px] uppercase text-rust mb-2">Our Story</p>
        <h1 className="font-display text-4xl font-black text-ink leading-snug mb-4">
          About Threads &amp; Co.
        </h1>
        <div className="w-12 h-0.5 bg-warm mb-6" />
        <p className="text-muted text-base leading-relaxed">
          Threads &amp; Co. is a local men&apos;s clothing store built on one simple belief — great style shouldn&apos;t cost a fortune. We started in 2018 with a small shop and a big idea: to bring premium-quality menswear to everyday working men at honest prices.
        </p>
        <p className="text-muted text-base leading-relaxed mt-4">
          Every piece in our catalogue is handpicked for quality, fit, and versatility. Whether you&apos;re dressing for the boardroom or the weekend, we&apos;ve got you covered.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Store Info */}
        <div>
          <h2 className="font-display text-2xl font-black text-ink mb-6">Find Us</h2>
          <div className="bg-[#fdfaf4] rounded-xl border border-[#e2d9c8] p-7 flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-rust/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <MapPin size={15} className="text-rust" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-muted mb-1">Store Address</p>
                <p className="text-sm text-ink font-medium leading-relaxed">
                  Shop No. 12, Main Bazaar Road<br />
                  Hyderabad, Telangana — 500001
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-rust/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <Phone size={15} className="text-rust" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-muted mb-1">Phone</p>
                <a href="tel:+919999999999" className="text-sm text-ink font-medium hover:text-rust transition-colors">
                  +91 99999 99999
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-rust/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <Clock size={15} className="text-rust" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-muted mb-1">Store Hours</p>
                <div className="text-sm text-ink font-medium leading-relaxed">
                  <p>Mon – Sat: 10:00 AM – 8:30 PM</p>
                  <p>Sunday: 11:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#25D366]/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <MessageCircle size={15} className="text-[#25D366]" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-muted mb-1">WhatsApp Orders</p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#25D366] font-semibold hover:underline"
                >
                  Chat on WhatsApp →
                </a>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="mt-4 rounded-xl bg-[#e2d9c8] h-48 flex items-center justify-center text-muted text-sm font-medium border border-[#d4cbb8]">
            📍 Embed Google Map here
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="font-display text-2xl font-black text-ink mb-6">Send a Message</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const name = data.get("name");
              const msg = data.get("message");
              window.open(
                `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I'm ${name}. ${msg}`)}`,
                "_blank"
              );
            }}
            className="bg-[#fdfaf4] rounded-xl border border-[#e2d9c8] p-7 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold tracking-widest uppercase text-muted">Your Name</label>
                <input
                  name="name"
                  required
                  placeholder="Rahul Sharma"
                  className="px-3.5 py-2.5 rounded border border-[#e2d9c8] bg-white text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:border-warm transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold tracking-widest uppercase text-muted">Phone Number</label>
                <input
                  name="phone"
                  placeholder="+91 98765 43210"
                  className="px-3.5 py-2.5 rounded border border-[#e2d9c8] bg-white text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:border-warm transition-colors"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold tracking-widest uppercase text-muted">Subject</label>
              <input
                name="subject"
                placeholder="Product enquiry, order, feedback..."
                className="px-3.5 py-2.5 rounded border border-[#e2d9c8] bg-white text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:border-warm transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold tracking-widest uppercase text-muted">Message</label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Hi, I'd like to know more about..."
                className="px-3.5 py-2.5 rounded border border-[#e2d9c8] bg-white text-ink text-sm placeholder:text-muted/50 focus:outline-none focus:border-warm transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold text-sm tracking-wide uppercase py-3.5 rounded-lg hover:bg-[#1ebe5b] transition-all hover:-translate-y-0.5"
            >
              <MessageCircle size={16} />
              Send via WhatsApp
            </button>
            <p className="text-xs text-center text-muted">
              Clicking &quot;Send&quot; will open WhatsApp with your message pre-filled.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
