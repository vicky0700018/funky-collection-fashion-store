import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function SectionHead({ eyebrow, title, link }: { eyebrow: string; title: string; link?: { to: "/shop" | "/new-arrivals" | "/trending"; label: string; search?: Record<string, string> } }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl uppercase text-ink md:text-5xl">{title}</h2>
      </div>
      {link && (
        <Link to={link.to} search={link.search ?? {}} className="shrink-0 border-b-2 border-accent pb-1 text-xs font-bold uppercase tracking-widest text-ink hover:text-accent">
          {link.label} →
        </Link>
      )}
    </div>
  );
}

export function PageHero({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: ReactNode }) {
  return (
    <section className="bg-ink px-4 py-16 text-ink-foreground md:py-24">
      <div className="fade-up mx-auto max-w-7xl md:px-4">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
        <h1 className="mt-3 font-display text-5xl uppercase md:text-7xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl opacity-75">{sub}</p>}
      </div>
    </section>
  );
}

export function PrepaidNotice({ className = "" }: { className?: string }) {
  return (
    <div role="note" className={`border-l-4 border-accent bg-accent/10 px-4 py-3 text-sm font-semibold text-ink ${className}`}>
      All orders are prepaid. Cash on Delivery is not available.
    </div>
  );
}
