"use client";

import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import { ContactInfo } from "@/components/ContactInfo";
import { TaskBar } from "@/components/TaskBar";

type ModuleLayoutProps = {
  title: string;
  situation: string;
  prompt: string;
  moduleKey: string;
  children?: ReactNode;
};

export function ModuleLayout({
  title,
  situation,
  prompt,
  moduleKey,
  children,
}: ModuleLayoutProps) {
  const [copied, setCopied] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isDatenschutzUnlocked, setIsDatenschutzUnlocked] = useState(false);

  useEffect(() => {
    const storedModules = window.localStorage.getItem("completedModules");
    const completedModules: string[] = storedModules ? JSON.parse(storedModules) : [];
    setIsCompleted(completedModules.includes(moduleKey));
    setIsDatenschutzUnlocked(completedModules.length > 0);
  }, [moduleKey]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleCompleteModule = () => {
    const storedModules = window.localStorage.getItem("completedModules");
    const completedModules: string[] = storedModules ? JSON.parse(storedModules) : [];
    const nextModules = completedModules.includes(moduleKey)
      ? completedModules
      : [...completedModules, moduleKey];

    window.localStorage.setItem("completedModules", JSON.stringify(nextModules));
    setIsCompleted(true);
    setIsDatenschutzUnlocked(nextModules.length > 0);
  };

  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <TaskBar currentStep={1} />

        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-5 py-3 text-sm font-medium text-[var(--text)] transition hover:bg-white"
        >
          Zurück zum Dashboard
        </Link>

        <div className="mt-6 rounded-[2rem] border border-white/70 bg-[var(--surface)] p-6 shadow-[0_24px_70px_rgba(22,49,35,0.10)] backdrop-blur sm:p-8">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
              Lernmodul
            </span>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
            <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
              Eine klare Ausgangslage, ein direkt nutzbarer Prompt.
            </p>
          </div>

          <section className="mt-10 grid gap-6">
            <div className="rounded-[1.5rem] border border-[#e8dfb5] bg-[var(--notice)] p-5">
              <p className="text-sm font-semibold text-[var(--text)]">Hinweis:</p>
              <p className="mt-2 text-sm leading-7 text-[var(--text)]">
                Bitte arbeite zunächst mit fiktiven oder anonymisierten Inhalten. Gib keine
                sensiblen personenbezogenen Daten ein. Diese Plattform dient dem Lernen, nicht der
                Verarbeitung realer Einzelfälle.
              </p>
            </div>

            <div className="rounded-[1.5rem] bg-[var(--surface-strong)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                Situation
              </p>
              <p className="mt-4 text-lg leading-8 text-[var(--text)]">{situation}</p>
            </div>

            {children}

            <div className="rounded-[1.5rem] bg-[var(--surface-strong)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                    Prompt
                  </p>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    Direkt kopieren und mit eigenen Inhalten ergänzen.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white shadow-[0_18px_35px_rgba(47,111,82,0.20)] transition hover:-translate-y-0.5"
                >
                  {copied ? "Kopiert" : "Prompt kopieren"}
                </button>
              </div>

              <textarea
                readOnly
                value={prompt}
                className="mt-6 min-h-48 w-full resize-none rounded-[1.25rem] border border-[var(--border)] bg-[#fcfcfa] px-5 py-4 text-base leading-7 text-[var(--text)] outline-none"
              />

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {isCompleted ? (
                  <span className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-5 py-3 text-sm font-medium text-[var(--text)]">
                    Modul erledigt
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleCompleteModule}
                    className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-medium text-[var(--text)] transition hover:bg-white"
                  >
                    Modul abschließen
                  </button>
                )}
                {isDatenschutzUnlocked ? (
                  <Link
                    href="/datenschutz"
                    className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white shadow-[0_18px_35px_rgba(47,111,82,0.20)] transition hover:-translate-y-0.5"
                  >
                    Weiter zum Thema Datenschutz
                  </Link>
                ) : null}
                {isDatenschutzUnlocked ? (
                  <Link
                    href="/schritt3"
                    className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-white px-5 py-3 text-sm font-medium text-[var(--text)] transition hover:bg-[#fcfcfa]"
                  >
                    Weiter zu Schritt 3: Gute Prompts erstellen
                  </Link>
                ) : null}
              </div>
            </div>
          </section>

          <ContactInfo />
        </div>
      </div>
    </main>
  );
}
