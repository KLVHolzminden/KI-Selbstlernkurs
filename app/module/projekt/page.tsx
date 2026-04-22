import { ModuleLayout } from "@/components/ModuleLayout";

export default function ProjektModulePage() {
  return (
    <ModuleLayout
      moduleKey="projekt"
      title="Projektidee entwickeln"
      situation="Du hast erste Ideen für ein Projekt, aber noch keine klare Struktur."
      prompt={`Entwickle aus den folgenden Stichpunkten eine strukturierte Projektidee.

Struktur:
1. Ausgangssituation
2. Zielgruppe
3. Ziel
4. Maßnahmen
5. Umsetzung

Ziel:
- klar verständlich
- logisch aufgebaut
- direkt nutzbar

Input:
[Stichpunkte einfügen]`}
    />
  );
}
