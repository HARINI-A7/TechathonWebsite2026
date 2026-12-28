import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, Music, SkipForward, Volume2, VolumeX, X } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { soundEngine } from '../utils/soundEngine';
import CrtRegisterButton from './CrtRegisterButton';

export default function Navbar({ onOpenRegister, onOpenGame }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [musicState, setMusicState] = useState(() => soundEngine.getState());
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    return soundEngine.subscribe(setMusicState);
  }, []);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#050507]/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ rotate: -8, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            className="relative flex h-10 w-10 items-center justify-center rounded-sm border border-white/45 bg-[#121218] p-1 shadow-[0_2px_10px_rgba(255,255,255,0.12)]"
          >
            <img
              src="/techathon-logo.png"
              alt="Techathon Logo"
              className="h-full w-full object-contain brightness-125 contrast-125 drop-shadow-[0_0_6px_rgba(255,255,255,0.35)]"
            />
          </motion.div>
          <span className="font-pixel text-sm sm:text-[15px] tracking-wider text-white drop-shadow-[0_2px_0_#2b0b00] transition-colors group-hover:text-[#ffd43b]">
            TECHATHON <span className="text-[#ff5a1f]">&apos;26</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
          {EVENT_CONFIG.navLinks.map((item, idx) => (
            <motion.a
              key={item.href}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + idx * 0.04, duration: 0.3 }}
              whileHover={{ y: -2 }}
              className="group relative py-1 font-mono-tech text-[11px] tracking-wider text-zinc-300 transition-colors hover:text-[#ff9500]"
            >
              <span className="text-[#ff4d00] mr-1">{item.num}</span>
              {item.label}
              <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-gradient-to-r from-[#ff4d00] to-[#ff9500] transition-all duration-200 group-hover:w-full" />
            </motion.a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          {/* Compact Music Icon Controls */}
          <div className="flex items-center rounded border border-white/15 bg-white/5 overflow-hidden">
            <button
              type="button"
              data-music-toggle="true"
              onClick={() => soundEngine.togglePlay()}
              className="flex items-center justify-center p-2 text-zinc-200 transition hover:bg-white/10 cursor-pointer"
              title={`${musicState.isPlaying ? 'Mute' : 'Play'} (${musicState.track.name})`}
              aria-label={musicState.isPlaying ? 'Mute music' : 'Play music'}
            >
              {musicState.isPlaying ? (
                <Volume2 size={14} className="text-[#22d3ee] animate-pulse" />
              ) : (
                <VolumeX size={14} className="text-zinc-400" />
              )}
            </button>
            <button
              type="button"
              onClick={() => soundEngine.nextTrack()}
              className="border-l border-white/10 p-2 text-zinc-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
              title={`Next track (${musicState.track.name})`}
              aria-label="Next music track"
            >
              <SkipForward size={13} />
            </button>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenGame}
            className="flex items-center gap-2 rounded border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono-tech text-[11px] font-semibold tracking-wider text-zinc-200 transition hover:border-white/30 hover:bg-white/10 cursor-pointer"
          >
            <span className="rounded-xs bg-[#ff9500] px-1.5 py-0.5 text-[10px] font-bold text-black">
              GAME
            </span>
            <span>PLAY</span>
          </motion.button>

          <CrtRegisterButton
            onClick={onOpenRegister}
            className="rounded-sm px-4 py-2.5 text-[10px] tracking-wider"
          >
            REGISTER NOW ▶
          </CrtRegisterButton>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            data-music-toggle="true"
            onClick={() => soundEngine.togglePlay()}
            className="rounded border border-white/15 p-2 text-zinc-200"
            aria-label="Toggle music"
          >
            <Music size={16} className={musicState.isPlaying ? 'text-[#22d3ee]' : 'text-zinc-400'} />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded border border-white/15 p-2 text-zinc-200 hover:border-[#ff4d00]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Accent Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#ff4d00] via-[#ff9500] to-[#22d3ee]"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#0b0908] px-4 py-4 space-y-3"
          >
            <div className="grid grid-cols-2 gap-2">
              {EVENT_CONFIG.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded border border-white/10 bg-white/5 px-3 py-2 font-mono-tech text-xs text-zinc-200 hover:border-[#ff4d00]"
                >
                  <span className="text-[#ff4d00] mr-1">{item.num}</span>
                  {item.label}
                </a>
              ))}
            </div>
            <div className="flex items-center justify-between rounded border border-white/10 bg-white/5 px-3 py-2">
              <span className="font-mono-tech text-xs text-zinc-300">
                {musicState.track.name}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  data-music-toggle="true"
                  onClick={() => soundEngine.togglePlay()}
                  className="rounded bg-white/10 px-2.5 py-1 font-mono-tech text-[11px] text-white"
                >
                  {musicState.isPlaying ? 'PAUSE' : 'PLAY'}
                </button>
                <button
                  type="button"
                  onClick={() => soundEngine.nextTrack()}
                  className="rounded bg-white/10 px-2.5 py-1 font-mono-tech text-[11px] text-[#22d3ee]"
                >
                  NEXT
                </button>
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenGame();
                }}
                className="flex-1 rounded border border-[#ff9500]/50 bg-[#ff9500]/10 py-2.5 font-mono-tech text-xs font-bold text-[#ff9500]"
              >
                GAME PLAY
              </button>
              <CrtRegisterButton
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRegister();
                }}
                className="flex-1 rounded py-2.5 text-[10px]"
              >
                REGISTER ▶
              </CrtRegisterButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
