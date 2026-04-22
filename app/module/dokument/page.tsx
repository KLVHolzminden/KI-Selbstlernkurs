import { ModuleLayout } from "@/components/ModuleLayout";

export default function DokumentModulePage() {
  return (
    <ModuleLayout
      moduleKey="dokument"
      title="Dokument erstellen"
      situation="Du hast Informationen oder Stichpunkte und musst daraus ein fertiges Dokument erstellen."
      prompt={`Du arbeitest im organisierten Sport.

Erstelle aus den folgenden Informationen ein fertiges Dokument.

Ziel:
- klar strukturiert
- verständlich formuliert
- direkt nutzbar

Struktur:
1. Einleitung
2. Hauptteil
3. Fazit / Ergebnis

Input:
[Informationen einfügen]`}
    />
  );
}
