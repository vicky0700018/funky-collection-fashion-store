import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Clock } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact Us", "Visit Funky Collection at Bindu Chowk, Laxmipuri, Kolhapur or call +91 98233 27532."),
  component: Contact,
});

function Contact() {
  const s = useStore().data.settings;
  return (
    <>
      <PageHero eyebrow="Get in touch" title="Contact Us" />
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-16 md:grid-cols-3">
        <div className="bg-card p-6 shadow-card"><MapPin className="h-6 w-6 text-accent" /><p className="mt-3">{s.address}</p></div>
        <div className="bg-card p-6 shadow-card"><Phone className="h-6 w-6 text-accent" /><a className="mt-3 block font-semibold" href={`tel:+${s.whatsapp}`}>{s.phone}</a><a className="mt-2 block text-sm text-accent underline" href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a></div>
        <div className="bg-card p-6 shadow-card"><Clock className="h-6 w-6 text-accent" /><p className="mt-3">{s.hours}</p></div>
      </div>
    </>
  );
}
