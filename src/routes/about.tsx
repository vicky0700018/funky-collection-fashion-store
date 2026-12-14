import { createFileRoute, Link } from "@tanstack/react-router";
import { Img } from "@/components/site/Img";
import { PageHero } from "@/components/site/Section";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "The story of Funky Collection, men's fashion store in Laxmipuri, Kolhapur."),
  component: About,
});

function About() {
  const { data } = useStore();
  return (
    <>
      <PageHero eyebrow="Our story" title="About Funky Collection" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-8">
        <Img src="asset:life1" alt="Funky Collection style" className="aspect-[4/5] w-full" />
        <div className="space-y-5 leading-relaxed">
          <p className="text-lg font-semibold text-ink">{data.content.about}</p>
          <p>{data.content.aboutStory}</p>
          <p>In-store shopping · Debit cards · NFC mobile payments · All-India delivery · Prepaid orders only.</p>
          <Link to="/shop" className="inline-block bg-accent px-7 py-4 text-xs font-bold uppercase tracking-widest text-accent-foreground">Shop the collection</Link>
        </div>
      </div>
    </>
  );
}
