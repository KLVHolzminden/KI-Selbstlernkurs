import { DatenschutzStepLayout } from "@/components/DatenschutzStepLayout";

export default function DatenschutzErlaubtPage() {
  return (
    <DatenschutzStepLayout
      title="Was kannst du bedenkenlos eingeben?"
      intro="Unkritisch sind Inhalte, die keinen Rückschluss auf konkrete Personen oder vertrauliche Vorgänge zulassen."
      backHref="/datenschutz/start"
      nextHref="/datenschutz/nicht-erlaubt"
    >
      <section className="rounded-[1.5rem] border border-[var(--border)] bg-gray-100 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
        <ul className="grid gap-2 text-base leading-7 text-[var(--muted)]">
          <li>allgemeine Beschreibungen</li>
          <li>fiktive Beispiele</li>
          <li>anonymisierte Inhalte</li>
        </ul>
      </section>
    </DatenschutzStepLayout>
  );
}
