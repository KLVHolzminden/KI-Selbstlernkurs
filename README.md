# KI im Arbeitsalltag

Eine minimal gehaltene Lernplattform für den praktischen Einsatz von KI im Arbeitsalltag.  
Das Projekt wurde mit Next.js App Router, TypeScript und Tailwind CSS umgesetzt.

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4

## Lokal starten

```bash
npm install
npm run dev
```

Danach ist die App unter [http://localhost:3000](http://localhost:3000) erreichbar.

## Production Build

```bash
npm run build
npm start
```

## Für GitHub vorbereiten

Diese Dateien und Ordner gehören ins Repository:

- `app/`
- `components/`
- `lib/`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `next.config.ts`
- `postcss.config.mjs`
- `next-env.d.ts`
- `.gitignore`
- `README.md`

Diese lokalen Build- und Abhängigkeitsordner sollen nicht hochgeladen werden:

- `node_modules/`
- `.next/`
- `.vercel/`

## Deployment auf Vercel

1. Repository zu GitHub hochladen.
2. In Vercel auf `Add New Project` gehen.
3. Das GitHub-Repository auswählen.
4. Vercel erkennt Next.js automatisch.
5. Build Command: `npm run build`
6. Framework: automatisch von Vercel setzen lassen
7. Deploy starten

Für dieses Projekt sind aktuell keine Umgebungsvariablen nötig.

## Projektstruktur

```text
app/
  page.tsx
  dashboard/page.tsx
  datenschutz/
  module/
  quiz/page.tsx
  schritt3/page.tsx
components/
  Card.tsx
  ContactInfo.tsx
  DatenschutzStepLayout.tsx
  ModuleLayout.tsx
  TaskBar.tsx
lib/
  learning-content.ts
```

## Hinweise

- Die Anwendung ist auf eine klare Darstellung auf Desktop und mobilen Geräten ausgelegt.
- Das Projekt nutzt nur lokale Logik ohne Backend.
- Inhalte wie Rollenauswahl, Lernfortschritt und Freischaltungen werden im Browser per `localStorage` gespeichert.
