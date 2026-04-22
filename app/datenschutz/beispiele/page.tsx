import { DatenschutzStepLayout } from "@/components/DatenschutzStepLayout";

const cases = [
  {
    title: "Mail verbessern",
    situation: "Du möchtest eine Mail an einen Verein klarer formulieren.",
    incorrect: "Max Mustermann vom Verein XY hat die Unterlagen nicht geschickt.",
    correct: "Eine Person aus einem Sportverein hat Unterlagen nicht eingereicht.",
    why: "Die zweite Formulierung macht keine konkrete Person oder Organisation direkt erkennbar.",
  },
  {
    title: "Protokoll zusammenfassen",
    situation: "Du möchtest ein Protokoll auf die wichtigsten Punkte reduzieren.",
    incorrect: "Trainer Müller hat gesagt, dass Lisa verletzt ist.",
    correct: "Eine Person hat berichtet, dass eine Sportlerin verletzt ist.",
    why: "So bleibt die Aussage nutzbar, ohne sensible Details einer Person offenzulegen.",
  },
  {
    title: "Projektidee formulieren",
    situation: "Du willst eine Projektidee aus einem Praxisbeispiel entwickeln.",
    incorrect: "Im Rehasport nehmen 15 Personen mit Rückenproblemen teil.",
    correct: "Im Rehasport nehmen mehrere Personen teil.",
    why: "Die abstrahierte Variante beschreibt den Kontext, ohne Gesundheitsbezug unnötig konkret zu machen.",
  },
];

export default function DatenschutzBeispielePage() {
  return (
    <DatenschutzStepLayout
      title="Praxisbeispiele"
      intro="Diese Beispiele zeigen direkt, was im Alltag problematisch ist und wie eine sichere Formulierung aussehen kann."
      backHref="/datenschutz/umgang"
      nextHref="/schritt3"
      nextLabel="Weiter zu Schritt 3"
    >
      {cases.map((item) => (
        <section
          key={item.title}
          className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
        >
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
              {item.title}
            </p>
            <h2 className="mt-3 text-xl font-semibold text-[var(--text)]">{item.situation}</h2>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#efc5c5] bg-[#fdf1f1] p-5">
              <p className="text-sm font-semibold text-[#9a3f3f]">So bitte nicht</p>
              <p className="mt-3 text-base leading-7 text-[var(--text)]">{item.incorrect}</p>
            </div>
            <div className="rounded-2xl border border-[#cfe7d4] bg-[#eef8f0] p-5">
              <p className="text-sm font-semibold text-[#2f6f52]">So ist es richtig</p>
              <p className="mt-3 text-base leading-7 text-[var(--text)]">{item.correct}</p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
            Warum ist das besser? {item.why}
          </p>
        </section>
      ))}
    </DatenschutzStepLayout>
  );
}
