import { Award, CheckCircle2, ShieldAlert, Trophy, X } from 'lucide-react';

export default function EventDetailsModal({ event, onClose, onRegister }) {
  if (!event) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
      <div className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-lg border-2 border-[#ff4d00]/80 bg-[#0c0908] p-6 shadow-[0_0_40px_rgba(255,77,0,0.3)]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded border border-white/15 p-1.5 text-zinc-400 hover:border-[#ff4d00] hover:text-white cursor-pointer"
          aria-label="Close rules modal"
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="pr-8">
          <div className="flex items-center gap-2">
            <span
              className="rounded-xs px-2.5 py-0.5 font-pixel text-[9px] text-black"
              style={{ backgroundColor: event.color }}
            >
              {event.arenaLabel}
            </span>
            <span className="font-mono-tech text-[11px] text-[#ff9500]">
              {event.mode} • {event.platform}
            </span>
          </div>

          <h3 className="mt-3 flex items-center gap-3 font-pixel text-base sm:text-lg text-white">
            <span className="text-2xl">{event.emoji}</span>
            <span>{event.title}</span>
          </h3>

          <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300">
            {event.summary}
          </p>
        </div>

        {/* Official Rules */}
        <div className="mt-5 rounded-md border border-[#ff4d00]/30 bg-[#050507] p-4">
          <h4 className="flex items-center gap-2 font-pixel text-[10px] text-[#ff4d00]">
            <ShieldAlert size={14} /> OFFICIAL RULES
          </h4>
          <ul className="mt-3 space-y-2">
            {event.rules.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 font-mono-tech text-xs text-zinc-200"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff9500]" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Judging Criteria (if any) */}
        {event.judging && (
          <div className="mt-4 rounded-md border border-[#ff9500]/30 bg-[#050507] p-4">
            <h4 className="flex items-center gap-2 font-pixel text-[10px] text-[#ff9500]">
              <Award size={14} /> JUDGING CRITERIA
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {event.judging.map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono-tech text-[11px] text-zinc-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Scoring System (if any — Free Fire, BGMI, Chess) */}
        {event.scoring && (
          <div className="mt-4 rounded-md border border-[#ffb74d]/35 bg-[#050507] p-4">
            <h4 className="flex items-center gap-2 font-pixel text-[10px] text-[#ffb74d]">
              <Trophy size={14} /> SCORING SYSTEM
            </h4>
            <div className="mt-2.5 space-y-1.5 font-mono-tech text-xs text-zinc-200">
              {event.scoring.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          </div>
        )}

        {/* Winner Condition */}
        {event.winner && (
          <div className="mt-4 rounded border border-white/10 bg-white/[0.03] px-4 py-3 font-mono-tech text-xs text-zinc-300">
            <span className="font-bold text-[#ff9500]">WINNER: </span>
            {event.winner}
          </div>
        )}

        {/* Action Footer */}
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onRegister(`${event.arena}::${event.title}`);
            }}
            className="flex-1 rounded-sm bg-[#ff4d00] py-3 font-pixel text-[10px] sm:text-xs text-white shadow-[0_0_20px_rgba(255,77,0,0.45)] transition hover:bg-[#ff661a] cursor-pointer"
          >
            REGISTER FOR {event.title.toUpperCase()} ▶
          </button>
        </div>
      </div>
    </div>
  );
}
