import { ModuleLayout } from "@/components/ModuleLayout";

export default function TextModulePage() {
  return (
    <ModuleLayout
      moduleKey="text"
      title="Text verbessern"
      situation="Du hast einen Text geschrieben, der unklar, zu lang oder nicht zielgruppengerecht ist."
      prompt={`Du arbeitest im organisierten Sport.

Überarbeite den folgenden Text.

Ziel:
- klare Struktur
- verständliche Sprache
- passende Tonalität

Rahmen:
- keine unnötigen Füllwörter
- kurze Sätze
- direkt nutzbar

Input:
[Text einfügen]`}
    />
  );
}
