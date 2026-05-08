import { ForumThreadRow, GuideCard, ResourceCard } from "@/components/community-cards";
import { SiteShell } from "@/components/site-shell";
import { forumThreads, guides, resources } from "@/lib/mock-data";
import Link from "next/link";

export default function Home() {
  return (
    <SiteShell
      title="Push Fusion to the Max"
      subtitle="Community-first platform for advanced tips, templates, tool databases, and custom post processors."
    >
      <section className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-6 md:grid-cols-3">
        <div>
          <p className="text-sm text-slate-300">Guides and tips</p>
          <p className="mt-2 text-2xl font-bold text-sky-300">2,140</p>
        </div>
        <div>
          <p className="text-sm text-slate-300">Templates shared</p>
          <p className="mt-2 text-2xl font-bold text-emerald-300">980</p>
        </div>
        <div>
          <p className="text-sm text-slate-300">Custom post processors</p>
          <p className="mt-2 text-2xl font-bold text-violet-300">670</p>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Featured Resources</h2>
          <Link href="/resources" className="text-sm text-sky-300 hover:text-sky-200">
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {resources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Latest Guides</h2>
          <Link href="/guides" className="text-sm text-sky-300 hover:text-sky-200">
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {guides.map((guide) => (
            <GuideCard key={guide.id} guide={guide} />
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Forum Highlights</h2>
          <Link href="/forum" className="text-sm text-sky-300 hover:text-sky-200">
            Go to forum
          </Link>
        </div>
        {forumThreads.map((thread) => (
          <ForumThreadRow key={thread.id} thread={thread} />
        ))}
      </section>
    </SiteShell>
  );
}
