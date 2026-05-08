import { GuideCard } from "@/components/community-cards";
import { SiteShell } from "@/components/site-shell";
import { guides } from "@/lib/mock-data";

export default function GuidesPage() {
  return (
    <SiteShell
      title="Guides and Tips"
      subtitle="Advanced workflows, optimization patterns, and practical Fusion knowledge."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <GuideCard key={guide.id} guide={guide} />
        ))}
      </div>
    </SiteShell>
  );
}
