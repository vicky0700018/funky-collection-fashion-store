import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PrepaidNotice } from "@/components/site/Section";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms & Conditions", "Terms & Conditions for Funky Collection, Kolhapur."),
  component: TermsPage,
});

function TermsPage() {
  const { data } = useStore();
  return (
    <>
      <PageHero eyebrow="Customer support" title="Terms & Conditions" />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 leading-relaxed">
        <p>{data.content.terms}</p>
        <PrepaidNotice />
      </div>
    </>
  );
}
