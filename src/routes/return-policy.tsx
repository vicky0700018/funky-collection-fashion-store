import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PrepaidNotice } from "@/components/site/Section";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/return-policy")({
  head: () => pageHead("Return Policy", "Return Policy for Funky Collection, Kolhapur."),
  component: ReturnsPage,
});

function ReturnsPage() {
  const { data } = useStore();
  return (
    <>
      <PageHero eyebrow="Customer support" title="Return Policy" />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 leading-relaxed">
        <p>{data.content.returns}</p>
        <PrepaidNotice />
      </div>
    </>
  );
}
