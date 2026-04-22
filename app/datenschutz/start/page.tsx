import { DatenschutzStepLayout } from "@/components/DatenschutzStepLayout";

export default function DatenschutzStartPage() {
  return (
    <DatenschutzStepLayout
      title="Warum ist Datenschutz hier wichtig?"
      intro="KI-Tools verarbeiten Eingaben extern, Inhalte können gespeichert werden und je nach Anbieter auch außerhalb der EU verarbeitet werden."
      backHref="/dashboard"
      nextHref="/datenschutz/erlaubt"
    >
      <section className="rounded-[1.5rem] border border-[var(--border)] bg-gray-100 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
        <h2 className="text-xl font-semibold text-[var(--text)]">Was viele unterschätzen</h2>
        <ul className="mt-4 grid gap-2 text-base leading-7 text-[var(--muted)]">
          <li>Eingaben können weiterverwendet werden.</li>
          <li>Inhalte sind nicht mehr vollständig kontrollierbar.</li>
          <li>Die Verantwortung liegt beim Nutzer.</li>
        </ul>
      </section>
    </DatenschutzStepLayout>
  );
}
