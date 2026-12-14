import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgePercent, CreditCard, Gem, Smartphone, Star, Store, Truck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Img } from "@/components/site/Img";
import { ProductGrid } from "@/components/site/ProductCard";
import { PrepaidNotice, SectionHead } from "@/components/site/Section";
import { InstagramIcon } from "@/components/site/icons";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FUNKY COLLECTION — Upgrade Your Style | Men's Fashion Kolhapur" },
      { name: "description", content: "Shop casual shirts, floral prints, imported shirts, premium tees, jeans (28–36), trousers and fashion combos. All-India prepaid delivery." },
      { property: "og:title", content: "FUNKY COLLECTION — Upgrade Your Style" },
      { property: "og:description", content: "Premium men's fashion from Laxmipuri, Kolhapur." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { data } = useStore();
  const { products, sections: on, hero, settings } = data;
  const by = (f: (p: (typeof products)[number]) => boolean, n = 4) => products.filter(f).slice(0, n);
  const [email, setEmail] = useState("");
  const wrap = "mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24";

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[82vh] min-h-[520px] overflow-hidden bg-ink">
        <Img src={hero.image} alt="Funky Collection models in modern casual menswear" priority className="absolute inset-0 h-full w-full object-[70%_center]" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-16 md:justify-center md:px-8 md:pb-0">
          <p className="fade-up text-xs font-bold uppercase tracking-[0.35em] text-accent">New Season · 2026</p>
          <h1 className="fade-up mt-4 max-w-3xl font-display text-5xl uppercase leading-[0.95] text-ink-foreground sm:text-6xl md:text-8xl">{hero.heading}</h1>
          <p className="fade-up mt-5 max-w-xl text-base text-ink-foreground/80 md:text-lg">{hero.sub}</p>
          <div className="fade-up mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="bg-accent px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground transition hover:bg-ink-foreground hover:text-ink">{hero.cta1}</Link>
            <Link to="/trending" className="border border-ink-foreground px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-ink-foreground transition hover:bg-ink-foreground hover:text-ink">{hero.cta2}</Link>
          </div>
        </div>
      </section>

      {on.categories && (
        <section className={wrap}>
          <SectionHead eyebrow="Collections" title="Shop by Category" link={{ to: "/shop", label: "View all" }} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {data.categories.map((c) => (
              <Link key={c.id} to="/shop" search={{ cat: c.id }} className="group relative aspect-[3/4] overflow-hidden bg-ink">
                <Img src={c.image} alt={c.name} className="h-full w-full opacity-85 transition duration-700 group-hover:scale-110 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-xl uppercase text-ink-foreground md:text-2xl">{c.name}</h3>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-accent">Shop now →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {on.newArrivals && (
        <section className={wrap + " pt-0 md:pt-0"}>
          <SectionHead eyebrow="Just landed" title="New Arrivals" link={{ to: "/new-arrivals", label: "See all" }} />
          <ProductGrid products={by((p) => p.isNew)} />
        </section>
      )}

      {on.trending && (
        <section className="bg-ink text-ink-foreground">
          <div className={wrap}>
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">What Kolhapur is wearing</p>
                <h2 className="mt-2 font-display text-3xl uppercase md:text-5xl">Trending Now</h2>
              </div>
              <Link to="/trending" className="border-b-2 border-accent pb-1 text-xs font-bold uppercase tracking-widest hover:text-accent">See all →</Link>
            </div>
            <div className="text-foreground"><ProductGrid products={by((p) => p.isTrending)} /></div>
          </div>
        </section>
      )}

      {on.imported && (
        <section className={wrap}>
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Img src="asset:life2" alt="Imported co-ord outfit" className="h-full w-full" />
              <span className="absolute left-4 top-4 bg-accent px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent-foreground">Imported</span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Imported Collection</p>
              <h2 className="mt-2 font-display text-4xl uppercase text-ink md:text-6xl">Fabrics from abroad. Fits made for you.</h2>
              <p className="mt-4 text-muted-foreground">Satin finishes, washed linens and matched co-ords — hand-picked imported pieces you won't find on every street.</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {by((p) => p.isImported, 2).map((p) => (
                  <Link key={p.id} to="/product/$id" params={{ id: p.id }} className="group bg-card p-2 shadow-card">
                    <Img src={p.images[0]} alt={p.name} className="aspect-square w-full transition group-hover:opacity-90" />
                    <p className="mt-2 line-clamp-1 text-sm font-semibold">{p.name}</p>
                  </Link>
                ))}
              </div>
              <Link to="/shop" search={{ cat: "imported-shirts" }} className="mt-8 inline-block bg-ink px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-ink-foreground hover:bg-accent">Explore Imported</Link>
            </div>
          </div>
        </section>
      )}

      {on.bestSellers && (
        <section className={wrap + " pt-0 md:pt-0"}>
          <SectionHead eyebrow="Customer favourites" title="Best Sellers" link={{ to: "/shop", label: "Shop all", search: { sort: "popular" } }} />
          <ProductGrid products={[...products].filter((p) => p.isBestSeller).sort((a, b) => b.popularity - a.popularity).slice(0, 4)} />
        </section>
      )}

      {on.shirts && (
        <section className="bg-muted">
          <div className={wrap}>
            <SectionHead eyebrow="Premium casual" title="Casual & Floral Shirts" link={{ to: "/shop", label: "All shirts", search: { cat: "casual-shirts" } }} />
            <ProductGrid products={by((p) => p.category.includes("shirts"))} />
          </div>
        </section>
      )}

      {on.bottoms && (
        <section className={wrap}>
          <SectionHead eyebrow="Sizes 28 — 36" title="Jeans & Trousers" link={{ to: "/shop", label: "All jeans", search: { cat: "jeans" } }} />
          <ProductGrid products={by((p) => p.category === "jeans" || p.category === "trousers")} />
        </section>
      )}

      {on.combos && (
        <section className="relative overflow-hidden bg-charcoal text-ink-foreground">
          <div className={wrap + " grid gap-10 md:grid-cols-[1fr_2fr]"}>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Exclusive</p>
              <h2 className="mt-2 font-display text-4xl uppercase md:text-6xl">Fashion Combos</h2>
              <p className="mt-4 opacity-75">Complete outfits, already matched. Save more when you buy the look.</p>
              <Link to="/shop" search={{ cat: "combos" }} className="mt-8 inline-block bg-accent px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground hover:bg-ink-foreground hover:text-ink">Shop Combos</Link>
            </div>
            <div className="text-foreground"><ProductGrid products={by((p) => p.category === "combos", 4).slice(0, 4)} /></div>
          </div>
        </section>
      )}

      {on.offers && data.promos.some((p) => p.active) && (
        <section className={wrap}>
          <SectionHead eyebrow="Limited time" title="Offers You'll Love" />
          <div className="grid gap-5 md:grid-cols-2">
            {data.promos.filter((p) => p.active).map((p) => (
              <div key={p.id} className="group relative min-h-[320px] overflow-hidden bg-ink">
                <Img src={p.image} alt={p.title} className="absolute inset-0 h-full w-full opacity-60 transition duration-700 group-hover:scale-105" />
                <div className="relative flex h-full flex-col justify-end p-8 text-ink-foreground">
                  <BadgePercent className="h-8 w-8 text-accent" />
                  <h3 className="mt-3 font-display text-3xl uppercase md:text-4xl">{p.title}</h3>
                  <p className="mt-2 max-w-md text-sm opacity-85">{p.text}</p>
                  <Link to="/shop" className="mt-5 w-fit bg-accent px-6 py-3 text-xs font-bold uppercase tracking-widest text-accent-foreground hover:bg-ink-foreground hover:text-ink">{p.cta}</Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {on.why && (
        <section className="bg-card">
          <div className={wrap}>
            <SectionHead eyebrow="The Funky promise" title="Why Choose Funky Collection?" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { i: Gem, t: "Hand-picked styles", d: "Every piece chosen for fabric, fit and attitude." },
                { i: Store, t: "Visit our store", d: "Try it on at Bindu Chowk, Laxmipuri, Kolhapur." },
                { i: Smartphone, t: "Tap to pay", d: "Debit cards and NFC mobile payments accepted." },
                { i: Truck, t: "All-India delivery", d: `Delivered in ${settings.deliveryDays}.` },
              ].map(({ i: I, t, d }) => (
                <div key={t} className="border border-border p-6 transition hover:border-accent">
                  <I className="h-8 w-8 text-accent" />
                  <h3 className="mt-4 font-display text-xl uppercase text-ink">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {on.delivery && (
        <section className="bg-accent text-accent-foreground">
          <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-12 md:grid-cols-[auto_1fr_auto] md:px-8">
            <Truck className="h-14 w-14" />
            <div>
              <h2 className="font-display text-3xl uppercase md:text-4xl">We deliver all over India</h2>
              <p className="mt-1 text-sm opacity-90">Free delivery above ₹{settings.freeDeliveryAbove.toLocaleString("en-IN")} · Dispatch in 1–2 days · {settings.deliveryDays}. All orders are prepaid — Cash on Delivery is not available.</p>
            </div>
            <Link to="/shipping-policy" className="flex items-center gap-2 bg-ink px-6 py-3 text-xs font-bold uppercase tracking-widest text-ink-foreground"><CreditCard className="h-4 w-4" />Shipping details</Link>
          </div>
        </section>
      )}

      {on.testimonials && (
        <section className={wrap}>
          <SectionHead eyebrow="Real customers" title="What They Say" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {data.testimonials.map((t) => (
              <figure key={t.id} className="flex flex-col bg-card p-6 shadow-card">
                <div className="flex gap-0.5 text-accent">{Array.from({ length: 5 }, (_, i) => <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-accent" : "opacity-30"}`} />)}</div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed">“{t.text}”</blockquote>
                <figcaption className="mt-5 text-xs font-bold uppercase tracking-widest text-ink">{t.name} · <span className="text-muted-foreground">{t.city}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {on.instagram && (
        <section className="pb-16 md:pb-24">
          <div className="mx-auto max-w-7xl px-4 md:px-8"><SectionHead eyebrow="#FunkyCollection" title="Style Gallery" /></div>
          <div className="grid grid-cols-3 md:grid-cols-6">
            {data.instagram.map((src, i) => (
              <a key={i} href={settings.instagramUrl || `https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="group relative aspect-square overflow-hidden" aria-label="Open gallery">
                <Img src={src} alt="Funky Collection style" className="h-full w-full transition duration-500 group-hover:scale-110" />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/50 opacity-0 transition group-hover:opacity-100"><InstagramIcon className="h-7 w-7 text-ink-foreground" /></span>
              </a>
            ))}
          </div>
        </section>
      )}

      {on.newsletter && (
        <section className="bg-ink text-ink-foreground">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center md:py-20">
            <h2 className="font-display text-4xl uppercase md:text-5xl">Get first access to new drops</h2>
            <p className="mt-3 opacity-70">Join the list for new arrivals and members-only offers.</p>
            <form
              className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                if (!/^\S+@\S+\.\S+$/.test(email)) return void toast.error("Please enter a valid email");
                toast.success("You're on the list! (demo — saved in this browser only)");
                setEmail("");
              }}
            >
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Your email address" aria-label="Email address" className="flex-1 border border-charcoal bg-charcoal px-4 py-3.5 text-sm outline-hidden focus:border-accent" />
              <button className="bg-accent px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-accent-foreground hover:bg-ink-foreground hover:text-ink">Subscribe</button>
            </form>
            <PrepaidNotice className="mx-auto mt-8 max-w-lg bg-charcoal text-left text-ink-foreground" />
          </div>
        </section>
      )}
    </div>
  );
}
