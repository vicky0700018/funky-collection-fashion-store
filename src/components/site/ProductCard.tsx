import { Link } from "@tanstack/react-router";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { discountPercent, inr } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Img } from "./Img";
import { QuickView } from "./QuickView";

export function Badges({ p }: { p: Product }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {p.isNew && <span className="bg-ink px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-foreground">New</span>}
      {p.isTrending && <span className="bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-foreground">Trending</span>}
      {p.isBestSeller && <span className="bg-card px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">Best Seller</span>}
    </div>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { data } = useStore();
  const { add, toggleWish, wishlist } = useCart();
  const [size, setSize] = useState("");
  const [quick, setQuick] = useState(false);
  const cat = data.categories.find((c) => c.id === p.category)?.name ?? "";
  const off = discountPercent(p.price, p.mrp);
  const wished = wishlist.includes(p.id);
  return (
    <article data-testid="product-card" className="group flex flex-col bg-card shadow-card transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Link to="/product/$id" params={{ id: p.id }} aria-label={p.name}>
          <Img src={p.images[0]} alt={p.name} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
          {p.images[1] && <Img src={p.images[1]} alt="" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" />}
        </Link>
        <div className="absolute left-3 top-3"><Badges p={p} /></div>
        {off > 0 && <span className="absolute right-3 top-3 bg-accent px-2 py-1 text-xs font-bold text-accent-foreground">-{off}%</span>}
        {p.stock <= 0 && <span className="absolute inset-x-0 bottom-0 bg-ink/85 py-2 text-center text-xs font-bold uppercase tracking-widest text-ink-foreground">Sold Out</span>}
        <div className="absolute bottom-3 right-3 flex flex-col gap-2">
          <button aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggleWish(p.id)} className="flex h-9 w-9 items-center justify-center rounded-full bg-card shadow-card transition hover:bg-accent hover:text-accent-foreground">
            <Heart className={cn("h-4 w-4", wished && "fill-accent text-accent")} />
          </button>
          <button aria-label={`Quick view ${p.name}`} onClick={() => setQuick(true)} className="flex h-9 w-9 items-center justify-center rounded-full bg-card shadow-card transition hover:bg-accent hover:text-accent-foreground">
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{cat}</p>
        <Link to="/product/$id" params={{ id: p.id }} className="mt-1 line-clamp-1 font-semibold text-ink hover:text-accent">{p.name}</Link>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-bold text-ink">{inr(p.price)}</span>
          {off > 0 && <span className="text-sm text-muted-foreground line-through">{inr(p.mrp)}</span>}
          {off > 0 && <span className="text-xs font-bold text-accent">{off}% OFF</span>}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Select size">
          {p.sizes.map((s) => (
            <button key={s} onClick={() => setSize(s)} aria-pressed={size === s} className={cn("min-w-9 border px-2 py-1 text-xs font-semibold transition", size === s ? "border-ink bg-ink text-ink-foreground" : "border-border hover:border-ink")}>
              {s}
            </button>
          ))}
        </div>
        <button
          disabled={p.stock <= 0}
          onClick={() => add(p, size)}
          className="mt-4 flex items-center justify-center gap-2 bg-ink py-2.5 text-xs font-bold uppercase tracking-widest text-ink-foreground transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ShoppingBag className="h-4 w-4" /> {p.stock <= 0 ? "Out of stock" : size ? "Add to Cart" : "Select size"}
        </button>
      </div>
      {quick && <QuickView p={p} onClose={() => setQuick(false)} />}
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) return <p className="py-16 text-center text-muted-foreground">No products match right now.</p>;
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {products.map((p) => <ProductCard key={p.id} p={p} />)}
    </div>
  );
}
