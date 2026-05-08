import { SiteShell } from "@/components/site-shell";
import { resources } from "@/lib/mock-data";

type PageProps = {
  params: Promise<{ handle: string }>;
};

export default async function ProfilePage({ params }: PageProps) {
  const { handle } = await params;

  return (
    <SiteShell
      title={`@${handle}`}
      subtitle="Contributor profile - uploaded resources, guides, and forum activity."
    >
      <div className="grid gap-4 md:grid-cols-[280px_1fr]">
        <aside className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="h-16 w-16 rounded-full bg-sky-400/80" />
          <h2 className="mt-4 text-lg font-semibold">CAM Specialist</h2>
          <p className="mt-2 text-sm text-slate-300">
            5-axis programming, post tuning, and template-driven workflows.
          </p>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <p>Reputation: 1480</p>
            <p>Uploads: 24</p>
            <p>Top guide author</p>
          </div>
        </aside>
        <section className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <h3 className="text-lg font-semibold">Recent uploads</h3>
          <div className="mt-4 space-y-3">
            {resources.map((resource) => (
              <article key={resource.id} className="rounded-lg border border-slate-800 p-3">
                <h4 className="text-sm font-semibold">{resource.title}</h4>
                <p className="mt-1 text-sm text-slate-300">{resource.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
