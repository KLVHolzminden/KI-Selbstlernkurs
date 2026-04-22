"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Card } from "@/components/Card";
import { ContactInfo } from "@/components/ContactInfo";
import { TaskBar } from "@/components/TaskBar";

const modules = [
  {
    key: "mail",
    title: "Mail schreiben",
    href: "/module/mail",
    description: "Fehlende Unterlagen freundlich, klar und zeitsparend anfordern.",
  },
  {
    key: "konzept",
    title: "Konzept strukturieren",
    href: "/module/konzept",
    description: "Unsortierte Ideen in eine brauchbare Struktur bringen.",
  },
  {
    key: "protokoll",
    title: "Protokoll zusammenfassen",
    href: "/module/protokoll",
    description: "Lange Besprechungsnotizen auf das Wesentliche reduzieren.",
  },
  {
    key: "text",
    title: "Text verbessern",
    href: "/module/text",
    description: "Texte klarer, kürzer und zielgruppengerechter formulieren.",
  },
  {
    key: "dokument",
    title: "Dokument erstellen",
    href: "/module/dokument",
    description: "Stichpunkte oder Informationen in ein fertiges Dokument überführen.",
  },
  {
    key: "entscheidung",
    title: "Entscheidungsgrundlage",
    href: "/module/entscheidung",
    description: "Informationen übersichtlich ordnen und eine fundierte Empfehlung vorbereiten.",
  },
  {
    key: "datenanalyse",
    title: "Datenanalyse",
    href: "/module/datenanalyse",
    description: "Zahlen und Daten auswerten, Muster erkennen und Hinweise ableiten.",
  },
  {
    key: "projekt",
    title: "Projektidee",
    href: "/module/projekt",
    description: "Erste Ideen in eine verständliche Projektstruktur überführen.",
  },
];

const roleRecommendations: Record<string, string[]> = {
  Sachbearbeitung: ["mail", "protokoll", "text"],
  Konzeptionell: ["konzept", "projekt", "dokument"],
  Strategisch: ["entscheidung", "datenanalyse", "konzept"],
};

export default function DashboardPage() {
  const [isDatenschutzUnlocked, setIsDatenschutzUnlocked] = useState(false);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [recommendedModules, setRecommendedModules] = useState<(typeof modules)[number][]>([]);

  useEffect(() => {
    const storedModules = window.localStorage.getItem("completedModules");
    const completedModules: string[] = storedModules ? JSON.parse(storedModules) : [];
    setIsDatenschutzUnlocked(completedModules.length > 0);
    setIsQuizCompleted(window.localStorage.getItem("datenschutzCompleted") === "true");

    const userRole = window.localStorage.getItem("userRole");
    const recommendedKeys = userRole ? roleRecommendations[userRole] : undefined;

    if (recommendedKeys) {
      setRecommendedModules(modules.filter((module) => recommendedKeys.includes(module.key)));
    }
  }, []);

  const recommendedKeys = new Set(recommendedModules.map((module) => module.key));
  const remainingModules = modules.filter((module) => !recommendedKeys.has(module.key));

  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <TaskBar currentStep={1} />

        <div className="max-w-2xl">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-5 py-3 text-sm font-medium text-[var(--text)] transition hover:bg-white"
          >
            Zur Startseite
          </Link>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Deine Lernmodule für den Arbeitsalltag
          </h1>
          <p className="mt-4 text-lg leading-8 text-[var(--muted)]">
            Jedes Modul startet mit einer konkreten Situation und endet mit einem Prompt, den du
            direkt verwenden kannst.
          </p>
        </div>

        {isDatenschutzUnlocked ? (
          <div className="mb-8 mt-6">
            <Link
              href="/datenschutz"
              className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white shadow-[0_18px_35px_rgba(47,111,82,0.20)] transition hover:-translate-y-0.5"
            >
              Weiter zum Thema Datenschutz
            </Link>
          </div>
        ) : null}

        <div className="mb-10 rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_12px_30px_rgba(22,49,35,0.06)] backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
            Nächstes Thema
          </p>
          <p className="mt-3 text-base leading-7 text-[var(--text)]">
            {isDatenschutzUnlocked
              ? "Du hast mindestens ein Modul abgeschlossen und kannst jetzt mit dem Thema Datenschutz weitermachen."
              : "Schließe mindestens ein Modul ab, um das nächste Thema Datenschutz freizuschalten."}
          </p>
          {isDatenschutzUnlocked ? (
            <Link
              href="/datenschutz"
              className="mt-4 inline-flex text-sm font-medium text-[var(--accent)] transition hover:text-[var(--text)]"
            >
              Jetzt zum Thema Datenschutz
            </Link>
          ) : null}
        </div>

        {recommendedModules.length > 0 ? (
          <section className="rounded-2xl bg-gray-100 p-6">
            <h2 className="mb-2 text-2xl font-semibold tracking-tight text-[var(--text)]">
              Empfohlen für dich
            </h2>
            <p className="mb-6 text-base leading-7 text-[var(--muted)]">
              Diese drei Module passen besonders gut zu deinem gewählten Arbeitskontext.
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recommendedModules.map((module) => (
                <div key={`recommended-${module.href}`} className="space-y-3">
                  <span className="inline-flex rounded bg-gray-200 px-2 py-1 text-xs text-[var(--muted)]">
                    Empfohlen
                  </span>
                  <Card
                    title={module.title}
                    description={module.description}
                    href={module.href}
                  />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <hr className="my-10 border-gray-200" />

        <section>
          <h2 className="mb-2 text-2xl font-semibold tracking-tight text-[var(--text)]">
            Alle Module
          </h2>
          <p className="mb-6 text-base leading-7 text-[var(--muted)]">
            Alle weiteren Lernmodule bleiben frei zugänglich und können in beliebiger Reihenfolge
            genutzt werden.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {remainingModules.map((module) => (
              <Card
                key={module.href}
                title={module.title}
                description={module.description}
                href={module.href}
              />
            ))}
          </div>
        </section>

        {isDatenschutzUnlocked ? (
          <section className="mt-10 rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_12px_30px_rgba(22,49,35,0.06)] backdrop-blur">
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
              Weitere Schritte
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/schritt3"
                className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-white px-5 py-3 text-sm font-medium text-[var(--text)] transition hover:bg-[#fcfcfa]"
              >
                Weiter zu Schritt 3: Gute Prompts
              </Link>
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white shadow-[0_18px_35px_rgba(47,111,82,0.20)] transition hover:-translate-y-0.5"
              >
                {isQuizCompleted ? "Abschluss erneut öffnen" : "Zum Abschluss: Quiz starten"}
              </Link>
            </div>
          </section>
        ) : null}

        <ContactInfo />
      </div>
    </main>
  );
}
