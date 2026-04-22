import { ModuleLayout } from "@/components/ModuleLayout";

export default function KonzeptModulePage() {
  return (
    <ModuleLayout
      moduleKey="konzept"
      title="Konzept strukturieren"
      situation="Du hast viele Ideen, aber noch keine klare Struktur für ein tragfähiges Konzept."
      prompt="Strukturiere die folgenden Notizen zu einem klaren Konzept. Erstelle eine logische Gliederung mit Ziel, Zielgruppe, zentralen Maßnahmen, Zeitplan und nächsten Schritten."
    />
  );
}
