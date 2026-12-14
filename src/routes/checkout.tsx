import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { CreditCard, Lock, Smartphone, Wallet } from "lucide-react";
import { useState } from "react";
import { PageHero, PrepaidNotice } from "@/components/site/Section";
import { inr } from "@/lib/pricing";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";
import type { Order } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Summary, useTotals } from "./cart";

export const Route = createFileRoute("/checkout")({
  head: () => pageHead("Checkout", "Secure prepaid checkout. Cash on Delivery is not available."),
  component: Checkout,
});

const STATES = ["Maharashtra", "Karnataka", "Goa", "Gujarat", "Delhi", "Telangana", "Tamil Nadu", "Madhya Pradesh", "Rajasthan", "Uttar Pradesh", "West Bengal", "Kerala", "Punjab", "Other"];
const METHODS = [
  { id: "UPI", label: "UPI", icon: Smartphone, note: "GPay, PhonePe, Paytm" },
  { id: "Debit Card", label: "Debit Card", icon: CreditCard, note: "Visa, Mastercard, RuPay" },
  { id: "Wallet / NFC", label: "Mobile Wallet / NFC", icon: Wallet, note: "Tap-to-pay wallets" },
];

function Checkout() {
  const { update, data } = useStore();
  const t = useTotals();
  const navigate = useNavigate();
  const [f, setF] = useState({ name: "", phone: "", email: "", address: "", city: "", state: "Maharashtra", pin: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState<"details" | "pay" | "processing">("details");
  const [method, setMethod] = useState("UPI");

  if (t.lines.length === 0 && step !== "processing")
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl uppercase text-ink">Your cart is empty</h1>
        <Link to="/shop" className="mt-6 inline-block bg-ink px-7 py-4 text-xs font-bold uppercase tracking-widest text-ink-foreground">Shop now</Link>
      </div>
    );

  const validate = () => {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e["name"] = "Enter your full name";
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").slice(-10)) || f.phone.replace(/\D/g, "").length < 10) e["phone"] = "Enter a valid 10-digit mobile number";
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e["email"] = "Enter a valid email or leave it empty";
    if (f.address.trim().length < 8) e["address"] = "Enter your full address";
    if (f.city.trim().length < 2) e["city"] = "Enter your city";
    if (!/^\d{6}$/.test(f.pin)) e["pin"] = "Enter a 6-digit PIN code";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const pay = () => {
    setStep("processing");
    setTimeout(() => {
      const id = "FC" + String(Date.now()).slice(-6);
      const phone = "+91 " + f.phone.replace(/\D/g, "").slice(-10);
      update((d) => {
        const existing = d.customers.find((c) => c.phone.replace(/\D/g, "").slice(-10) === phone.replace(/\D/g, "").slice(-10));
        const customer = existing ?? { id: "c" + Date.now(), name: f.name, phone, email: f.email, city: f.city, joined: new Date().toISOString().slice(0, 10) };
        const order: Order = {
          id, customerId: customer.id, customerName: f.name, phone, email: f.email, address: f.address, city: f.city, state: f.state, pin: f.pin,
          items: t.lines.map((l) => ({ productId: l.productId, name: l.product.name, size: l.size, qty: l.qty, price: l.price, image: l.product.images[0] ?? "" })),
          subtotal: t.subtotal, discount: t.discount, shipping: t.shipping, total: t.total, coupon: t.discount ? (t.coupon?.code ?? "") : "",
          payment: method + " (demo)", status: "Pending", date: new Date().toISOString().slice(0, 10),
        };
        return {
          ...d,
          orders: [order, ...d.orders],
          customers: existing ? d.customers : [customer, ...d.customers],
          products: d.products.map((p) => { const q = t.lines.filter((l) => l.productId === p.id).reduce((s, l) => s + l.qty, 0); return q ? { ...p, stock: Math.max(0, p.stock - q), popularity: p.popularity + q } : p; }),
          cart: [], appliedCoupon: "", lastOrderId: id,
        };
      });
      void navigate({ to: "/order-success" });
    }, 1600);
  };

  const field = (k: keyof typeof f, label: string, props: Record<string, string> = {}) => (
    <div className={k === "address" ? "sm:col-span-2" : ""}>
      <label htmlFor={k} className="text-xs font-bold uppercase tracking-widest text-ink">{label}</label>
      <input id={k} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} {...props} className={cn("mt-1.5 w-full border bg-card px-3 py-3 text-sm outline-hidden focus:border-accent", errors[k] ? "border-destructive" : "border-input")} />
      {errors[k] && <p className="mt-1 text-xs text-destructive">{errors[k]}</p>}
    </div>
  );

  return (
    <>
      <PageHero eyebrow="Prepaid checkout" title="Checkout" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-8 md:py-14 lg:grid-cols-[1fr_380px]">
        <div>
          <PrepaidNotice className="mb-6 text-base" />
          {step === "details" && (
            <form onSubmit={(e) => { e.preventDefault(); if (validate()) setStep("pay"); }} className="bg-card p-6 shadow-card">
              <h2 className="font-display text-2xl uppercase text-ink">Delivery details</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {field("name", "Customer name *", { autoComplete: "name" })}
                {field("phone", "Mobile number *", { inputMode: "tel", autoComplete: "tel", placeholder: "98XXXXXXXX" })}
                {field("email", "Email (optional)", { type: "email", autoComplete: "email" })}
                {field("pin", "PIN code *", { inputMode: "numeric", maxLength: "6" })}
                {field("address", "Full address *", { autoComplete: "street-address" })}
                {field("city", "City *")}
                <div>
                  <label htmlFor="state" className="text-xs font-bold uppercase tracking-widest text-ink">State *</label>
                  <select id="state" value={f.state} onChange={(e) => setF({ ...f, state: e.target.value })} className="mt-1.5 w-full border border-input bg-card px-3 py-3 text-sm">{STATES.map((s) => <option key={s}>{s}</option>)}</select>
                </div>
              </div>
              <button className="mt-8 w-full bg-ink py-4 text-xs font-bold uppercase tracking-widest text-ink-foreground hover:bg-accent">Continue to Payment</button>
            </form>
          )}
          {step !== "details" && (
            <div className="bg-card p-6 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl uppercase text-ink">Prepaid payment</h2>
                <span className="bg-accent/15 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-accent">Demo only</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">This is a simulated payment screen for demonstration. No real payment is processed and no real order is placed.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Payment method">
                {METHODS.map((m) => (
                  <button key={m.id} role="radio" aria-checked={method === m.id} onClick={() => setMethod(m.id)} className={cn("border-2 p-4 text-left transition", method === m.id ? "border-accent bg-accent/5" : "border-border hover:border-ink")}>
                    <m.icon className="h-6 w-6 text-accent" />
                    <p className="mt-2 font-semibold text-ink">{m.label}</p>
                    <p className="text-xs text-muted-foreground">{m.note}</p>
                  </button>
                ))}
              </div>
              <div className="mt-4 border border-dashed border-border p-3 text-sm text-muted-foreground line-through decoration-destructive">Cash on Delivery — not available</div>
              <p className="mt-4 text-sm">Delivering to <b>{f.name}</b>, {f.address}, {f.city}, {f.state} – {f.pin}. <button className="font-semibold text-accent underline" onClick={() => setStep("details")}>Edit</button></p>
              <button disabled={step === "processing"} onClick={pay} className="mt-6 flex w-full items-center justify-center gap-2 bg-accent py-4 text-xs font-bold uppercase tracking-widest text-accent-foreground hover:bg-ink disabled:opacity-60">
                <Lock className="h-4 w-4" /> {step === "processing" ? "Processing demo payment…" : `Pay ${inr(t.total)} (Demo)`}
              </button>
            </div>
          )}
          <p className="mt-4 text-xs text-muted-foreground">Shipping to all of India · {data.settings.deliveryDays}</p>
        </div>
        <Summary />
      </div>
    </>
  );
}
