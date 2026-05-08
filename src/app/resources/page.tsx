import { ResourceCard } from "@/components/community-cards";
import { SiteShell } from "@/components/site-shell";
import { resources } from "@/lib/mock-data";

export default function ResourcesPage() {
  return (
    <SiteShell
      title="Resources"
      subtitle="Templates, tool databases, and post processors with code/file preview."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>
    </SiteShell>
  );
}
