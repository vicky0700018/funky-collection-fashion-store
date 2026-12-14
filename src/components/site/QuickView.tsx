import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { discountPercent, inr } from "@/lib/pricing";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Img } from "./Img";

export function QuickView({ p, onClose }: { p: Product; onClose: () => void }) {
  const { add } = useCart();
  const [size, setSize] = useState("");
  const off = discountPercent(p.price, p.mrp);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`Quick view: ${p.name}`}>
      <div className="absolute inset-0 bg-ink/70" onClick={onClose} />
      <div className="fade-up relative grid max-h-[90vh] w-full max-w-3xl overflow-auto bg-card md:grid-cols-2">
        <button onClick={onClose} aria-label="Close quick view" className="absolute right-3 top-3 z-10 rounded-full bg-card p-1.5"><X className="h-5 w-5" /></button>
        <Img src={p.images[0]} alt={p.name} className="aspect-[4/5] h-full w-full" />
        <div className="flex flex-col p-6">
          <h3 className="font-display text-3xl text-ink">{p.name}</h3>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-ink">{inr(p.price)}</span>
            {off > 0 && <><span className="text-muted-foreground line-through">{inr(p.mrp)}</span><span className="text-sm font-bold text-accent">{off}% OFF</span></>}
          </div>
          <p className="mt-4 text-sm leading-relaxed">{p.description}</p>
          <p className={cn("mt-3 text-sm font-semibold", p.stock > 0 ? "text-success" : "text-destructive")}>{p.stock > 0 ? `In stock (${p.stock} left)` : "Out of stock"}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.sizes.map((s) => (
              <button key={s} onClick={() => setSize(s)} aria-pressed={size === s} className={cn("min-w-11 border px-3 py-2 text-sm font-semibold", size === s ? "border-ink bg-ink text-ink-foreground" : "border-border hover:border-ink")}>{s}</button>
            ))}
          </div>
          <button disabled={p.stock <= 0} onClick={() => add(p, size) && onClose()} className="mt-6 bg-accent py-3 text-sm font-bold uppercase tracking-widest text-accent-foreground transition hover:bg-ink disabled:opacity-40">
            {size ? "Add to Cart" : "Select a size"}
          </button>
          <Link to="/product/$id" params={{ id: p.id }} className="mt-3 text-center text-sm font-semibold underline underline-offset-4">View full details</Link>
        </div>
      </div>
    </div>
  );
}
