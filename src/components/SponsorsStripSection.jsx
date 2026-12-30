const SPONSOR_CATEGORIES = [
  { id: 'title-sponsor', category: 'TITLE SPONSOR', logoSrc: null },
  { id: 'powered-by', category: 'POWERED BY', logoSrc: null },
  { id: 'associate-sponsors', category: 'ASSOCIATE SPONSORS', logoSrc: null },
  { id: 'sports-partner', category: 'SPORTS PARTNER', logoSrc: null },
  { id: 'supported-by', category: 'SUPPORTED BY', logoSrc: null },
  { id: 'prize-partner', category: 'PRIZE PARTNER', logoSrc: null },
  { id: 'gifting-partner', category: 'GIFTING PARTNER', logoSrc: null },
];

export default function SponsorsStripSection() {
  return (
    <section id="sponsors" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6">
      {/* Section Header matching repository convention */}
      <div className="mb-10 text-center">
        <div className="mb-2 inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-widest text-[#ff9500]">
          <span>05</span>
          <span className="text-zinc-500">//</span>
          <span className="text-zinc-300">POWERING TECHATHON</span>
        </div>
        <h2 className="font-pixel text-xl sm:text-3xl tracking-wide text-white">
          SPONSORS &amp; PARTNERS
        </h2>
      </div>

      {/* Vertical Stacked Sponsor Strip */}
      <div className="relative mx-auto max-w-md border-y border-[#ff4d00]/50 bg-[#0c0b0e]/85 backdrop-blur-sm shadow-[0_0_32px_rgba(255,77,0,0.08)]">
        {/* Top & bottom subtle accent highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff9500]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#ff9500]/70 to-transparent"
        />

        <div className="flex flex-col divide-y divide-[#ff4d00]/25">
          {SPONSOR_CATEGORIES.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center justify-center gap-3 px-6 py-5 text-center"
            >
              <span className="font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-wider text-zinc-200 uppercase leading-snug">
                {item.category}
              </span>

              {item.logoSrc ? (
                <img
                  src={item.logoSrc}
                  alt={item.category}
                  className="h-10 w-auto max-w-[120px] object-contain"
                />
              ) : (
                <div className="flex h-11 w-full max-w-[130px] items-center justify-center rounded border border-dashed border-[#ff4d00]/35 bg-[#050507]/70 px-2">
                  <span className="font-pixel text-[8px] tracking-wider text-[#ff9500]/90">
                    YOUR LOGO
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Centered Closing Tagline */}
      <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4 text-center">
        <span
          aria-hidden="true"
          className="hidden sm:block h-px w-10 bg-gradient-to-r from-transparent to-[#ff4d00]/70"
        />
        <p className="font-mono-tech text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#ffb74d] uppercase">
          THANK YOU FOR YOUR VALUABLE SUPPORT
        </p>
        <span
          aria-hidden="true"
          className="hidden sm:block h-px w-10 bg-gradient-to-l from-transparent to-[#ff4d00]/70"
        />
      </div>
    </section>
  );
}
