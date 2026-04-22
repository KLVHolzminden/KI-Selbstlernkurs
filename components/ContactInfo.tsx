type ContactInfoProps = {
  card?: boolean;
  className?: string;
};

export function ContactInfo({ card = false, className = "" }: ContactInfoProps) {
  if (card) {
    return (
      <div
        className={`rounded-[1.5rem] border border-white/70 bg-[var(--surface)] p-5 text-sm leading-6 text-[var(--muted)] shadow-[0_18px_45px_rgba(22,49,35,0.08)] backdrop-blur ${className}`.trim()}
      >
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
          Ansprechpartner
        </p>
        <p className="mt-3 font-medium text-[var(--text)]">Steve Sander</p>
        <a
          href="mailto:s.sander@ksbholzminden.de"
          className="mt-1 block transition hover:text-[var(--accent)]"
        >
          s.sander@ksbholzminden.de
        </a>
        <p className="mt-1">05531 3199</p>
      </div>
    );
  }

  return (
    <div className={`mt-12 text-sm leading-6 text-gray-500 ${className}`.trim()}>
      <hr className="my-8 border-gray-200" />
      <p>Ansprechpartner bei Fragen</p>
      <p>Steve Sander</p>
      <a href="mailto:s.sander@ksbholzminden.de" className="transition hover:text-[var(--accent)]">
        s.sander@ksbholzminden.de
      </a>
      <p>05531 3199</p>
    </div>
  );
}
