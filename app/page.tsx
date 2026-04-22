"use client";

import { useRouter } from "next/navigation";
import { ContactInfo } from "@/components/ContactInfo";

const roles = ["Sachbearbeitung", "Konzeptionell", "Strategisch"];

export default function HomePage() {
  const router = useRouter();

  const handleRoleSelect = (role: string) => {
    window.localStorage.setItem("userRole", role);
    router.push("/dashboard");
  };

  const handleRestart = () => {
    window.localStorage.removeItem("userRole");
    window.localStorage.removeItem("completedModules");
    window.localStorage.removeItem("datenschutzCompleted");
    window.localStorage.removeItem("schritt3Visited");
    window.location.reload();
  };

  return (
    <main className="min-h-screen px-6 py-8 sm:px-10 lg:px-16 lg:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <section className="rounded-[2rem] border border-white/70 bg-[var(--surface)] p-8 shadow-[0_24px_80px_rgba(22,49,35,0.10)] backdrop-blur sm:p-10">
            <span className="inline-flex rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm text-[var(--muted)]">
              KI im Arbeitsalltag für Mitarbeitende im Sport
            </span>

            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
              Lernen durch echte Aufgaben statt durch Theorie.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              Diese Lernreise zeigt, wie KI im Arbeitsalltag sofort nützt: mit klaren
              Situationen, direkt einsetzbaren Prompts und einer einfachen, ruhigen Oberfläche.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                "Reale Situation verstehen",
                "Passenden Prompt übernehmen",
                "Direkt im Alltag anwenden",
              ].map((step, index) => (
                <div
                  key={step}
                  className="rounded-[1.5rem] border border-[var(--border)] bg-white p-5 shadow-[0_12px_30px_rgba(22,49,35,0.05)]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
                    0{index + 1}
                  </span>
                  <p className="mt-4 text-base leading-7 text-[var(--text)]">{step}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid gap-6">
            <ContactInfo card />

            <section className="rounded-[2rem] border border-white/70 bg-[var(--surface)] p-6 shadow-[0_24px_80px_rgba(22,49,35,0.10)] backdrop-blur sm:p-8">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                Einstieg
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text)]">
                Wähle deinen Arbeitskontext
              </h2>
              <p className="mt-3 text-base leading-7 text-[var(--muted)]">
                So passen die Empfehlungen im Dashboard besser zu deinem Arbeitsalltag.
              </p>

              <div className="mt-6 grid gap-3">
                {roles.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleRoleSelect(role)}
                    className="rounded-2xl border border-[var(--border)] bg-white px-4 py-4 text-left text-base font-medium text-[var(--text)] shadow-[0_10px_30px_rgba(22,49,35,0.05)] transition hover:-translate-y-0.5 hover:border-[var(--accent)]"
                  >
                    {role}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleRestart}
                className="mt-5 inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-5 py-3 text-sm font-medium text-[var(--text)] transition hover:bg-white"
              >
                Neu starten
              </button>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
