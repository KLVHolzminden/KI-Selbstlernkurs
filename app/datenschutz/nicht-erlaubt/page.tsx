import { DatenschutzStepLayout } from "@/components/DatenschutzStepLayout";

export default function DatenschutzNichtErlaubtPage() {
  return (
    <DatenschutzStepLayout
      title="Was solltest du nicht eingeben?"
      intro="Sobald Personen erkennbar sind oder Inhalte vertraulich werden, ist Vorsicht wichtig."
      backHref="/datenschutz/erlaubt"
      nextHref="/datenschutz/umgang"
    >
      <section className="rounded-[1.5rem] border border-[var(--border)] bg-gray-100 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
        <ul className="grid gap-2 text-base leading-7 text-[var(--muted)]">
          <li>Namen von Personen</li>
          <li>Kontaktdaten</li>
          <li>Gesundheitsdaten</li>
          <li>interne Protokolle</li>
          <li>vertrauliche Vorgänge</li>
        </ul>
      </section>

      <section className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
        <h2 className="text-xl font-semibold text-[var(--text)]">Kurzcheck vor der Eingabe</h2>
        <div className="mt-4 grid gap-3">
          {[
            "Ist eine Person erkennbar?",
            "Ist der Inhalt vertraulich?",
            "Würde ich das öffentlich teilen?",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-white px-4 py-3"
            >
              <span className="flex h-5 w-5 rounded border border-[var(--border)] bg-[#fcfcfa]" />
              <span className="text-sm text-[var(--text)]">{item}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
          Wenn du unsicher bist: lieber weglassen oder anpassen.
        </p>
      </section>
    </DatenschutzStepLayout>
  );
}
