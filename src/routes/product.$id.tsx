import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Heart, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { useState } from "react";
import { Img } from "@/components/site/Img";
import { Badges, ProductGrid } from "@/components/site/ProductCard";
import { PrepaidNotice } from "@/components/site/Section";
import { useCart } from "@/lib/cart";
import { initialProducts } from "@/lib/data";
import { discountPercent, inr } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$id")({
  head: ({ params }) => {
    const p = initialProducts.find((x) => x.id === params.id);
    const t = (p ? p.name : "Product") + " | FUNKY COLLECTION";
    const d = p ? p.description : "Men's fashion from Funky Collection, Kolhapur.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useParams();
  const { data, hydrated } = useStore();
  const { add, toggleWish, wishlist } = useCart();
  const navigate = useNavigate();
  const p = data.products.find((x) => x.id === id);
  const [img, setImg] = useState(0);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState("");

  if (!p)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl uppercase text-ink">{hydrated ? "Product not found" : "Loading…"}</h1>
        {hydrated && <Link to="/shop" className="mt-6 inline-block bg-ink px-6 py-3 text-xs font-bold uppercase tracking-widest text-ink-foreground">Back to shop</Link>}
      </div>
    );
  const cat = data.categories.find((c) => c.id === p.category);
  const off = discountPercent(p.price, p.mrp);
  const related = data.products.filter((x) => x.category === p.category && x.id !== p.id).concat(data.products.filter((x) => x.category !== p.category && x.isTrending)).slice(0, 4);
  const go = (buy: boolean) => {
    if (!size) return setErr("Please select a size to continue.");
    setErr("");
    if (add(p, size, qty) && buy) void navigate({ to: "/checkout" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-14">
      <nav className="mb-6 text-xs uppercase tracking-widest text-muted-foreground">
        <Link to="/" className="hover:text-accent">Home</Link> / <Link to="/shop" search={{ cat: p.category }} className="hover:text-accent">{cat?.name}</Link> / <span className="text-ink">{p.name}</span>
      </nav>
      <div className="grid gap-8 md:grid-cols-2 md:gap-14">
        <div className="flex flex-col-reverse gap-3 md:flex-row">
          <div className="flex gap-3 md:flex-col">
            {p.images.map((src, i) => (
              <button key={i} onClick={() => setImg(i)} aria-label={`Image ${i + 1}`} className={cn("h-20 w-16 overflow-hidden border-2 md:h-24 md:w-20", img === i ? "border-accent" : "border-transparent")}>
                <Img src={src} alt="" className="h-full w-full" />
              </button>
            ))}
          </div>
          <div className="relative flex-1 overflow-hidden bg-muted">
            <Img src={p.images[img] ?? p.images[0]} alt={p.name} priority className="aspect-[4/5] w-full" />
            <div className="absolute left-4 top-4"><Badges p={p} /></div>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">{cat?.name}</p>
          <h1 className="mt-2 font-display text-4xl uppercase text-ink md:text-5xl">{p.name}</h1>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-ink">{inr(p.price)}</span>
            {off > 0 && <><span className="text-lg text-muted-foreground line-through">{inr(p.mrp)}</span><span className="bg-accent px-2 py-0.5 text-sm font-bold text-accent-foreground">{off}% OFF</span></>}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Inclusive of all taxes</p>
          <p className="mt-6 leading-relaxed">{p.description}</p>
          <p className={cn("mt-4 text-sm font-bold", p.stock > 5 ? "text-success" : p.stock > 0 ? "text-accent" : "text-destructive")}>
            {p.stock > 5 ? "In stock" : p.stock > 0 ? `Only ${p.stock} left — hurry!` : "Out of stock"}
          </p>
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-widest text-ink">Select size</p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Sizes">
              {p.sizes.map((s) => (
                <button key={s} onClick={() => { setSize(s); setErr(""); }} aria-pressed={size === s} className={cn("h-12 min-w-12 border px-3 font-semibold transition", size === s ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card hover:border-ink")}>{s}</button>
              ))}
            </div>
            {err && <p role="alert" className="mt-2 text-sm font-semibold text-destructive">{err}</p>}
          </div>
          <div className="mt-6 flex items-center gap-4">
            <p className="text-xs font-bold uppercase tracking-widest text-ink">Quantity</p>
            <div className="flex items-center border border-border bg-card">
              <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3"><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center font-bold" data-testid="qty">{qty}</span>
              <button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(Math.max(1, p.stock), q + 1))} className="p-3"><Plus className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-[1fr_1fr_auto] gap-3">
            <button disabled={p.stock <= 0} onClick={() => go(false)} className="bg-ink py-4 text-xs font-bold uppercase tracking-widest text-ink-foreground transition hover:bg-charcoal disabled:opacity-40">Add to Cart</button>
            <button disabled={p.stock <= 0} onClick={() => go(true)} className="bg-accent py-4 text-xs font-bold uppercase tracking-widest text-accent-foreground transition hover:brightness-110 disabled:opacity-40">Buy Now</button>
            <button onClick={() => toggleWish(p.id)} aria-label="Toggle wishlist" className="border border-border bg-card px-4"><Heart className={cn("h-5 w-5", wishlist.includes(p.id) && "fill-accent text-accent")} /></button>
          </div>
          <div className="mt-8 space-y-3 border-t border-border pt-6 text-sm">
            <p className="flex gap-3"><Truck className="h-5 w-5 shrink-0 text-accent" />All-India delivery in {data.settings.deliveryDays}. Free above ₹{data.settings.freeDeliveryAbove.toLocaleString("en-IN")}, else ₹{data.settings.deliveryFee}.</p>
            <p className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-accent" />Easy 7-day size exchange on unused items.</p>
            <PrepaidNotice />
          </div>
        </div>
      </div>
      <section className="mt-20">
        <h2 className="mb-8 font-display text-3xl uppercase text-ink md:text-4xl">You may also like</h2>
        <ProductGrid products={related} />
      </section>
    </div>
  );
}
