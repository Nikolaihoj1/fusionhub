import { ForumThreadRow } from "@/components/community-cards";
import { SiteShell } from "@/components/site-shell";
import { forumThreads } from "@/lib/mock-data";

export default function ForumPage() {
  return (
    <SiteShell
      title="Forum"
      subtitle="Share methods, compare results, and discuss advanced Fusion workflows."
    >
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <div className="mb-4 flex flex-wrap gap-2 text-xs text-slate-300">
          <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1">
            Tips and Tricks
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1">
            Advanced Workflows
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1">
            Post Tuning
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1">
            Showcase
          </span>
        </div>
        {forumThreads.map((thread) => (
          <ForumThreadRow key={thread.id} thread={thread} />
        ))}
      </section>
    </SiteShell>
  );
}
