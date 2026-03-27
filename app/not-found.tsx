import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <div className="text-6xl mb-4">🕵️</div>
      <h1 className="font-display text-4xl font-black text-ink mb-3">Page Not Found</h1>
      <p className="text-muted text-base mb-8 max-w-sm">
        We couldn&apos;t find what you were looking for. Maybe browse the catalogue instead?
      </p>
      <Link
        href="/catalogue"
        className="inline-flex items-center gap-2 bg-ink text-warm font-bold text-sm tracking-wider uppercase px-7 py-3.5 rounded hover:bg-ink/90 transition-all"
      >
        Browse Catalogue
      </Link>
    </div>
  );
}
