import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { inr } from "@/lib/pricing";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/order-success")({
  head: () => pageHead("Order Confirmed", "Your demo order confirmation."),
  component: Success,
});

function Success() {
  const { data } = useStore();
  const o = data.orders.find((x) => x.id === data.lastOrderId);
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <CheckCircle2 className="mx-auto h-16 w-16 text-success" />
      <h1 className="mt-4 font-display text-5xl uppercase text-ink">Thank you!</h1>
      <p className="mt-2 text-xs font-bold uppercase tracking-widest text-accent">Demo order — no real payment or order was made</p>
      {o ? <p className="mt-6">Order <b>{o.id}</b> · {o.items.length} item(s) · {inr(o.total)} paid via {o.payment}. Delivery to {o.city}.</p> : <p className="mt-6">No recent order found.</p>}
      <Link to="/shop" className="mt-8 inline-block bg-ink px-7 py-4 text-xs font-bold uppercase tracking-widest text-ink-foreground">Continue shopping</Link>
    </div>
  );
}
