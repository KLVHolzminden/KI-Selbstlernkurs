import { ModuleLayout } from "@/components/ModuleLayout";

export default function MailModulePage() {
  return (
    <ModuleLayout
      moduleKey="mail"
      title="Mail schreiben"
      situation="Ein Sportverein hat erforderliche Unterlagen noch nicht eingereicht."
      prompt="Schreibe eine freundliche, aber klare E-Mail mit der Bitte um die fehlenden Unterlagen. Nenne die noch benötigten Dokumente, erkläre kurz, warum sie erforderlich sind, und bitte um Einreichung bis zu einem konkreten Termin."
    />
  );
}
