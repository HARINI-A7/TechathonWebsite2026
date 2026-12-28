const PIXEL_STARS = [
  { top: '8%', left: '6%', size: 6, color: '#ff4d00', delay: '0s' },
  { top: '14%', left: '22%', size: 4, color: '#ff9500', delay: '0.7s' },
  { top: '6%', left: '60%', size: 6, color: '#ffb74d', delay: '1.2s' },
  { top: '18%', left: '84%', size: 5, color: '#ff4d00', delay: '0.4s' },
  { top: '34%', left: '12%', size: 4, color: '#ffffff', delay: '1.8s' },
  { top: '42%', left: '92%', size: 6, color: '#ff9500', delay: '0.9s' },
  { top: '58%', left: '5%', size: 5, color: '#ff4d00', delay: '1.5s' },
  { top: '66%', left: '78%', size: 4, color: '#ffb74d', delay: '0.3s' },
  { top: '78%', left: '18%', size: 6, color: '#ff4d00', delay: '1.1s' },
  { top: '84%', left: '88%', size: 5, color: '#ff9500', delay: '2.1s' },
  { top: '26%', left: '44%', size: 3, color: '#ffffff', delay: '1.4s' },
  { top: '52%', left: '34%', size: 4, color: '#ff9500', delay: '0.6s' },
  { top: '72%', left: '56%', size: 4, color: '#ffffff', delay: '1.9s' },
  { top: '91%', left: '42%', size: 5, color: '#ff4d00', delay: '0.8s' },
];

export default function ArcadeBackground({ mouse }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050507]">
      {/* Central cyber-ember horizon glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 35%, rgba(255, 77, 0, 0.14) 0%, rgba(255, 149, 0, 0.05) 45%, #050507 100%)',
        }}
      />

      {/* Mouse-reactive ember spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(480px circle at ${mouse.x}px ${mouse.y}px, rgba(255, 77, 0, 0.14), rgba(255, 149, 0, 0.04) 40%, transparent 72%)`,
        }}
      />

      {/* Subtle orange HUD grid */}
      <div className="arcade-grid-bg absolute inset-0 opacity-70" />

      {/* Circuit trace lines on left & right edges */}
      <svg
        className="absolute left-0 top-1/3 h-64 w-40 opacity-25"
        viewBox="0 0 160 240"
        fill="none"
      >
        <path
          d="M0 40H55L80 65H140M0 110H40L65 135H125M0 180H70L95 155H150"
          stroke="#ff4d00"
          strokeWidth="1.5"
        />
        <circle cx="140" cy="65" r="3" fill="#ff9500" />
        <circle cx="125" cy="135" r="3" fill="#ff4d00" />
        <circle cx="150" cy="155" r="3" fill="#ffb74d" />
      </svg>

      <svg
        className="absolute right-0 top-1/3 h-64 w-40 opacity-25 scale-x-[-1]"
        viewBox="0 0 160 240"
        fill="none"
      >
        <path
          d="M0 40H55L80 65H140M0 110H40L65 135H125M0 180H70L95 155H150"
          stroke="#ff4d00"
          strokeWidth="1.5"
        />
        <circle cx="140" cy="65" r="3" fill="#ff9500" />
        <circle cx="125" cy="135" r="3" fill="#ff4d00" />
        <circle cx="150" cy="155" r="3" fill="#ffb74d" />
      </svg>

      {/* Twinkling cyber pixel particles */}
      {PIXEL_STARS.map((star, idx) => (
        <span
          key={idx}
          className="absolute block"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            boxShadow: `0 0 8px ${star.color}`,
            animation: `twinkle 3.2s ease-in-out ${star.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}
