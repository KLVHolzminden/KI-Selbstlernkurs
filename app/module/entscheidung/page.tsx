import { ModuleLayout } from "@/components/ModuleLayout";

export default function EntscheidungModulePage() {
  return (
    <ModuleLayout
      moduleKey="entscheidung"
      title="Entscheidungsgrundlage erstellen"
      situation="Du musst eine Entscheidung vorbereiten und verschiedene Informationen übersichtlich darstellen."
      prompt={`Erstelle aus den folgenden Informationen eine Entscheidungsgrundlage.

Struktur:
1. Ausgangssituation
2. Ziel
3. Optionen
4. Bewertung
5. Empfehlung

Ziel:
- übersichtlich
- verständlich
- entscheidungsorientiert

Input:
[Informationen einfügen]`}
    />
  );
}
