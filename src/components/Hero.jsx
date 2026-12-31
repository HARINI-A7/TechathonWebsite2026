import { useEffect, useState } from 'react';
import { Award, Building2, Clock, Gamepad2 } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

function getTimeRemaining(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

function StatIcon({ icon }) {
  switch (icon) {
    case 'clock':
      return <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-[#ff4d00]" />;
    case 'award':
      return <Award className="h-4 w-4 sm:h-5 sm:w-5 text-[#ff9500]" />;
    case 'gamepad':
      return <Gamepad2 className="h-4 w-4 sm:h-5 sm:w-5 text-[#ffb74d]" />;
    case 'building':
    default:
      return <Building2 className="h-4 w-4 sm:h-5 sm:w-5 text-[#ff4d00]" />;
  }
}

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeRemaining(EVENT_CONFIG.targetIsoDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(EVENT_CONFIG.targetIsoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative z-10 overflow-visible pt-7 pb-10 sm:pt-10 sm:pb-12"
    >
      {/* Center Hero Stack — Exact Proportions */}
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center">
        {/* Level Line */}
        <div className="mb-6 sm:mb-7 inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          <span className="text-[#ff9500] text-xs">★</span>
          <span className="font-pixel text-[9px] sm:text-[10px] text-[#ff4d00]">
            {EVENT_CONFIG.levelTag}
          </span>
          <span className="text-zinc-500">/</span>
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-wider text-zinc-200">
            {EVENT_CONFIG.dateLabel} • {EVENT_CONFIG.durationLabel}
          </span>
        </div>

        {/* Clean Crisp Pixel Title (No Glitch) */}
        <h1 className="font-pixel leading-[1.12] tracking-[0.06em] select-none">
          <span className="block text-[34px] sm:text-[64px] md:text-[76px] text-[#f5efe6] drop-shadow-[0_4px_0_#1a0a00]">
            TECHATHON
          </span>
          <span className="mt-3 sm:mt-4 block text-[18px] sm:text-[32px] md:text-[38px] tracking-[0.14em] text-[#ff4d00] drop-shadow-[0_3px_0_#1a0a00]">
            IGNITE THE ARENA
          </span>
        </h1>

        {/* Tagline */}
        <p className="mt-5 sm:mt-6 max-w-2xl font-mono-tech text-[11px] sm:text-[13px] tracking-[0.14em] text-zinc-200 uppercase">
          {EVENT_CONFIG.tagline}
        </p>

        {/* Highlight line */}
        <p className="mt-2 font-mono-tech text-[11px] sm:text-[13px] tracking-[0.12em] uppercase">
          <span className="font-bold text-[#ff9500]">
            {EVENT_CONFIG.subHighlight.left}
          </span>{' '}
          <span className="text-zinc-300">{EVENT_CONFIG.subHighlight.middle}</span>{' '}
          <span className="font-bold text-[#ff4d00]">
            {EVENT_CONFIG.subHighlight.right}
          </span>
        </p>

        {/* 4 Open Stats */}
        <div className="mt-7 sm:mt-8 grid w-full max-w-[780px] grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-4 border-y border-white/10 py-4">
          {EVENT_CONFIG.stats.map((stat) => (
            <div
              key={stat.id}
              className="flex items-center justify-center gap-2.5 text-left"
            >
              <StatIcon icon={stat.icon} />
              <div className="min-w-0">
                <div className="font-pixel text-[11px] sm:text-[13px] text-white truncate">
                  {stat.value}
                </div>
                <div className="mt-1 font-mono-tech text-[9px] sm:text-[10px] tracking-wider text-zinc-400 truncate">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Open Countdown */}
        <div className="mt-6 w-full max-w-[500px]">
          <div className="mb-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 font-mono-tech text-[10px] sm:text-[11px] tracking-widest text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-[#ff4d00] animate-pulse" />
            <span>TECHATHON LAUNCH COUNTDOWN</span>
            <span className="text-[#ff9500]">[SYSTEM ONLINE]</span>
          </div>

          <div className="grid grid-cols-4 gap-3 sm:gap-5">
            {[
              { label: 'DAYS', value: timeLeft.days },
              { label: 'HOURS', value: timeLeft.hours },
              { label: 'MINS', value: timeLeft.minutes },
              { label: 'SECS', value: timeLeft.seconds },
            ].map((unit) => (
              <div key={unit.label} className="pb-2 border-b border-white/15">
                <div className="font-pixel text-lg sm:text-[26px] text-white">
                  {unit.value}
                </div>
                <div className="mt-1 font-mono-tech text-[9px] sm:text-[10px] tracking-widest text-zinc-400">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
