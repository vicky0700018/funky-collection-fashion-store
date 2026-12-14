import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/Section";
import { ShopView, type ShopFilters } from "@/components/site/ShopView";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/trending")({
  head: () => pageHead("Trending", "The styles everyone is asking for this season."),
  component: Trending,
});

function Trending() {
  const { data } = useStore();
  const [f, setF] = useState<ShopFilters>({});
  return (
    <>
      <PageHero eyebrow="Hot right now" title="Trending" sub="The styles everyone is asking for this season." />
      <ShopView base={data.products.filter((p) => p.isTrending)} filters={f} onChange={setF} />
    </>
  );
}
