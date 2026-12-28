export default function TcgCardFront({ event }) {
  const accent = event.color || '#ff4d00';

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0c0d12] select-none">
      {/* Cropped Official Item Card Artwork (theme-toned for dark mode) */}
      <img
        src={`/cards/${event.id}.jpg?v=3`}
        alt={event.title}
        className="h-full w-full object-cover brightness-[0.88] contrast-[1.06] saturate-[1.08]"
      />

      {/* Subtle Dark Cyber Theme Tint & Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 42%, transparent 45%, rgba(5, 5, 7, 0.42) 100%), linear-gradient(180deg, rgba(255, 77, 0, 0.06) 0%, transparent 40%, rgba(5, 5, 7, 0.25) 100%)`,
        }}
      />

      {/* Subtle Holographic Rainbow Foil Sheen */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-color-dodge"
        style={{
          background:
            'linear-gradient(125deg, transparent 18%, rgba(34,211,238,0.45) 35%, rgba(255,77,0,0.35) 52%, rgba(251,191,36,0.4) 68%, transparent 84%)',
        }}
      />

      {/* Techathon Logo Corner Badge */}
      <div
        className="pointer-events-none absolute top-11 right-3 flex h-8 w-8 items-center justify-center rounded-md bg-[#050507]/85 p-1 border border-white/20 shadow-md"
        style={{ boxShadow: `0 2px 10px ${accent}33` }}
      >
        <img
          src="/techathon-logo.png"
          alt="Techathon"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Native Card-Styled "Flip for Rules" Highlight Pill */}
      <div className="pointer-events-none absolute bottom-[9px] left-1/2 -translate-x-1/2">
        <span
          className="inline-flex items-center gap-1 rounded px-2.5 py-[2px] font-cyber text-[10px] font-bold tracking-wider uppercase text-[#050507] shadow-xs whitespace-nowrap"
          style={{ backgroundColor: accent }}
        >
          FLIP FOR RULES ↻
        </span>
      </div>
    </div>
  );
}
