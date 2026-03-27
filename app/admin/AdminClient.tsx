"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, X, Save, Package, LayoutGrid, Eye, LogOut, Upload, ImageIcon, AlertCircle, RefreshCw } from "lucide-react";
import { CATEGORIES } from "@/lib/data";
import { Product, Category } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

const EMPTY: Omit<Product, "id" | "createdAt"> = {
  name: "", category: "formal-shirts", price: 0, originalPrice: undefined,
  description: "", sizes: [], colors: [], images: [], badge: undefined, inStock: true, featured: false,
};

// ── Image Uploader ─────────────────────────────────────────────────────────
function ImageUploader({ current, onChange }: { current: string; onChange: (p: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);

  async function handleFile(file: File) {
    setError("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) { setError("JPG, PNG, WEBP only."); return; }
    if (file.size > 5 * 1024 * 1024) { setError("Max 5MB."); return; }
    setUploading(true);
    try {
      const fd = new FormData(); fd.append("image", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.ok) onChange(data.path); else setError(data.error ?? "Upload failed.");
    } catch { setError("Upload failed."); }
    finally { setUploading(false); }
  }

  return (
    <div className="flex flex-col gap-2">
      {current ? (
        <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-[#e2d9c8]">
          <img src={current} alt="Product" className="w-full h-full object-cover" />
          <button onClick={() => onChange("")} className="absolute top-2 right-2 bg-[#b5451b] text-white rounded-full w-6 h-6 flex items-center justify-center">
            <X size={12} />
          </button>
        </div>
      ) : (
        <div onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
          onClick={() => inputRef.current?.click()}
          className={cn("w-full aspect-[4/3] rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-3 cursor-pointer transition-all",
            dragOver ? "border-[#c8a96e] bg-[#c8a96e]/10" : "border-[#e2d9c8] bg-[#fdfaf4] hover:border-[#c8a96e] hover:bg-[#c8a96e]/5")}>
          {uploading ? (
            <><svg className="animate-spin w-6 h-6 text-[#c8a96e]" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg><span className="text-xs text-[#7a6e60]">Uploading…</span></>
          ) : (
            <><div className="w-10 h-10 rounded-full bg-[#e2d9c8] flex items-center justify-center"><Upload size={18} className="text-[#7a6e60]" /></div>
            <div className="text-center"><p className="text-sm font-semibold text-[#1a1208]">{dragOver ? "Drop to upload" : "Click or drag & drop"}</p><p className="text-xs text-[#7a6e60] mt-0.5">JPG, PNG, WEBP · max 5MB</p></div></>
          )}
        </div>
      )}
      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ""; }} />
      {error && <div className="flex items-center gap-1.5 text-xs text-[#b5451b]"><AlertCircle size={12}/>{error}</div>}
    </div>
  );
}

function Toggle({ label, value, onChange, color }: { label: string; value: boolean; onChange: (v: boolean) => void; color: "green" | "warm" }) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <span className="text-sm font-medium text-[#1a1208]">{label}</span>
      <div onClick={() => onChange(!value)} className={cn("w-10 h-5 rounded-full transition-colors relative cursor-pointer", value ? (color === "green" ? "bg-[#25D366]" : "bg-[#c8a96e]") : "bg-[#e2d9c8]")}>
        <div className={cn("absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform", value ? "translate-x-5" : "translate-x-0.5")} />
      </div>
    </label>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold tracking-widest uppercase text-[#7a6e60]">{label}</label>
      {children}
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────
export default function AdminClient({ initialProducts }: { initialProducts: Product[] }) {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [view, setView] = useState<"list" | "form">("list");
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<Omit<Product, "id" | "createdAt">>(EMPTY);
  const [sizesRaw, setSizesRaw] = useState("");
  const [colorsRaw, setColorsRaw] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  function showToast(msg: string, type: "success" | "error" = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }

  function openNew() {
    setEditing(null); setForm(EMPTY); setSizesRaw(""); setColorsRaw(""); setImageUrl(""); setView("form");
  }

  function openEdit(p: Product) {
    setEditing(p);
    setForm({ name: p.name, category: p.category, price: p.price, originalPrice: p.originalPrice,
      description: p.description, sizes: p.sizes, colors: p.colors, images: p.images,
      badge: p.badge, inStock: p.inStock, featured: p.featured });
    setSizesRaw(p.sizes.join(", ")); setColorsRaw(p.colors.join(", "));
    setImageUrl(p.images[0] ?? ""); setView("form");
  }

  async function handleSave() {
    setSaving(true);
    const payload = {
      ...form,
      sizes: sizesRaw.split(",").map(s => s.trim()).filter(Boolean),
      colors: colorsRaw.split(",").map(s => s.trim()).filter(Boolean),
      images: imageUrl ? [imageUrl] : [],
    };
    try {
      if (editing) {
        const res = await fetch(`/api/products/${editing.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error(await res.text());
        const updated = await res.json();
        setProducts(prev => prev.map(p => p.id === editing.id ? updated : p));
        showToast("Product updated.");
      } else {
        const res = await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error(await res.text());
        const created = await res.json();
        setProducts(prev => [created, ...prev]);
        showToast("Product added.");
      }
      setView("list");
    } catch (e) {
      showToast("Save failed: " + (e instanceof Error ? e.message : "Unknown error"), "error");
    } finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    setDeleting(true);
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setProducts(prev => prev.filter(p => p.id !== id));
      showToast("Product deleted.");
    } catch {
      showToast("Delete failed.", "error");
    } finally { setDeleting(false); setDeleteId(null); }
  }

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/admin/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "logout" }) });
    router.push("/admin/login"); router.refresh();
  }

  const isValid = form.name.trim() && form.price > 0 && form.description.trim();

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Toast */}
      {toast && (
        <div className={cn("fixed bottom-24 right-6 z-50 text-sm font-medium px-5 py-3 rounded-lg shadow-xl flex items-center gap-3 animate-in slide-in-from-bottom-2",
          toast.type === "success" ? "bg-[#1a1208] text-[#f5f0e8]" : "bg-[#b5451b] text-white")}>
          <span>{toast.type === "success" ? "✓" : "✗"}</span>{toast.msg}
        </div>
      )}

      {/* Delete modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="font-display text-lg font-black text-[#1a1208] mb-2">Delete Product?</h3>
            <p className="text-sm text-[#7a6e60] mb-6">This will permanently remove it from the database.</p>
            <div className="flex gap-3">
              <button onClick={() => handleDelete(deleteId)} disabled={deleting}
                className="flex-1 bg-[#b5451b] text-white text-sm font-semibold py-2.5 rounded hover:bg-[#b5451b]/90 disabled:opacity-50 flex items-center justify-center gap-2">
                {deleting && <svg className="animate-spin w-3 h-3" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>}
                Delete
              </button>
              <button onClick={() => setDeleteId(null)} className="flex-1 bg-[#f5f0e8] text-[#1a1208] text-sm font-semibold py-2.5 rounded">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[10px] font-semibold tracking-[3px] uppercase text-[#b5451b] mb-1">
            {view === "list" ? "Admin Panel" : editing ? "Edit Product" : "New Product"}
          </p>
          <h1 className="font-display text-3xl font-black text-[#1a1208]">
            {view === "list" ? "Product Manager" : editing ? editing.name : "Add Product"}
          </h1>
          <div className="w-10 h-0.5 bg-[#c8a96e] mt-2" />
        </div>
        <div className="flex items-center gap-3">
          {view === "list" ? (
            <button onClick={openNew} className="inline-flex items-center gap-2 bg-[#1a1208] text-[#c8a96e] text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#1a1208]/90 transition-colors">
              <Plus size={16} /> Add Product
            </button>
          ) : (
            <button onClick={() => setView("list")} className="inline-flex items-center gap-2 border border-[#e2d9c8] text-[#1a1208] text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#1a1208]/5">
              <X size={14} /> Cancel
            </button>
          )}
          <button onClick={handleLogout} disabled={loggingOut}
            className="inline-flex items-center gap-2 border border-[#e2d9c8] text-[#7a6e60] text-sm font-medium px-4 py-2 rounded-lg hover:text-[#b5451b] hover:border-[#b5451b]/30 transition-colors disabled:opacity-50">
            <LogOut size={14} /> {loggingOut ? "…" : "Logout"}
          </button>
        </div>
      </div>

      {/* Stats */}
      {view === "list" && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total", value: products.length, icon: <Package size={16} /> },
            { label: "In Stock", value: products.filter(p => p.inStock).length, icon: <LayoutGrid size={16} /> },
            { label: "Featured", value: products.filter(p => p.featured).length, icon: <Eye size={16} /> },
            { label: "On Sale", value: products.filter(p => p.badge === "sale").length, icon: <span className="text-xs font-bold">%</span> },
          ].map((s) => (
            <div key={s.label} className="bg-[#fdfaf4] border border-[#e2d9c8] rounded-xl p-4">
              <div className="flex items-center gap-2 text-[#7a6e60] mb-1">{s.icon}<span className="text-xs uppercase tracking-wider font-semibold">{s.label}</span></div>
              <div className="font-display text-2xl font-black text-[#1a1208]">{s.value}</div>
            </div>
          ))}
        </div>
      )}

      {/* LIST */}
      {view === "list" && (
        <div className="bg-[#fdfaf4] rounded-xl border border-[#e2d9c8] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#e2d9c8] bg-[#f5f0e8]">
                  {["Product","Category","Price","Image","Status","Badge",""].map((h, i) => (
                    <th key={i} className={cn("text-left text-xs font-semibold tracking-widest uppercase text-[#7a6e60] px-4 py-3", i > 1 && i < 5 && "hidden md:table-cell", i === 5 && "hidden lg:table-cell")}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr><td colSpan={7} className="text-center py-12 text-[#7a6e60] text-sm">No products yet. Add your first product.</td></tr>
                ) : products.map((p, i) => (
                  <tr key={p.id} className={cn("border-b border-[#e2d9c8] hover:bg-[#c8a96e]/5 transition-colors", i === products.length - 1 && "border-b-0")}>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-[#1a1208] text-sm">{p.name}</div>
                      <div className="text-xs text-[#7a6e60] mt-0.5 font-mono">{p.id}</div>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell"><span className="text-xs capitalize text-[#7a6e60]">{p.category.replace(/-/g, " ")}</span></td>
                    <td className="px-4 py-3.5">
                      <span className="font-display font-bold text-[#1a1208]">{formatPrice(p.price)}</span>
                      {p.originalPrice && <span className="text-xs text-[#7a6e60] line-through ml-1.5">{formatPrice(p.originalPrice)}</span>}
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      {p.images[0] ? <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover border border-[#e2d9c8]" /> : <div className="w-10 h-10 rounded-lg bg-[#e2d9c8] flex items-center justify-center"><ImageIcon size={14} className="text-[#7a6e60]" /></div>}
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <div className="flex flex-col gap-1">
                        <span className={cn("text-xs font-semibold", p.inStock ? "text-[#25D366]" : "text-[#b5451b]")}>{p.inStock ? "In Stock" : "Out of Stock"}</span>
                        {p.featured && <span className="text-xs text-[#c8a96e] font-medium">Featured</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      {p.badge ? <Badge variant={p.badge}>{p.badge}</Badge> : <span className="text-xs text-[#7a6e60]">—</span>}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2 justify-end">
                        <button onClick={() => openEdit(p)} className="p-1.5 rounded hover:bg-[#c8a96e]/20 text-[#7a6e60] hover:text-[#1a1208] transition-colors" title="Edit"><Pencil size={14} /></button>
                        <button onClick={() => setDeleteId(p.id)} className="p-1.5 rounded hover:bg-[#b5451b]/10 text-[#7a6e60] hover:text-[#b5451b] transition-colors" title="Delete"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* FORM */}
      {view === "form" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-[#fdfaf4] border border-[#e2d9c8] rounded-xl p-6">
              <h2 className="font-display text-base font-bold text-[#1a1208] mb-5 pb-3 border-b border-[#e2d9c8]">Basic Information</h2>
              <div className="flex flex-col gap-4">
                <Field label="Product Name *"><input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Classic Oxford Shirt" className="field-input"/></Field>
                <Field label="Category *">
                  <select value={form.category} onChange={e => setForm({...form, category: e.target.value as Category})} className="field-input">
                    {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                  </select>
                </Field>
                <Field label="Description *"><textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={4} placeholder="Describe the product…" className="field-input resize-none"/></Field>
              </div>
            </div>
            <div className="bg-[#fdfaf4] border border-[#e2d9c8] rounded-xl p-6">
              <h2 className="font-display text-base font-bold text-[#1a1208] mb-5 pb-3 border-b border-[#e2d9c8]">Pricing</h2>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Sale Price (₹) *"><input type="number" value={form.price || ""} onChange={e => setForm({...form, price: Number(e.target.value)})} placeholder="899" className="field-input"/></Field>
                <Field label="Original Price (₹)"><input type="number" value={form.originalPrice || ""} onChange={e => setForm({...form, originalPrice: e.target.value ? Number(e.target.value) : undefined})} placeholder="1299 (optional)" className="field-input"/></Field>
              </div>
            </div>
            <div className="bg-[#fdfaf4] border border-[#e2d9c8] rounded-xl p-6">
              <h2 className="font-display text-base font-bold text-[#1a1208] mb-5 pb-3 border-b border-[#e2d9c8]">Variants</h2>
              <div className="flex flex-col gap-4">
                <Field label="Sizes (comma-separated)"><input value={sizesRaw} onChange={e => setSizesRaw(e.target.value)} placeholder="S, M, L, XL, XXL" className="field-input"/></Field>
                <Field label="Colours (comma-separated)"><input value={colorsRaw} onChange={e => setColorsRaw(e.target.value)} placeholder="White, Black, Navy" className="field-input"/></Field>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-[#fdfaf4] border border-[#e2d9c8] rounded-xl p-6">
              <h2 className="font-display text-base font-bold text-[#1a1208] mb-5 pb-3 border-b border-[#e2d9c8]">Product Image</h2>
              <ImageUploader current={imageUrl} onChange={setImageUrl} />
            </div>
            <div className="bg-[#fdfaf4] border border-[#e2d9c8] rounded-xl p-6">
              <h2 className="font-display text-base font-bold text-[#1a1208] mb-5 pb-3 border-b border-[#e2d9c8]">Publish Settings</h2>
              <div className="flex flex-col gap-4">
                <Toggle label="In Stock" value={form.inStock} onChange={v => setForm({...form, inStock: v})} color="green" />
                <Toggle label="Featured on Home" value={form.featured} onChange={v => setForm({...form, featured: v})} color="warm" />
              </div>
            </div>
            <div className="bg-[#fdfaf4] border border-[#e2d9c8] rounded-xl p-6">
              <h2 className="font-display text-base font-bold text-[#1a1208] mb-4 pb-3 border-b border-[#e2d9c8]">Badge</h2>
              <div className="flex flex-wrap gap-2">
                {(["new","sale","bestseller","none"] as const).map(b => (
                  <button key={b} onClick={() => setForm({...form, badge: b === "none" ? undefined : b})}
                    className={cn("px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wide border transition-all",
                      (b === "none" ? !form.badge : form.badge === b) ? "bg-[#1a1208] text-[#c8a96e] border-[#1a1208]" : "bg-white text-[#1a1208] border-[#e2d9c8] hover:border-[#1a1208]")}>
                    {b === "none" ? "No Badge" : b}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={handleSave} disabled={!isValid || saving}
              className="flex items-center justify-center gap-2 bg-[#1a1208] text-[#c8a96e] font-bold text-sm tracking-wide uppercase py-3.5 rounded-lg hover:bg-[#1a1208]/90 transition-all hover:-translate-y-0.5 disabled:opacity-40 disabled:pointer-events-none">
              {saving ? <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>Saving…</> : <><Save size={16}/>{editing ? "Save Changes" : "Add Product"}</>}
            </button>
          </div>
        </div>
      )}

      <style>{`.field-input{width:100%;padding:10px 14px;border-radius:6px;border:1px solid #e2d9c8;background:white;color:#1a1208;font-size:14px;outline:none;transition:border-color 0.15s;font-family:inherit}.field-input:focus{border-color:#c8a96e}.field-input::placeholder{color:rgba(122,110,96,0.5)}`}</style>
    </div>
  );
}
