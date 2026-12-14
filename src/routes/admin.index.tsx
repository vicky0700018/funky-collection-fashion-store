import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { inr } from "@/lib/pricing";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";
import type { OrderStatus } from "@/lib/types";

export const Route = createFileRoute("/admin/")({
  head: () => pageHead("Admin Dashboard", "Funky Collection demo admin."),
  component: Admin,
});

const STATUSES: OrderStatus[] = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

function Admin() {
  const { data, hydrated, isAdmin, logout, update, log } = useStore();
  const navigate = useNavigate();
  useEffect(() => { if (hydrated && !isAdmin) void navigate({ to: "/admin/login" }); }, [hydrated, isAdmin, navigate]);
  if (!hydrated || !isAdmin) return <p className="p-10">Checking access…</p>;
  const rev = data.orders.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0);
  const stats = [["Products", data.products.length], ["Orders", data.orders.length], ["Customers", data.customers.length], ["Revenue (sim.)", inr(rev)], ["Pending", data.orders.filter((o) => o.status === "Pending").length], ["Completed", data.orders.filter((o) => o.status === "Delivered").length]];
  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between bg-ink px-6 py-4 text-ink-foreground">
        <p className="font-display text-xl">FUNKY<span className="text-accent">.</span>ADMIN</p>
        <div className="flex gap-4 text-sm"><Link to="/">View store</Link><button onClick={() => { logout(); void navigate({ to: "/admin/login" }); }} className="text-accent">Logout</button></div>
      </header>
      <div className="mx-auto max-w-6xl space-y-8 p-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-6">{stats.map(([l, v]) => <div key={l} className="bg-card p-4 shadow-card"><p className="text-xs uppercase text-muted-foreground">{l}</p><p className="mt-1 text-xl font-bold text-ink">{v}</p></div>)}</div>
        <section className="overflow-x-auto bg-card p-4 shadow-card">
          <h2 className="mb-3 font-display text-2xl uppercase">Orders</h2>
          <table className="w-full text-sm"><tbody>{data.orders.map((o) => (
            <tr key={o.id} className="border-t border-border"><td className="py-2 font-semibold">{o.id}</td><td>{o.customerName}</td><td>{inr(o.total)}</td><td>
              <select aria-label={`Status of ${o.id}`} value={o.status} onChange={(e) => { const st = e.target.value as OrderStatus; update((d) => ({ ...d, orders: d.orders.map((x) => (x.id === o.id ? { ...x, status: st } : x)) })); log(`Marked order ${o.id} as ${st}`); }} className="border border-input px-2 py-1">{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></td></tr>
          ))}</tbody></table>
        </section>
        <p className="text-xs text-muted-foreground">Demo admin — data saved only in this browser. Frontend login is not production-secure.</p>
      </div>
    </div>
  );
}
