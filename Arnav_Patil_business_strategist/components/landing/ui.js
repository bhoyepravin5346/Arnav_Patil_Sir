export function Eyebrow({ children, dark = false }) {
  return (
    <span
      className={`inline-block text-balance rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider sm:text-xs ${
        dark ? 'border-white/15 bg-white/5 text-sun' : 'border-mango/25 bg-mango/10 text-[#8a4a00]'
      }`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, subtext, dark = false }) {
  return (
    <div className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={`mt-4 whitespace-pre-line text-balance text-[clamp(1.3rem,6.8vw,1.7rem)] font-extrabold leading-snug tracking-tight sm:text-4xl ${dark ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {subtext && (
        <p className={`mt-3 text-[15px] leading-7 sm:text-base ${dark ? 'text-white/65' : 'text-muted'}`}>{subtext}</p>
      )}
    </div>
  );
}
