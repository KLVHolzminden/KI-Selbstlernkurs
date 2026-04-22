export const promptElements = [
  {
    title: "Rolle",
    description: "Lege fest, aus welcher Perspektive der Prompt spricht.",
  },
  {
    title: "Aufgabe",
    description: "Beschreibe klar, was genau gemacht werden soll.",
  },
  {
    title: "Ziel",
    description: "Formuliere, welches Ergebnis erreicht werden soll.",
  },
  {
    title: "Rahmen",
    description: "Gib an, wie das Ergebnis aussehen oder aufgebaut sein soll.",
  },
  {
    title: "Input",
    description: "Nenne, welche Inhalte oder Informationen verwendet werden.",
  },
] as const;

export const masterPrompts: Record<string, string> = {
  mail: `Rolle:
Du bist Assistenz für Kommunikation im organisierten Sport.

Aufgabe:
Formuliere eine freundliche, klare und verbindliche E-Mail.

Ziel:
Die Nachricht soll verständlich sein, professionell wirken und eine klare Handlungsaufforderung enthalten.

Rahmen:
Nutze kurze Absätze, eine passende Tonalität, konkrete Formulierungen und einen direkt versendbaren Aufbau mit Betreff, Einstieg, Kernanliegen und Abschluss.

Input:
Thema der Mail: [Thema einfügen]
Zielgruppe: [Empfänger einfügen]
Anlass: [Anlass einfügen]
Was erreicht werden soll: [Ziel einfügen]
Wichtige Informationen oder Fristen: [Infos einfügen]`,
  konzept: `Rolle:
Du bist Assistenz für die Strukturierung von Konzepten im organisierten Sport.

Aufgabe:
Ordne unsortierte Ideen und Stichpunkte zu einem klar aufgebauten Konzept.

Ziel:
Es soll ein verständliches und direkt nutzbares Konzept mit rotem Faden entstehen.

Rahmen:
Strukturiere das Ergebnis in die Abschnitte Ausgangssituation, Ziel, Maßnahmen und Umsetzung und formuliere knapp, klar und praxisnah.

Input:
Thema des Konzepts: [Thema einfügen]
Stichpunkte oder Ideen: [Inhalte einfügen]
Rahmenbedingungen: [Rahmen einfügen]
Besondere Anforderungen: [Anforderungen einfügen]`,
  protokoll: `Rolle:
Du bist Assistenz für die strukturierte Aufbereitung von Besprechungsnotizen.

Aufgabe:
Fasse ein Protokoll übersichtlich und nachvollziehbar zusammen.

Ziel:
Die wichtigsten Inhalte sollen schnell erfassbar sein und als Arbeitsgrundlage dienen.

Rahmen:
Gliedere das Ergebnis in Themen, Entscheidungen und To-Dos und formuliere knapp, sachlich und übersichtlich.

Input:
Notizen oder Rohprotokoll: [Text einfügen]
Kontext der Sitzung: [Kontext einfügen]
Falls bekannt, Zuständigkeiten und Fristen: [Infos einfügen]`,
  text: `Rolle:
Du bist Assistenz für klare und verständliche Kommunikation.

Aufgabe:
Überarbeite einen vorhandenen Text sprachlich und strukturell.

Ziel:
Der Text soll verständlicher, klarer, zielgruppengerechter und direkt nutzbar werden.

Rahmen:
Optimiere Struktur, Verständlichkeit und Tonalität, vermeide unnötige Füllwörter und nutze kurze, gut lesbare Sätze.

Input:
Text: [Text einfügen]
Zielgruppe: [Zielgruppe einfügen]
Gewünschte Tonalität: [Tonalität einfügen]
Worauf besonders geachtet werden soll: [Hinweise einfügen]`,
  dokument: `Rolle:
Du bist Assistenz für die Erstellung klarer und direkt nutzbarer Dokumente.

Aufgabe:
Erstelle aus vorhandenen Informationen oder Stichpunkten ein fertiges Dokument.

Ziel:
Das Ergebnis soll strukturiert, verständlich formuliert und direkt einsetzbar sein.

Rahmen:
Baue das Dokument in Einleitung, Hauptteil und Fazit oder Ergebnis auf und formuliere sachlich, klar und vollständig.

Input:
Art des Dokuments: [Dokumenttyp einfügen]
Informationen oder Stichpunkte: [Inhalte einfügen]
Zielgruppe: [Zielgruppe einfügen]
Besondere Hinweise: [Hinweise einfügen]`,
  entscheidung: `Rolle:
Du bist Assistenz für die Erstellung von Entscheidungsgrundlagen.

Aufgabe:
Strukturiere vorliegende Informationen zu einer klaren Entscheidungsgrundlage.

Ziel:
Die Entscheidungsbasis soll übersichtlich, verständlich und entscheidungsorientiert sein.

Rahmen:
Gliedere das Ergebnis in Ausgangssituation, Ziel, Optionen, Bewertung und Empfehlung und formuliere kurz, präzise und nachvollziehbar.

Input:
Vorliegende Informationen: [Inhalte einfügen]
Ziel der Entscheidung: [Ziel einfügen]
Mögliche Optionen: [Optionen einfügen]
Wichtige Bewertungskriterien: [Kriterien einfügen]`,
  datenanalyse: `Rolle:
Du bist Assistenz für die Analyse von Zahlen und Daten im organisierten Sport.

Aufgabe:
Analysiere vorliegende Daten und leite die wichtigsten Erkenntnisse daraus ab.

Ziel:
Wichtige Muster, Entwicklungen und Hinweise für Entscheidungen sollen klar erkennbar werden.

Rahmen:
Formuliere die Auswertung verständlich und kompakt. Gliedere das Ergebnis in zentrale Aussagen, mögliche Entwicklungen und Hinweise für Entscheidungen.

Input:
Daten oder Zahlen: [Daten einfügen]
Kontext: [Kontext einfügen]
Worauf besonders geachtet werden soll: [Hinweise einfügen]`,
  projekt: `Rolle:
Du bist Assistenz für die Entwicklung und Strukturierung von Projektideen.

Aufgabe:
Entwickle aus ersten Stichpunkten eine klare und nachvollziehbare Projektidee.

Ziel:
Es soll ein logisch aufgebauter Vorschlag entstehen, der als Grundlage für die weitere Planung genutzt werden kann.

Rahmen:
Strukturiere das Ergebnis in Ausgangssituation, Zielgruppe, Ziel, Maßnahmen und Umsetzung und formuliere klar, praxisnah und geordnet.

Input:
Stichpunkte oder erste Ideen: [Inhalte einfügen]
Zielgruppe: [Zielgruppe einfügen]
Rahmenbedingungen: [Rahmen einfügen]
Besondere Anforderungen oder Chancen: [Hinweise einfügen]`,
};

export const moduleLabels: Record<string, string> = {
  mail: "Mail schreiben",
  konzept: "Konzept strukturieren",
  protokoll: "Protokoll zusammenfassen",
  text: "Text verbessern",
  dokument: "Dokument erstellen",
  entscheidung: "Entscheidungsgrundlage erstellen",
  datenanalyse: "Datenanalyse",
  projekt: "Projektidee entwickeln",
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
};

const foundationalQuestions: QuizQuestion[] = [
  {
    id: "core-1",
    question: "Was macht einen guten Prompt aus?",
    options: ["unklare Beschreibung", "klare Struktur und Ziel", "möglichst viele Fachbegriffe"],
    correctAnswer: "klare Struktur und Ziel",
  },
  {
    id: "core-2",
    question: "Welche Daten solltest du nicht eingeben?",
    options: ["allgemeine Beschreibung", "Teilnehmerliste mit Namen", "fiktives Beispiel"],
    correctAnswer: "Teilnehmerliste mit Namen",
  },
  {
    id: "core-3",
    question: "Was gehört zu einem guten Prompt?",
    options: ["Rolle und Ziel beschreiben", "nur Thema nennen", "möglichst wenig Informationen geben"],
    correctAnswer: "Rolle und Ziel beschreiben",
  },
];

const applicationQuestions: Record<string, QuizQuestion> = {
  mail: {
    id: "mail",
    question: "Was verbessert eine Mail am meisten?",
    options: [
      "klare Zielgruppe und Absicht nennen",
      "möglichst viele Details schreiben",
      "komplizierte Sprache",
    ],
    correctAnswer: "klare Zielgruppe und Absicht nennen",
  },
  protokoll: {
    id: "protokoll",
    question: "Was ist ein gutes Ergebnis bei Protokollen?",
    options: ["lange Texte", "klare Struktur mit To-Dos", "viele Namen nennen"],
    correctAnswer: "klare Struktur mit To-Dos",
  },
  text: {
    id: "text",
    question: "Was verbessert Texte am meisten?",
    options: ["kürzere, klare Sätze", "längere Sätze", "mehr Fachbegriffe"],
    correctAnswer: "kürzere, klare Sätze",
  },
  konzept: {
    id: "konzept",
    question: "Was hilft bei einem guten Konzept?",
    options: ["Struktur vorgeben", "nur Stichpunkte lassen", "unstrukturiert arbeiten"],
    correctAnswer: "Struktur vorgeben",
  },
  projekt: {
    id: "projekt",
    question: "Was ist wichtig bei Projektideen?",
    options: ["Zielgruppe definieren", "einfach starten ohne Ziel", "nur grobe Idee behalten"],
    correctAnswer: "Zielgruppe definieren",
  },
  dokument: {
    id: "dokument",
    question: "Was ist das Ziel eines guten Dokuments?",
    options: ["vollständige Struktur", "möglichst viele Details", "nur Stichpunkte"],
    correctAnswer: "vollständige Struktur",
  },
  datenanalyse: {
    id: "datenanalyse",
    question: "Was ist das Ziel einer Datenanalyse?",
    options: ["Muster erkennen", "Daten sammeln", "alles beschreiben"],
    correctAnswer: "Muster erkennen",
  },
  entscheidung: {
    id: "entscheidung",
    question: "Was gehört zu einer guten Entscheidungsgrundlage?",
    options: [
      "klare Bewertung und Empfehlung",
      "nur Informationen sammeln",
      "möglichst viele Details ohne Struktur",
    ],
    correctAnswer: "klare Bewertung und Empfehlung",
  },
};

const finalQuestions: QuizQuestion[] = [
  {
    id: "final-1",
    question: "Was ist im Zweifel die beste Entscheidung?",
    options: ["alles eingeben", "lieber weglassen", "ausprobieren"],
    correctAnswer: "lieber weglassen",
  },
  {
    id: "final-2",
    question: "Was ist das Ziel deiner Arbeit mit KI?",
    options: [
      "möglichst viel Text erzeugen",
      "bessere und klarere Ergebnisse erzielen",
      "Zeit füllen",
    ],
    correctAnswer: "bessere und klarere Ergebnisse erzielen",
  },
];

const rolePriorities: Record<string, string[]> = {
  Sachbearbeitung: ["mail", "protokoll", "text"],
  Konzeptionell: ["konzept", "projekt", "dokument"],
  Strategisch: ["entscheidung", "datenanalyse", "konzept"],
};

export function buildFinalQuizQuestions(
  completedModules: string[],
  userRole: string | null,
): QuizQuestion[] {
  const uniqueModules = Array.from(new Set(completedModules)).filter(
    (moduleKey) => applicationQuestions[moduleKey],
  );
  const prioritizedModules = rolePriorities[userRole ?? ""] ?? [];

  const orderedApplicationModules = [
    ...prioritizedModules.filter((moduleKey) => uniqueModules.includes(moduleKey)),
    ...uniqueModules.filter((moduleKey) => !prioritizedModules.includes(moduleKey)),
  ].slice(0, 2);

  const remainingSlots = 7 - foundationalQuestions.length - finalQuestions.length;
  const fallbackModules = uniqueModules.filter(
    (moduleKey) => !orderedApplicationModules.includes(moduleKey),
  );
  const applicationModules = [
    ...orderedApplicationModules,
    ...fallbackModules,
  ].slice(0, Math.max(0, Math.min(3, remainingSlots)));

  return [
    ...foundationalQuestions,
    ...applicationModules.map((moduleKey) => applicationQuestions[moduleKey]),
    ...finalQuestions,
  ];
}
