import { useRef, useState } from 'react';

const FEE_LABELS = {
  'logo-making': '₹30',
  'fastest-fingers': '₹20',
  'online-chess': '₹50',
  'mini-militia': '₹50',
  bgmi: '₹200 / SQUAD',
  'free-fire': '₹200 / SQUAD',
};

export default function TcgCardFront({ event }) {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 20, active: false });

  const feeLabel = FEE_LABELS[event.id] || '₹50';

  function handlePointerMove(e) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[20px] border border-zinc-800 bg-[#050507] p-5 text-left select-none transition-colors duration-300 hover:border-[#ff4d00]/60"
    >
      {/* Subtle ReactBits-inspired cursor spotlight (strictly Orange on Black) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgba(255, 77, 0, 0.14), transparent 75%)`,
        }}
      />

      {/* Crisp Corner Framing Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t-2 border-l-2 border-[#ff4d00]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t-2 border-r-2 border-zinc-700"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b-2 border-l-2 border-zinc-700"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b-2 border-r-2 border-[#ff4d00]/70"
      />

      {/* Top Row: Arena Tag + Fee Badge */}
      <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
        <span className="rounded-xs border border-zinc-700 bg-[#0c0b0e] px-2.5 py-1 font-pixel text-[8px] tracking-wider text-[#f5efe6] uppercase">
          {event.arenaLabel}
        </span>
        <span className="rounded-xs border border-[#ff4d00]/60 bg-[#0c0b0e] px-2.5 py-1 font-mono-tech text-[11px] font-bold tracking-wider text-[#ff9500] uppercase">
          {feeLabel}
        </span>
      </div>

      {/* Main Body: Title, Mode, Description & Rules Preview */}
      <div className="relative z-10 my-auto flex flex-col gap-3 py-4">
        <div>
          <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#ff4d00] uppercase">
            {event.mode}
          </span>
          <h3 className="mt-1 font-cyber text-2xl font-bold tracking-wide text-[#f5efe6] leading-tight">
            {event.title}
          </h3>
        </div>

        {/* Hairline Divider */}
        <div className="h-px w-full bg-gradient-to-r from-[#ff4d00]/60 via-zinc-700 to-transparent" />

        <p className="font-fun text-[13.5px] leading-relaxed text-zinc-400 whitespace-pre-line">
          {event.summary}
        </p>

        {/* Concise Rules Preview (Grey / Beige) */}
        {event.rules?.length > 0 && (
          <ul className="space-y-1.5 border-t border-zinc-800/80 pt-3">
            {event.rules.slice(0, 2).map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 font-mono-tech text-[11px] leading-snug text-zinc-400"
              >
                <span className="mt-0.5 text-[#ff4d00]">▸</span>
                <span className="line-clamp-2">{rule}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer: Platform + Flip CTA */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-t border-zinc-800 pt-3">
        <span className="font-mono-tech text-[10px] tracking-wider text-zinc-500 uppercase">
          {event.platform}
        </span>
        <span className="inline-flex items-center gap-1 rounded-xs bg-[#ff4d00] px-2.5 py-1 font-cyber text-[10px] font-bold tracking-wider uppercase text-[#050507] whitespace-nowrap">
          FLIP FOR RULES ↻
        </span>
      </div>
    </div>
  );
}
