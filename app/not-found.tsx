import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-3xl items-center justify-center">
        <div className="w-full rounded-[2rem] border border-white/70 bg-[var(--surface)] p-8 text-center shadow-[0_24px_70px_rgba(22,49,35,0.10)] backdrop-blur">
          <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
            Seite nicht gefunden
          </span>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
            Diese Seite gibt es hier nicht.
          </h1>
          <p className="mt-4 text-base leading-7 text-[var(--muted)]">
            Gehe zurück zur Startseite oder öffne die Lernmodule.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white shadow-[0_18px_35px_rgba(47,111,82,0.20)] transition hover:-translate-y-0.5"
            >
              Zur Startseite
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-6 py-3 text-sm font-medium text-[var(--text)] transition hover:bg-white"
            >
              Zum Dashboard
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
