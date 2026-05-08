import { ForumThread, Guide, Resource } from "@/lib/mock-data";

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <h3 className="text-base font-semibold">{resource.title}</h3>
      <p className="mt-2 text-sm text-slate-300">{resource.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-300">
          {resource.type}
        </span>
        {resource.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>
      <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-700 bg-slate-950 p-3 text-xs text-slate-200">
        {resource.preview}
      </pre>
    </article>
  );
}

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <h3 className="text-base font-semibold">{guide.title}</h3>
      <p className="mt-2 text-sm text-slate-300">{guide.description}</p>
      <div className="mt-3 flex gap-2 text-xs">
        <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-slate-300">
          {guide.readTime}
        </span>
        <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-slate-300">
          {guide.level}
        </span>
      </div>
    </article>
  );
}

export function ForumThreadRow({ thread }: { thread: ForumThread }) {
  return (
    <article className="flex items-center justify-between gap-3 border-b border-slate-800 py-3">
      <div>
        <h3 className="text-sm font-semibold">{thread.title}</h3>
        <p className="text-xs text-slate-400">
          {thread.category} - by {thread.author}
        </p>
      </div>
      <p className="text-xs text-slate-400">{thread.replies} replies</p>
    </article>
  );
}
