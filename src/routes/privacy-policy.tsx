import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PrepaidNotice } from "@/components/site/Section";
import { pageHead } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead("Privacy Policy", "Privacy Policy for Funky Collection, Kolhapur."),
  component: PrivacyPage,
});

function PrivacyPage() {
  const { data } = useStore();
  return (
    <>
      <PageHero eyebrow="Customer support" title="Privacy Policy" />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 leading-relaxed">
        <p>{data.content.privacy}</p>
        <PrepaidNotice />
      </div>
    </>
  );
}
