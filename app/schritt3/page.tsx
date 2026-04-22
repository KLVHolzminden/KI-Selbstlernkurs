"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ContactInfo } from "@/components/ContactInfo";
import { TaskBar } from "@/components/TaskBar";
import { masterPrompts, moduleLabels, promptElements } from "@/lib/learning-content";

export default function SchrittDreiPage() {
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);
  const [completedModules, setCompletedModules] = useState<string[]>([]);

  useEffect(() => {
    window.localStorage.setItem("schritt3Visited", "true");

    const storedModules = window.localStorage.getItem("completedModules");
    const parsedModules: string[] = storedModules ? JSON.parse(storedModules) : [];
    setCompletedModules(parsedModules);
  }, []);

  const visibleModules = useMemo(() => {
    if (completedModules.length > 0) {
      return completedModules.filter((moduleKey) => masterPrompts[moduleKey]);
    }

    return Object.keys(masterPrompts);
  }, [completedModules]);

  const handleCopy = async (moduleKey: string) => {
    await navigator.clipboard.writeText(masterPrompts[moduleKey]);
    setCopiedPrompt(moduleKey);
    window.setTimeout(() => setCopiedPrompt(null), 2000);
  };

  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <TaskBar currentStep={3} />

        <Link
          href="/datenschutz"
          className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-5 py-3 text-sm font-medium text-[var(--text)] transition hover:bg-white"
        >
          Zurück zum Datenschutz
        </Link>

        <div className="mt-6 rounded-[2rem] border border-white/70 bg-[var(--surface)] p-6 shadow-[0_24px_70px_rgba(22,49,35,0.10)] backdrop-blur sm:p-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
              Gute Prompts
            </span>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Wie sieht ein guter Prompt aus?
            </h1>
            <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
              Ein guter Prompt ist klar, strukturiert und führt zu besseren Ergebnissen.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {promptElements.map((element) => (
              <div
                key={element.title}
                className="rounded-2xl border border-[var(--border)] bg-[#fcfcfa] p-5"
              >
                <p className="text-sm font-semibold text-[var(--text)]">{element.title}</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {element.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6">
            {visibleModules.map((moduleKey) => (
              <section
                key={moduleKey}
                className="rounded-[1.5rem] bg-[var(--surface-strong)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                      Beispiel für einen gut aufgebauten Prompt
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)]">
                      {moduleLabels[moduleKey]}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(moduleKey)}
                    className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white shadow-[0_18px_35px_rgba(47,111,82,0.20)] transition hover:-translate-y-0.5"
                  >
                    {copiedPrompt === moduleKey ? "Kopiert" : "Prompt kopieren"}
                  </button>
                </div>

                <textarea
                  readOnly
                  value={masterPrompts[moduleKey]}
                  className="mt-6 min-h-64 w-full resize-none rounded-[1.25rem] border border-[var(--border)] bg-[#fcfcfa] px-5 py-4 text-base leading-7 text-[var(--text)] outline-none"
                />
              </section>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white shadow-[0_18px_35px_rgba(47,111,82,0.20)] transition hover:-translate-y-0.5"
            >
              Zum Abschluss: Quiz starten
            </Link>
          </div>

          <ContactInfo />
        </div>
      </div>
    </main>
  );
}
