import { Phone } from "lucide-react";
import { useStore } from "@/lib/store";
import { InstagramIcon, WhatsAppIcon } from "./icons";

export function FloatingButtons() {
  const { data } = useStore();
  const s = data.settings;
  const ig = s.instagramUrl || "https://www.instagram.com/explore/search/keyword/?q=funky%20collection%20kolhapur";
  const items = [
    { href: ig, label: s.instagramUrl ? "Instagram" : "Find us on Instagram", icon: <InstagramIcon className="h-5 w-5" />, cls: "bg-charcoal" },
    { href: `https://wa.me/${s.whatsapp}`, label: "Chat on WhatsApp", icon: <WhatsAppIcon className="h-5 w-5" />, cls: "bg-success" },
    { href: `tel:+${s.whatsapp}`, label: "Call Now", icon: <Phone className="h-5 w-5" />, cls: "bg-accent" },
  ];
  return (
    <div className="fixed bottom-24 right-3 z-30 flex flex-col gap-3 md:bottom-6 md:right-6">
      {items.map((i) => (
        <a key={i.label} href={i.href} target={i.href.startsWith("tel") ? undefined : "_blank"} rel="noreferrer" aria-label={i.label} className={`group relative flex h-11 w-11 items-center justify-center rounded-full text-accent-foreground shadow-card transition-transform hover:-translate-y-1 hover:scale-110 md:h-12 md:w-12 ${i.cls}`}>
          {i.icon}
          <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-sm bg-ink px-2.5 py-1 text-xs font-semibold text-ink-foreground opacity-0 transition-opacity group-hover:opacity-100">{i.label}</span>
        </a>
      ))}
    </div>
  );
}
