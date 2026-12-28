import { motion } from 'motion/react';

export default function CrtRegisterButton({
  children,
  onClick,
  onPointerDown,
  className = '',
}) {
  return (
    <motion.button
      type="button"
      onPointerDown={onPointerDown}
      onClick={onClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      className={`crt-tv-btn group bg-[#ff4d00] font-pixel text-white transition-colors hover:bg-[#ff661a] cursor-pointer ${className}`}
    >
      {/* Rolling CRT Scanlines */}
      <span
        aria-hidden="true"
        className="crt-tv-scanlines pointer-events-none absolute inset-0 z-10"
      />

      {/* Sweeping CRT Refresh Beam */}
      <span
        aria-hidden="true"
        className="crt-tv-beam pointer-events-none absolute inset-x-0 top-0 h-3 z-10"
      />

      {/* Subtle Hover RGB Chromatic Static */}
      <span className="relative z-20 inline-block transition-transform duration-75 group-hover:translate-x-[0.5px]">
        {children}
      </span>
    </motion.button>
  );
}
