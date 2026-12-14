import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Img } from "@/components/site/Img";
import { PageHero, PrepaidNotice } from "@/components/site/Section";
import { useCart } from "@/lib/cart";
import { computeTotals, inr } from "@/lib/pricing";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => pageHead("Your Cart", "Review the items in your Funky Collection cart."),
  component: CartPage,
});

export function useTotals() {
  const { data } = useStore();
  const { lines } = useCart();
  const coupon = data.coupons.find((c) => c.code === data.appliedCoupon) ?? null;
  return { lines, coupon, ...computeTotals(lines, coupon, { fee: data.settings.deliveryFee, freeAbove: data.settings.freeDeliveryAbove }) };
}

export function Summary({ cta }: { cta?: boolean }) {
  const { update, data } = useStore();
  const t = useTotals();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const apply = () => {
    const c = data.coupons.find((x) => x.code === code.trim().toUpperCase());
    if (!c) return setMsg("Invalid coupon code.");
    if (!c.active) return setMsg("This coupon is no longer active.");
    update((d) => ({ ...d, appliedCoupon: c.code }));
    setMsg("");
    setCode("");
  };
  return (
    <div className="bg-card p-6 shadow-card">
      <h2 className="font-display text-2xl uppercase text-ink">Order Summary</h2>
      <div className="mt-5 flex gap-2">
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code" aria-label="Coupon code" className="min-w-0 flex-1 border border-input px-3 py-2.5 text-sm uppercase outline-hidden focus:border-accent" />
        <button onClick={apply} className="bg-ink px-4 text-xs font-bold uppercase tracking-widest text-ink-foreground hover:bg-accent">Apply</button>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">Try FUNKY10, WELCOME15 or STYLE20 (demo codes)</p>
      {msg && <p role="alert" className="mt-2 text-sm text-destructive">{msg}</p>}
      {t.coupon && (
        <div className="mt-3 flex items-center justify-between bg-muted px-3 py-2 text-sm">
          <span><b>{t.coupon.code}</b> — {t.coupon.percent}% off (min ₹{t.coupon.minOrder})</span>
          <button onClick={() => update((d) => ({ ...d, appliedCoupon: "" }))} className="text-xs font-bold text-accent">Remove</button>
        </div>
      )}
      {t.couponError && <p className="mt-2 text-sm text-destructive">{t.couponError}</p>}
      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd data-testid="subtotal">{inr(t.subtotal)}</dd></div>
        <div className="flex justify-between"><dt>Coupon discount</dt><dd className="text-success">-{inr(t.discount)}</dd></div>
        <div className="flex justify-between"><dt>Delivery</dt><dd>{t.shipping === 0 ? "FREE" : inr(t.shipping)}</dd></div>
        <div className="flex justify-between border-t border-border pt-3 text-lg font-bold text-ink"><dt>Total</dt><dd data-testid="total">{inr(t.total)}</dd></div>
      </dl>
      <PrepaidNotice className="mt-5" />
      {cta && <Link to="/checkout" className="mt-5 block bg-accent py-4 text-center text-xs font-bold uppercase tracking-widest text-accent-foreground hover:bg-ink">Proceed to Checkout</Link>}
    </div>
  );
}

function CartPage() {
  const { lines, setQty } = useCart();
  return (
    <>
      <PageHero eyebrow="Your bag" title="Shopping Cart" />
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14">
        {lines.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg">Your cart is empty.</p>
            <Link to="/shop" className="mt-6 inline-block bg-ink px-7 py-4 text-xs font-bold uppercase tracking-widest text-ink-foreground hover:bg-accent">Start shopping</Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <ul className="space-y-4">
              {lines.map((l) => (
                <li key={l.productId + l.size} className="grid grid-cols-[80px_minmax(0,1fr)] gap-4 bg-card p-4 shadow-card sm:grid-cols-[100px_minmax(0,1fr)_auto]">
                  <Img src={l.product.images[0]} alt={l.product.name} className="aspect-[4/5] w-full" />
                  <div className="min-w-0">
                    <Link to="/product/$id" params={{ id: l.productId }} className="font-semibold text-ink hover:text-accent">{l.product.name}</Link>
                    <p className="mt-1 text-sm text-muted-foreground">Size: {l.size} · {inr(l.price)}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex items-center border border-border">
                        <button aria-label="Decrease" onClick={() => setQty(l.productId, l.size, l.qty - 1)} className="p-2"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-8 text-center text-sm font-bold">{l.qty}</span>
                        <button aria-label="Increase" onClick={() => setQty(l.productId, l.size, Math.min(l.product.stock, l.qty + 1))} className="p-2"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <button aria-label="Remove item" onClick={() => setQty(l.productId, l.size, 0)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                  <p className="col-span-2 text-right font-bold text-ink sm:col-span-1">{inr(l.price * l.qty)}</p>
                </li>
              ))}
            </ul>
            <Summary cta />
          </div>
        )}
      </div>
    </>
  );
}
