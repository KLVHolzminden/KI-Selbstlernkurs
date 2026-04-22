import Link from "next/link";

type CardProps = {
  title: string;
  description: string;
  href: string;
};

export function Card({ title, description, href }: CardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-[1.75rem] border border-white/70 bg-[var(--surface)] p-6 shadow-[0_22px_60px_rgba(22,49,35,0.08)] backdrop-blur transition hover:-translate-y-1 hover:bg-white"
    >
      <div className="flex h-full flex-col justify-between gap-8">
        <div>
          <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
            Modul
          </span>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[var(--text)]">{title}</h2>
          <p className="mt-4 text-base leading-7 text-[var(--muted)]">{description}</p>
        </div>
        <span className="text-sm font-medium text-[var(--text)] transition group-hover:text-[var(--accent)]">
          Modul öffnen
        </span>
      </div>
    </Link>
  );
}
