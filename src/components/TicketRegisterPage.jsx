import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, PartyPopper, Volume2, VolumeX } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { soundEngine } from '../utils/soundEngine';
import TearTicket from './TearTicket';

function FireExplosionCanvas({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const cx = w / 2;
    const cy = h / 2;

    const fireballs = Array.from({ length: 55 }, (_, i) => {
      const angle = (i / 55) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 4 + Math.random() * 18;
      return {
        x: cx + (Math.random() - 0.5) * 80,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 3,
        r: 45 + Math.random() * 110,
        grow: 3.5 + Math.random() * 4.5,
        life: 1,
        decay: 0.011 + Math.random() * 0.01,
      };
    });

    const embers = Array.from({ length: 160 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 6 + Math.random() * 26;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        size: 2 + Math.random() * 5,
        life: 1,
        decay: 0.008 + Math.random() * 0.012,
      };
    });

    let flash = 1;
    let rafId = null;

    function render() {
      ctx.clearRect(0, 0, w, h);

      if (flash > 0.01) {
        ctx.fillStyle = `rgba(255, 210, 120, ${flash * 0.85})`;
        ctx.fillRect(0, 0, w, h);
        flash *= 0.86;
      }

      ctx.globalCompositeOperation = 'lighter';
      let alive = false;

      for (const f of fireballs) {
        if (f.life <= 0) continue;
        alive = true;
        f.x += f.vx;
        f.y += f.vy;
        f.vx *= 0.96;
        f.vy *= 0.96;
        f.r += f.grow;
        f.life -= f.decay;

        const alpha = Math.max(0, f.life);
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        if (f.life > 0.65) {
          grad.addColorStop(0, `rgba(255, 255, 230, ${alpha})`);
          grad.addColorStop(0.35, `rgba(255, 190, 40, ${alpha * 0.9})`);
          grad.addColorStop(0.7, `rgba(255, 70, 0, ${alpha * 0.6})`);
          grad.addColorStop(1, 'rgba(180, 20, 0, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 120, 20, ${alpha * 0.85})`);
          grad.addColorStop(0.45, `rgba(210, 35, 0, ${alpha * 0.65})`);
          grad.addColorStop(0.8, `rgba(60, 15, 5, ${alpha * 0.35})`);
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const e of embers) {
        if (e.life <= 0) continue;
        alive = true;
        e.x += e.vx;
        e.y += e.vy;
        e.vy += 0.28;
        e.vx *= 0.98;
        e.life -= e.decay;

        ctx.fillStyle = `rgba(255, ${Math.floor(140 + e.life * 115)}, 30, ${Math.max(0, e.life)})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';

      if (alive || flash > 0.01) {
        rafId = requestAnimationFrame(render);
      }
    }

    render();
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50"
      aria-hidden="true"
    />
  );
}

export default function TicketRegisterPage({ initialEvent, onBack }) {
  const [accepted, setAccepted] = useState(false);
  const [torn, setTorn] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(() => soundEngine.getState().isPlaying);
  const [typedCount, setTypedCount] = useState(0);

  const [arenaId, eventName] = (initialEvent || '').split('::');
  const currentEventObj =
    EVENT_CONFIG.events.find(
      (ev) => ev.arena === arenaId && ev.title === eventName
    ) || EVENT_CONFIG.events[0];

  const battlePrompt = `A WILD ${currentEventObj.title.toUpperCase()} PASS APPEARED! ARE YOU READY TO REGISTER?`;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setAccepted(false);
    setTorn(false);
    setTypedCount(0);
    soundEngine.startExcitingTrack();
    const unsub = soundEngine.subscribe((s) => setMusicPlaying(s.isPlaying));
    return () => unsub();
  }, [initialEvent]);

  // Pokémon-battle typewriter animation
  useEffect(() => {
    if (accepted || torn) return;
    if (typedCount >= battlePrompt.length) return;
    const timer = setTimeout(() => {
      setTypedCount((c) => c + 1);
      if (typedCount % 2 === 0) soundEngine.playBlip();
    }, 36);
    return () => clearTimeout(timer);
  }, [typedCount, accepted, torn, battlePrompt]);

  const artwork = `/cards/${currentEventObj.id}.jpg?v=3`;

  function handleAccept() {
    soundEngine.playFlip();
    setAccepted(true);
  }

  function handleTear() {
    soundEngine.playTear();
    soundEngine.playGrandExplosion();
    setTorn(true);
    setTimeout(() => {
      soundEngine.startPeacefulTrack();
    }, 950);
  }

  return (
    <motion.div
      animate={
        torn
          ? {
              x: [0, -14, 14, -10, 10, -5, 5, 0],
              y: [0, 10, -10, 8, -8, 4, -4, 0],
            }
          : { x: 0, y: 0 }
      }
      transition={{ duration: 0.55 }}
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-10 overflow-hidden"
    >
      {/* Full-Screen Movie Fire Explosion */}
      <FireExplosionCanvas active={torn} />

      {/* Top-Left Styled Back & Top-Right Music Toggle */}
      <button
        type="button"
        onClick={onBack}
        className="absolute left-4 top-6 sm:left-8 z-50 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 font-mono-tech text-xs font-semibold text-white backdrop-blur-md transition hover:border-[#ff4d00] hover:bg-[#ff4d00]/20 cursor-pointer"
      >
        <ArrowLeft size={15} />
        BACK TO ARENA
      </button>

      <button
        type="button"
        data-music-toggle="true"
        onClick={() => soundEngine.togglePlay()}
        className="absolute right-4 top-6 sm:right-8 z-50 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono-tech text-[11px] text-zinc-300 transition hover:text-white cursor-pointer"
      >
        {musicPlaying ? (
          <Volume2 size={14} className="text-[#22d3ee] animate-pulse" />
        ) : (
          <VolumeX size={14} className="text-zinc-500" />
        )}
        <span>{musicPlaying ? 'MUSIC ON' : 'MUSIC OFF'}</span>
      </button>

      {/* Center Overlay with Transparent Black Gradient + Typewriter + YES Button */}
      <AnimatePresence>
        {!accepted && (
          <motion.div
            key="intro-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 text-center backdrop-blur-xs"
            style={{
              background:
                'radial-gradient(circle at center, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.72) 55%, rgba(0,0,0,0.92) 100%)',
            }}
          >
            <div className="max-w-3xl space-y-8">
              <h1 className="font-pixel text-xl sm:text-3xl md:text-4xl leading-relaxed tracking-wide text-white">
                {battlePrompt.slice(0, typedCount)}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.65, repeat: Infinity }}
                  className="inline-block ml-1.5 text-[#ff9500]"
                >
                  ▌
                </motion.span>
              </h1>

              {typedCount >= battlePrompt.length && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <button
                    type="button"
                    onClick={handleAccept}
                    className="rounded-sm bg-[#ff4d00] px-10 py-4 font-pixel text-sm sm:text-base tracking-wider text-white transition hover:bg-[#ff661a] hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    YES ▶
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Congratulation Message (Only shown after tearing) */}
      <AnimatePresence>
        {torn && (
          <motion.div
            key="congrats"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, type: 'spring', stiffness: 190, damping: 14 }}
            className="mb-10 flex flex-col items-center text-center max-w-3xl px-2"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-5 py-1.5 text-emerald-400 mb-4">
              <PartyPopper size={18} />
              <span className="font-mono-tech text-xs font-bold tracking-widest">
                VICTORY!
              </span>
            </div>

            <h2 className="font-pixel text-lg sm:text-3xl leading-relaxed text-white">
              You have successfully registered
            </h2>
            <p className="mt-3 font-mono-tech text-xs sm:text-base text-zinc-200">
              Your pass for <span className="font-bold text-[#ff9500]">{currentEventObj.title}</span> is locked in!
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Centered Large Exact TearTicket (Only thing visible after clicking YES) */}
      <TearTicket
        key={currentEventObj.id}
        image={artwork}
        imageAlt={currentEventObj.title}
        stub={
          <div className="flex h-full flex-col justify-between p-5 text-left">
            <div>
              <h3 className="text-base font-semibold tracking-tight text-[#f5f5f5]">
                Admit one
              </h3>
              <p className="mt-1 text-xs text-[#f5f5f5]/65">
                {currentEventObj.arenaLabel} · 12 Jan 2027
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#ff9500]/90 animate-pulse">
                <span>✂</span>
                <span>PULL TO TEAR ↘</span>
              </div>
              <span className="block font-mono text-xs text-[#f5f5f5]/50">
                No. 284619
              </span>
            </div>
          </div>
        }
        orientation="horizontal"
        scrim
        imageRadius={8}
        torn={torn}
        onTear={handleTear}
        width={640}
        height={350}
        stubSize={205}
        radius={16}
        holes={12}
        holeSize={6}
        notch={3}
        roughness={0}
        tearAngle={30}
        stretch={30}
        resistance={0.45}
        rotate={4}
        tilt
        tiltMax={9}
        tiltReach={260}
        parallax={6}
        perspective={1000}
        background="#1c1c1e"
        color="#f5f5f5"
        border
        borderWidth={1}
        recenter
      >
        <div className="flex h-full items-end p-6">
          <span className="text-2xl font-semibold tracking-tight text-[#f5f5f5]">
            {currentEventObj.title}
          </span>
        </div>
      </TearTicket>

      {/* Subtle Tear Intention Hint */}
      {accepted && !torn && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: [0.45, 0.9, 0.45], y: 0 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-7 font-mono-tech text-xs tracking-wider text-zinc-400 text-center"
        >
          ✂ Grab the right stub and pull to tear your ticket
        </motion.p>
      )}
    </motion.div>
  );
}
