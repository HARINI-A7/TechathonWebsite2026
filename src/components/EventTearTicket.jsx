import { useMemo } from 'react';
import { buildEventCardSrc } from '../utils/eventCardImages';
import TearTicket from './TearTicket';

export default function EventTearTicket({
  event,
  onTear,
  torn,
  stubActionLabel = 'TEAR TO REGISTER ▶',
  attendeeLabel = '',
}) {
  const artwork = useMemo(() => buildEventCardSrc(event), [event]);
  const accent = event.color || '#ff4d00';

  return (
    <div className="flex flex-col items-center">
      <TearTicket
        key={event.id}
        image={artwork}
        imageAlt={event.title}
        orientation="horizontal"
        scrim
        width={440}
        height={210}
        stubSize={145}
        radius={14}
        imageRadius={8}
        holes={10}
        holeSize={6}
        rotate={-1.5}
        tilt
        tiltMax={8}
        parallax={6}
        background="#110d0b"
        stubBackground="#1a100b"
        color="#ffffff"
        border
        borderColor="rgba(255, 255, 255, 0.14)"
        borderWidth={1}
        torn={torn}
        onTear={onTear}
        ariaLabel={`Tear stub to register for ${event.title}`}
        stub={
          <div className="flex h-full flex-col items-center justify-between p-3 text-center">
            <span
              className="rounded-xs px-2 py-0.5 font-pixel text-[8px] text-black"
              style={{ backgroundColor: accent }}
            >
              {event.arenaLabel}
            </span>

            <div className="space-y-1">
              <div className="font-pixel text-[9px] leading-relaxed text-[#ff9500]">
                {stubActionLabel}
              </div>
              <div className="font-mono-tech text-[10px] text-zinc-400">
                12 JAN 2027
              </div>
            </div>

            <div className="w-full border-t border-dashed border-white/20 pt-2 font-mono-tech text-[9px] tracking-widest text-zinc-400">
              {event.mode.toUpperCase()}
            </div>
          </div>
        }
      >
        <div className="flex h-full flex-col justify-end p-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">{event.emoji}</span>
            <span className="font-pixel text-xs sm:text-sm text-white drop-shadow">
              {event.title}
            </span>
          </div>
          <p className="mt-1 font-mono-tech text-[10px] text-[#ffb74d]">
            {attendeeLabel || `${event.platform} • ${event.mode}`}
          </p>
        </div>
      </TearTicket>
    </div>
  );
}
