import Link from "next/link";
import type { Resource } from "../data/types";

export function Crumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="flex flex-wrap items-center gap-2 text-sm text-zinc-500">
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-2">
          {i > 0 && <span className="text-zinc-700">/</span>}
          {item.href ? (
            <Link href={item.href} className="transition hover:text-lime-300">
              {item.label}
            </Link>
          ) : (
            <span className="text-zinc-300">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function Infobox({ title, rows }: { title: string; rows: [string, string][] }) {
  const visible = rows.filter(([, v]) => v && v !== "None listed" && v !== "Not recorded");
  return (
    <aside className="infobox">
      <div className="infobox-head">{title}</div>
      <dl>
        {visible.length > 0 ? (
          visible.map(([k, v]) => (
            <div key={k} className="infobox-row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))
        ) : (
          <div className="infobox-row">
            <dt>Note</dt>
            <dd>Details are being verified — nothing invented meanwhile.</dd>
          </div>
        )}
      </dl>
    </aside>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="h-sec">{title}</h2>
      {children}
    </section>
  );
}

export function Toc({ items }: { items: [string, string][] }) {
  return (
    <div className="toc">
      <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">On this page</p>
      {items.map(([id, label]) => (
        <a key={id} href={`#${id}`}>
          → {label}
        </a>
      ))}
    </div>
  );
}

export function ChipCloud({ items, hrefOf }: { items: string[]; hrefOf?: (item: string) => string | null }) {
  if (items.length === 0) return <p className="text-sm text-zinc-600">Nothing verified here yet.</p>;
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const href = hrefOf?.(item);
        return href ? (
          <Link key={item} href={href} className="chip !normal-case !tracking-normal text-zinc-200 transition hover:border-lime-300/60 hover:text-lime-300">
            {item}
          </Link>
        ) : (
          <span key={item} className="chip !normal-case !tracking-normal text-zinc-300">
            {item}
          </span>
        );
      })}
    </div>
  );
}

export function Sources({ resources }: { resources: Resource[] }) {
  return (
    <div className="space-y-3">
      {resources.map((r) => (
        <a
          key={r.url}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="arena-card block p-5"
        >
          <p className="font-bold">{r.title}</p>
          <p className="mt-1 text-sm text-zinc-500">{r.type} ↗</p>
        </a>
      ))}
      {resources.length === 0 && <p className="text-sm text-zinc-600">No sources listed yet.</p>}
    </div>
  );
}

export function QuizCta({ href }: { href: string }) {
  return (
    <div className="stat-band flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xl font-black">Know it? Prove it. ⚡</p>
        <p className="mt-1 text-sm text-zinc-400">Jump into the arena and turn this page into XP.</p>
      </div>
      <Link href={href} className="btn-arena btn-primary shrink-0 !py-3 text-sm">
        Quiz yourself →
      </Link>
    </div>
  );
}

export function NotFound({ what, backHref, backLabel }: { what: string; backHref: string; backLabel: string }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-white">
      <h1 className="text-4xl font-black">{what} not found</h1>
      <p className="mt-3 text-zinc-400">It may have been merged or renamed during verification.</p>
      <Link href={backHref} className="btn-arena btn-ghost mt-6 !py-2.5 text-sm">
        ← Back to {backLabel}
      </Link>
    </main>
  );
}
