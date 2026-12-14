import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/lib/store";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/new-arrivals", label: "New Arrivals" },
  { to: "/trending", label: "Trending" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const { data } = useStore();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const count = data.cart.reduce((s, c) => s + c.qty, 0);

  const msgs = ["Latest Fashion Arrivals", "All India Delivery Available", "100% Prepaid Orders", "Free delivery above ₹" + data.settings.freeDeliveryAbove.toLocaleString("en-IN")];
  return (
    <>
      <div className="overflow-hidden bg-ink py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink-foreground">
        <div className="marquee flex w-max gap-12">
          {[...msgs, ...msgs, ...msgs, ...msgs].map((m, i) => (
            <span key={i} className="flex items-center gap-12">
              {m} <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-8">
          <button className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Menu className="h-6 w-6" />
          </button>
          <Link to="/" className="font-display text-xl tracking-wider text-ink md:text-2xl">
            FUNKY<span className="text-accent">.</span>COLLECTION
          </Link>
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="relative text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-accent after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full data-[status=active]:text-ink data-[status=active]:after:w-full"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3 md:gap-5">
            <button aria-label="Search" onClick={() => setSearchOpen((s) => !s)} className="transition-colors hover:text-accent">
              <Search className="h-5 w-5" />
            </button>
            <Link to="/wishlist" aria-label="Wishlist" className="relative transition-colors hover:text-accent">
              <Heart className="h-5 w-5" />
              {data.wishlist.length > 0 && <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-bold text-ink-foreground">{data.wishlist.length}</span>}
            </Link>
            <Link to="/cart" aria-label="Cart" className="relative transition-colors hover:text-accent">
              <ShoppingBag className="h-5 w-5" />
              <span data-testid="cart-count" className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">{count}</span>
            </Link>
          </div>
        </div>
        {searchOpen && (
          <form
            className="border-t border-border bg-card"
            onSubmit={(e) => {
              e.preventDefault();
              setSearchOpen(false);
              void navigate({ to: "/shop", search: q.trim() ? { q: q.trim() } : {} });
            }}
          >
            <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search shirts, jeans, combos…" aria-label="Search products" className="w-full bg-transparent text-lg outline-hidden" />
              <button className="rounded-sm bg-accent px-4 py-2 text-sm font-bold uppercase text-accent-foreground">Search</button>
            </div>
          </form>
        )}
      </header>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/60" onClick={() => setOpen(false)} />
          <div className="fade-up absolute inset-y-0 left-0 flex w-80 max-w-[85%] flex-col bg-ink p-6 text-ink-foreground">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl tracking-wider">FUNKY<span className="text-accent">.</span>COLLECTION</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="mt-10 flex flex-col gap-1">
              {NAV.map((n) => (
                <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} onClick={() => setOpen(false)} className="border-b border-charcoal py-4 font-display text-2xl tracking-wide data-[status=active]:text-accent">
                  {n.label}
                </Link>
              ))}
              <Link to="/wishlist" onClick={() => setOpen(false)} className="py-4 text-sm uppercase tracking-widest opacity-80">Wishlist</Link>
              <Link to="/cart" onClick={() => setOpen(false)} className="text-sm uppercase tracking-widest opacity-80">Cart ({count})</Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
