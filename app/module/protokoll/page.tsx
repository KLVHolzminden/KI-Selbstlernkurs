import { ModuleLayout } from "@/components/ModuleLayout";

export default function ProtokollModulePage() {
  return (
    <ModuleLayout
      moduleKey="protokoll"
      title="Protokoll zusammenfassen"
      situation="Eine Besprechung war lang und unübersichtlich, die wichtigsten Punkte müssen schnell greifbar sein."
      prompt="Fasse die folgenden Notizen in den wichtigsten Punkten zusammen. Hebe Entscheidungen, offene Aufgaben, Zuständigkeiten und Fristen in einer knappen Form hervor."
    >
      <div className="rounded-[1.5rem] bg-[var(--surface-strong)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
          Datenschutz beachten
        </p>
        <p className="mt-4 text-base leading-7 text-[var(--text)]">
          Protokolle enthalten oft personenbezogene oder sensible Inhalte. Entferne Namen,
          abstrahiere Inhalte und übernimm keine sensiblen Details in deinen Prompt.
        </p>
      </div>
    </ModuleLayout>
  );
}
