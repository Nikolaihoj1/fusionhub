import Link from "next/link";
import { ReactNode } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/resources", label: "Resources" },
  { href: "/guides", label: "Guides" },
  { href: "/forum", label: "Forum" },
  { href: "/profile/camforge", label: "Profile" },
];

export function SiteShell({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="text-lg font-semibold">
            Fusion<span className="text-sky-400">Hub</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-10">
        {title ? <h1 className="text-3xl font-bold tracking-tight">{title}</h1> : null}
        {subtitle ? <p className="mt-2 text-slate-300">{subtitle}</p> : null}
        <div className={title ? "mt-8" : ""}>{children}</div>
      </main>
      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-400">
        Fusion community platform starter - tips, guides, templates, and post processors.
      </footer>
    </div>
  );
}
