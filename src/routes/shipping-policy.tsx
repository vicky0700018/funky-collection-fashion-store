import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PrepaidNotice } from "@/components/site/Section";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/shipping-policy")({
  head: () => pageHead("Shipping Policy", "Shipping Policy for Funky Collection, Kolhapur."),
  component: ShippingPage,
});

function ShippingPage() {
  const { data } = useStore();
  return (
    <>
      <PageHero eyebrow="Customer support" title="Shipping Policy" />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 leading-relaxed">
        <p>{data.content.shipping}</p>
        <PrepaidNotice />
      </div>
    </>
  );
}
