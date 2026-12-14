import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/Section";
import { ShopView, type ShopFilters } from "@/components/site/ShopView";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/new-arrivals")({
  head: () => pageHead("New Arrivals", "The latest drops, fresh in store and online."),
  component: NewArrivals,
});

function NewArrivals() {
  const { data } = useStore();
  const [f, setF] = useState<ShopFilters>({});
  return (
    <>
      <PageHero eyebrow="Just landed" title="New Arrivals" sub="The latest drops, fresh in store and online." />
      <ShopView base={data.products.filter((p) => p.isNew)} filters={f} onChange={setF} />
    </>
  );
}
