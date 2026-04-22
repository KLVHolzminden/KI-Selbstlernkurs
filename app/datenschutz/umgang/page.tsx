import { DatenschutzStepLayout } from "@/components/DatenschutzStepLayout";

const rules = [
  {
    title: "1. Anonymisieren",
    text: "Namen ersetzen, zum Beispiel durch „Person A“.",
  },
  {
    title: "2. Abstrahieren",
    text: "Details vereinfachen und auf das Wesentliche reduzieren.",
  },
  {
    title: "3. Reduzieren",
    text: "Nur notwendige Inhalte verwenden, nicht den ganzen Fall.",
  },
];

export default function DatenschutzUmgangPage() {
  return (
    <DatenschutzStepLayout
      title="Wie gehst du damit im Alltag um?"
      intro="Mit wenigen klaren Regeln lässt sich der Umgang mit KI-Tools sicherer und alltagstauglich machen."
      backHref="/datenschutz/nicht-erlaubt"
      nextHref="/datenschutz/beispiele"
      nextLabel="Weiter zu Beispielen"
    >
      <section className="grid gap-4">
        {rules.map((rule) => (
          <div
            key={rule.title}
            className="rounded-[1.5rem] border border-[var(--border)] bg-gray-100 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
          >
            <h2 className="text-xl font-semibold text-[var(--text)]">{rule.title}</h2>
            <p className="mt-3 text-base leading-7 text-[var(--muted)]">{rule.text}</p>
          </div>
        ))}
      </section>

      <section className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
        <h2 className="text-xl font-semibold text-[var(--text)]">
          Wenn du regelmäßig mit sensiblen Daten arbeitest
        </h2>
        <ul className="mt-4 grid gap-2 text-base leading-7 text-[var(--muted)]">
          <li>prüfe KI-Tools mit EU-Hosting</li>
          <li>nutze gegebenenfalls interne Lösungen</li>
          <li>stimme dich im Team oder mit Verantwortlichen ab</li>
        </ul>
      </section>
    </DatenschutzStepLayout>
  );
}
