import { SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProductGrid } from "./ProductCard";

export type ShopFilters = { q?: string | undefined; cat?: string | undefined; size?: string | undefined; min?: number | undefined; max?: number | undefined; avail?: string | undefined; sort?: string | undefined };

export function applyFilters(products: Product[], f: ShopFilters) {
  let list = products.filter((p) => {
    if (f.q && !(p.name + " " + p.description + " " + p.category).toLowerCase().includes(f.q.toLowerCase())) return false;
    if (f.cat && p.category !== f.cat) return false;
    if (f.size && !p.sizes.includes(f.size)) return false;
    if (f.min !== undefined && p.price < f.min) return false;
    if (f.max !== undefined && p.price > f.max) return false;
    if (f.avail === "in" && p.stock <= 0) return false;
    if (f.avail === "out" && p.stock > 0) return false;
    return true;
  });
  const s = f.sort ?? "newest";
  list = [...list].sort((a, b) =>
    s === "price-asc" ? a.price - b.price : s === "price-desc" ? b.price - a.price : s === "popular" ? b.popularity - a.popularity : b.createdAt.localeCompare(a.createdAt),
  );
  return list;
}

const SIZES = ["M", "L", "XL", "28", "30", "32", "34", "36"];
const PRICES: { label: string; min?: number; max?: number }[] = [
  { label: "Any price" },
  { label: "Under ₹1,000", max: 999 },
  { label: "₹1,000 – ₹2,000", min: 1000, max: 2000 },
  { label: "₹2,000 – ₹3,000", min: 2000, max: 3000 },
  { label: "Above ₹3,000", min: 3000 },
];

export function ShopView({ base, filters, onChange, showCategory = true }: { base: Product[]; filters: ShopFilters; onChange: (f: ShopFilters) => void; showCategory?: boolean }) {
  const { data } = useStore();
  const [open, setOpen] = useState(false);
  const list = applyFilters(base, filters);
  const set = (patch: Partial<ShopFilters>) => {
    const next: ShopFilters = { ...filters, ...patch };
    (Object.keys(next) as (keyof ShopFilters)[]).forEach((k) => (next[k] === undefined || next[k] === "") && delete next[k]);
    onChange(next);
  };
  const chip = (active: boolean) => cn("border px-3 py-1.5 text-xs font-semibold transition", active ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card hover:border-ink");

  const panel = (
    <div className="space-y-7">
      <div>
        <label className="text-xs font-bold uppercase tracking-widest text-ink" htmlFor="shop-q">Search</label>
        <input id="shop-q" value={filters.q ?? ""} onChange={(e) => set({ q: e.target.value })} placeholder="Search products" className="mt-2 w-full border border-input bg-card px-3 py-2.5 text-sm outline-hidden focus:border-accent" />
      </div>
      {showCategory && (
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-ink">Category</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button className={chip(!filters.cat)} onClick={() => set({ cat: undefined })}>All</button>
            {data.categories.map((c) => <button key={c.id} className={chip(filters.cat === c.id)} onClick={() => set({ cat: c.id })}>{c.name}</button>)}
          </div>
        </div>
      )}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-ink">Size</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button className={chip(!filters.size)} onClick={() => set({ size: undefined })}>All</button>
          {SIZES.map((s) => <button key={s} className={chip(filters.size === s)} onClick={() => set({ size: s })}>{s}</button>)}
        </div>
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-ink">Price</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {PRICES.map((p) => <button key={p.label} className={chip(filters.min === p.min && filters.max === p.max)} onClick={() => set({ min: p.min, max: p.max })}>{p.label}</button>)}
        </div>
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-ink">Availability</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {[["", "All"], ["in", "In stock"], ["out", "Out of stock"]].map(([v, l]) => <button key={l} className={chip((filters.avail ?? "") === v)} onClick={() => set({ avail: v || undefined })}>{l}</button>)}
        </div>
      </div>
      <button onClick={() => onChange({})} className="text-xs font-bold uppercase tracking-widest text-accent underline underline-offset-4">Clear all filters</button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground"><span className="font-bold text-ink">{list.length}</span> products</p>
        <div className="flex items-center gap-2">
          <button onClick={() => setOpen(true)} className="flex items-center gap-2 border border-border bg-card px-3 py-2 text-xs font-bold uppercase tracking-widest lg:hidden"><SlidersHorizontal className="h-4 w-4" />Filters</button>
          <label htmlFor="sort" className="sr-only">Sort by</label>
          <select id="sort" value={filters.sort ?? "newest"} onChange={(e) => set({ sort: e.target.value })} className="border border-border bg-card px-3 py-2 text-sm">
            <option value="newest">Sort: Newest</option>
            <option value="popular">Sort: Popularity</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>
      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">{panel}</aside>
        <ProductGrid products={list} />
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/60" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-80 max-w-[90%] overflow-auto bg-background p-6">
            <div className="mb-6 flex items-center justify-between"><p className="font-display text-2xl uppercase">Filters</p><button aria-label="Close filters" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button></div>
            {panel}
            <button onClick={() => setOpen(false)} className="mt-8 w-full bg-ink py-3 text-xs font-bold uppercase tracking-widest text-ink-foreground">Show {list.length} products</button>
          </div>
        </div>
      )}
    </div>
  );
}
