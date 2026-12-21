export function LegalHero({ eyebrow, title, summary }) {
  return (
    <section className="border-b border-line bg-[radial-gradient(700px_280px_at_100%_0%,rgba(47,116,168,0.12),transparent_60%),linear-gradient(180deg,#eaf2f8_0%,#f6f9fc_100%)] pb-8 pt-12">
      <div className="container-site">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-1.5 font-display text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-tight tracking-tight text-navy">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-[1.05rem] text-muted">{summary}</p>
      </div>
    </section>
  );
}

export function LegalSection({ title, children }) {
  return (
    <section className="border-b border-line pb-8 last:border-0 last:pb-0">
      <h2 className="m-0 font-display text-xl font-bold text-navy">{title}</h2>
      <div className="mt-3 space-y-3 text-[0.98rem] leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}
