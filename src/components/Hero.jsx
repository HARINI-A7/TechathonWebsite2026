import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Building2, Clock, Gamepad2 } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { soundEngine } from '../utils/soundEngine';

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

function DraggableGlitchLetter({ char, gradientClass, phase }) {
  const [hoverGlitch, setHoverGlitch] = useState(false);

  function triggerGlitch() {
    setHoverGlitch(true);
    setTimeout(() => setHoverGlitch(false), 320);
  }

  const isGlitching = hoverGlitch || phase === 'glitch-out' || phase === 'glitch-in';
  const isVanished = phase === 'at-cursor';

  return (
    <motion.span
      drag
      dragMomentum={false}
      dragElastic={0}
      onHoverStart={triggerGlitch}
      onDragStart={() => {
        triggerGlitch();
        soundEngine.playBlip();
      }}
      onDragEnd={triggerGlitch}
      whileHover={{ scale: 1.08 }}
      whileDrag={{ scale: 1.15, zIndex: 40 }}
      animate={{
        opacity: isVanished ? 0 : 1,
        scale: isVanished ? 0.5 : 1,
      }}
      transition={{ duration: 0.16 }}
      className="relative inline-block cursor-grab active:cursor-grabbing select-none touch-none"
    >
      {/* Main Letter */}
      <span
        className={`relative z-10 inline-block ${gradientClass} ${
          isGlitching ? 'spider-glitch-main' : ''
        }`}
      >
        {char}
      </span>

      {/* Spider-Verse Sliced & Chromatic Distortion Layers */}
      {isGlitching && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 text-[#00f0ff] opacity-95 spider-slice-top"
          >
            {char}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 text-[#ff1e7a] opacity-95 spider-slice-mid"
          >
            {char}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 text-[#ffe600] opacity-90 spider-slice-bot"
          >
            {char}
          </span>
        </>
      )}
    </motion.span>
  );
}

export default function Hero({ mouse }) {
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeRemaining(EVENT_CONFIG.targetIsoDate)
  );
  const [hauntedIndex, setHauntedIndex] = useState(0);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'glitch-out' | 'at-cursor' | 'glitch-in'

  const topLetters = EVENT_CONFIG.heroTitleTop.split('');
  const bottomLetters = EVENT_CONFIG.heroTitleBottom.split('');

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(EVENT_CONFIG.targetIsoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // One-by-one sequential letter glitch -> vanish -> appear at cursor -> return
  useEffect(() => {
    let t1, t2, t3;
    const cycle = setInterval(() => {
      setPhase('glitch-out');
      t1 = setTimeout(() => setPhase('at-cursor'), 260);
      t2 = setTimeout(() => setPhase('glitch-in'), 1150);
      t3 = setTimeout(() => {
        setPhase('idle');
        setHauntedIndex((prev) => (prev + 1) % topLetters.length);
      }, 1450);
    }, 2800);

    return () => {
      clearInterval(cycle);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [topLetters.length]);

  const hauntedChar = topLetters[hauntedIndex];

  return (
    <section
      id="top"
      className="relative z-10 overflow-visible pt-7 pb-10 sm:pt-10 sm:pb-12"
    >
      {/* Glitching Letter Appearing at User's Cursor */}
      {phase === 'at-cursor' && mouse && (
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: [0.6, 1.15, 1], opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none fixed z-50 font-pixel text-4xl sm:text-5xl select-none"
          style={{
            left: mouse.x,
            top: mouse.y,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <span className="relative inline-block title-gradient-ember spider-glitch-main">
            {hauntedChar}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 text-[#00f0ff] opacity-95 spider-slice-top"
          >
            {hauntedChar}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 text-[#ff1e7a] opacity-95 spider-slice-mid"
          >
            {hauntedChar}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 text-[#ffe600] opacity-90 spider-slice-bot"
          >
            {hauntedChar}
          </span>
        </motion.div>
      )}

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

        {/* Interactive Draggable & Glitching Pixel Title */}
        <h1 className="font-pixel leading-[1.08] tracking-[0.06em] select-none">
          <span className="flex flex-wrap items-center justify-center text-[34px] sm:text-[64px] md:text-[76px]">
            {topLetters.map((char, i) => (
              <DraggableGlitchLetter
                key={`top-${i}`}
                char={char}
                gradientClass="title-gradient-ember"
                phase={i === hauntedIndex ? phase : 'idle'}
              />
            ))}
          </span>
          <span className="mt-2.5 sm:mt-3 flex flex-wrap items-center justify-center text-[28px] sm:text-[54px] md:text-[64px]">
            {bottomLetters.map((char, i) => (
              <DraggableGlitchLetter
                key={`bot-${i}`}
                char={char}
                gradientClass="title-gradient-gold"
                phase="idle"
              />
            ))}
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
