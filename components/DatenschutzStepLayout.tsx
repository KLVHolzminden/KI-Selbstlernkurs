import Link from "next/link";
import { ReactNode } from "react";
import { ContactInfo } from "@/components/ContactInfo";
import { TaskBar } from "@/components/TaskBar";

type DatenschutzStepLayoutProps = {
  title: string;
  intro: string;
  backHref: string;
  nextHref?: string;
  nextLabel?: string;
  children: ReactNode;
};

export function DatenschutzStepLayout({
  title,
  intro,
  backHref,
  nextHref,
  nextLabel = "Weiter",
  children,
}: DatenschutzStepLayoutProps) {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <TaskBar currentStep={2} />

        <Link
          href={backHref}
          className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-5 py-3 text-sm font-medium text-[var(--text)] transition hover:bg-white"
        >
          Zurück
        </Link>

        <div className="mt-6 rounded-[2rem] border border-white/70 bg-[var(--surface)] p-6 shadow-[0_24px_70px_rgba(22,49,35,0.10)] backdrop-blur sm:p-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
              Datenschutz
            </span>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--muted)]">{intro}</p>
          </div>

          <div className="mt-10 grid gap-6">{children}</div>

          <div className="mt-10 flex justify-end">
            {nextHref ? (
              <Link
                href={nextHref}
                className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white shadow-[0_18px_35px_rgba(47,111,82,0.20)] transition hover:-translate-y-0.5"
              >
                {nextLabel}
              </Link>
            ) : null}
          </div>

          <ContactInfo />
        </div>
      </div>
    </main>
  );
}
