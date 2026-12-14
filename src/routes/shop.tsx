import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PageHero } from "@/components/site/Section";
import { ShopView, type ShopFilters } from "@/components/site/ShopView";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

const schema = z.object({
  q: z.string().optional(),
  cat: z.string().optional(),
  size: z.string().optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  avail: z.string().optional(),
  sort: z.string().optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: schema,
  head: () => pageHead("Shop All Men's Fashion", "Browse casual shirts, floral shirts, imported shirts, premium tees, jeans, trousers and combos."),
  component: Shop,
});

function Shop() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useStore();
  const cat = data.categories.find((c) => c.id === search.cat);
  return (
    <>
      <PageHero eyebrow="The full collection" title={cat ? cat.name : "Shop All"} sub={cat ? cat.description : "Shirts, tees, jeans, trousers and imported combos — all in one place."} />
      <ShopView base={data.products} filters={search} onChange={(f: ShopFilters) => void navigate({ search: f, replace: true })} />
    </>
  );
}
