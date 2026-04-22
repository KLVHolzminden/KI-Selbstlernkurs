import { ModuleLayout } from "@/components/ModuleLayout";

export default function DatenanalyseModulePage() {
  return (
    <ModuleLayout
      moduleKey="datenanalyse"
      title="Datenanalyse"
      situation="Du hast Zahlen oder Daten und möchtest verstehen, was sie bedeuten."
      prompt={`Analysiere die folgenden Daten.

Ziel:
- wichtigste Erkenntnisse herausarbeiten
- Muster erkennen
- kurze Interpretation geben

Output:
- zentrale Aussagen
- mögliche Entwicklungen
- Hinweise für Entscheidungen

Input:
[Daten einfügen]`}
    />
  );
}
