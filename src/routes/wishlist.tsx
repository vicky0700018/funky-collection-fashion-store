import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/site/ProductCard";
import { PageHero } from "@/components/site/Section";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/wishlist")({
  head: () => pageHead("Wishlist", "Your saved styles at Funky Collection."),
  component: Wishlist,
});

function Wishlist() {
  const { data } = useStore();
  return (
    <>
      <PageHero eyebrow="Saved for later" title="Wishlist" />
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8"><ProductGrid products={data.products.filter((p) => data.wishlist.includes(p.id))} /></div>
    </>
  );
}
