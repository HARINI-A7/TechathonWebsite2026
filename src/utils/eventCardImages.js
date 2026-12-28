function renderItemArtwork(id, accent) {
  switch (id) {
    case 'techno-quest':
      // Glowing Crystal Question / Logic Orb
      return `
        <circle cx="300" cy="285" r="95" fill="url(#orbGrad)" stroke="${accent}" stroke-width="2.5"/>
        <ellipse cx="300" cy="285" rx="135" ry="38" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.65" transform="rotate(-22 300 285)"/>
        <ellipse cx="300" cy="285" rx="135" ry="38" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-opacity="0.35" transform="rotate(28 300 285)"/>
        <path d="M276 258 C276 238 324 238 324 260 C324 276 300 282 300 298" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
        <circle cx="300" cy="322" r="7" fill="#ffffff"/>
      `;
    case 'blind-coding':
      // Sleek Dark Visor + Floating Bracket Relic
      return `
        <rect x="180" y="210" width="240" height="150" rx="14" fill="#090c14" stroke="${accent}" stroke-width="2.5"/>
        <path d="M202 250 L248 250 M202 278 L286 278 M202 306 L264 306 M202 334 L238 334" stroke="${accent}" stroke-width="4" stroke-linecap="round" stroke-opacity="0.55"/>
        <path d="M210 238 H390 L372 302 C360 318 330 318 318 300 L300 278 L282 300 C270 318 240 318 228 302 Z" fill="#05070c" stroke="#ffffff" stroke-width="2.5"/>
        <line x1="230" y1="264" x2="370" y2="264" stroke="${accent}" stroke-width="3" stroke-opacity="0.85"/>
      `;
    case 'pixel-perfect':
      // Prismatic Isometric UI Cube & Pen Cursor
      return `
        <polygon points="300,190 390,242 390,342 300,394 210,342 210,242" fill="#0a1320" stroke="${accent}" stroke-width="2.5"/>
        <path d="M300 190 V292 M300 292 L390 242 M300 292 L210 242 M300 292 V394" stroke="${accent}" stroke-width="2" stroke-opacity="0.75"/>
        <polygon points="300,224 354,255 300,286 246,255" fill="${accent}" fill-opacity="0.28" stroke="#ffffff" stroke-width="1.5"/>
        <circle cx="300" cy="190" r="6" fill="#ffffff"/>
        <circle cx="390" cy="242" r="5" fill="${accent}"/>
        <circle cx="210" cy="242" r="5" fill="${accent}"/>
      `;
    case 'bug-busters':
      // Digital Scanner Magnifier & Glitch Beetle Chip
      return `
        <rect x="235" y="218" width="130" height="130" rx="18" fill="#0a101a" stroke="${accent}" stroke-width="2.5"/>
        <path d="M265 283 H335 M300 248 V318" stroke="${accent}" stroke-width="3" stroke-opacity="0.7"/>
        <circle cx="300" cy="283" r="34" fill="#05080f" stroke="#ffffff" stroke-width="3"/>
        <ellipse cx="300" cy="283" rx="12" ry="18" fill="${accent}" fill-opacity="0.85"/>
        <line x1="325" y1="308" x2="385" y2="368" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
        <line x1="325" y1="308" x2="385" y2="368" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
      `;
    case 'fastest-fingers':
      // Glowing Mechanical Keycap + Lightning Bolt
      return `
        <polygon points="215,345 240,210 360,210 385,345" fill="#0c121e" stroke="${accent}" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="248" y="224" width="104" height="84" rx="12" fill="#131c2e" stroke="#ffffff" stroke-width="2"/>
        <polygon points="312,238 282,272 302,272 292,298 326,262 304,262" fill="${accent}"/>
      `;
    case 'ideathon':
      // Radiant Crystal Bulb Core
      return `
        <path d="M300 185 C245 185 215 225 215 268 C215 302 242 322 256 346 H344 C358 322 385 302 385 268 C385 225 355 185 300 185 Z" fill="#0d1624" stroke="${accent}" stroke-width="2.5"/>
        <path d="M276 268 L294 244 L306 276 L324 252" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="266" y="354" width="68" height="14" rx="6" fill="${accent}"/>
        <rect x="276" y="374" width="48" height="12" rx="6" fill="#ffffff" fill-opacity="0.75"/>
      `;
    case 'photography':
      // Holographic Camera Aperture Lens
      return `
        <circle cx="300" cy="285" r="98" fill="#140b18" stroke="${accent}" stroke-width="3"/>
        <circle cx="300" cy="285" r="76" fill="#09060c" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.4"/>
        <polygon points="300,224 352,254 352,316 300,346 248,316 248,254" fill="none" stroke="${accent}" stroke-width="3"/>
        <circle cx="300" cy="285" r="24" fill="${accent}" fill-opacity="0.35" stroke="#ffffff" stroke-width="2"/>
        <circle cx="292" cy="277" r="6" fill="#ffffff"/>
      `;
    case 'videography':
      // Neon Cinema Clapper & Film Reel
      return `
        <circle cx="285" cy="275" r="78" fill="#140b18" stroke="${accent}" stroke-width="3"/>
        <circle cx="285" cy="275" r="20" fill="#09060c" stroke="#ffffff" stroke-width="2"/>
        <circle cx="285" cy="224" r="14" fill="${accent}" fill-opacity="0.45"/>
        <circle cx="332" cy="298" r="14" fill="${accent}" fill-opacity="0.45"/>
        <circle cx="238" cy="298" r="14" fill="${accent}" fill-opacity="0.45"/>
        <polygon points="340,295 405,332 340,368" fill="${accent}" fill-opacity="0.85" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
      `;
    case 'logo-making':
      // Precision Vector Pen Nib & Bezier Curve
      return `
        <path d="M210 345 C235 215 365 215 390 345" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="8 6"/>
        <line x1="225" y1="225" x2="375" y2="225" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.5"/>
        <circle cx="225" cy="225" r="6" fill="#ffffff"/>
        <circle cx="375" cy="225" r="6" fill="#ffffff"/>
        <polygon points="300,205 344,305 322,360 278,360 256,305" fill="#160c1a" stroke="${accent}" stroke-width="3"/>
        <line x1="300" y1="205" x2="300" y2="288" stroke="#ffffff" stroke-width="2.5"/>
        <circle cx="300" cy="295" r="9" fill="${accent}"/>
      `;
    case 'meme-galaxy':
      // Cosmic Prism Star & Speech Bubble Artifact
      return `
        <path d="M210 225 H390 V335 H318 L280 375 V335 H210 Z" fill="#160c1a" stroke="${accent}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M250 264 L274 264 M326 264 L350 264" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
        <path d="M255 294 Q300 328 345 294" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
      `;
    case 'free-fire':
      // Blazing Tactical Supply Crate & Flame Crest
      return `
        <polygon points="300,192 385,235 385,335 300,378 215,335 215,235" fill="#1a1208" stroke="${accent}" stroke-width="3"/>
        <path d="M215 235 L300 278 L385 235 M300 278 V378" stroke="${accent}" stroke-width="2.5"/>
        <path d="M300 215 C322 242 328 265 300 282 C272 265 278 242 300 215 Z" fill="${accent}" stroke="#ffffff" stroke-width="1.5"/>
      `;
    case 'bgmi':
      // Golden Tactical Helmet & Crosshair Relic
      return `
        <circle cx="300" cy="285" r="96" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="12 8"/>
        <path d="M225 295 C225 230 260 205 300 205 C340 205 375 230 375 295 L360 350 H240 Z" fill="#171209" stroke="${accent}" stroke-width="3"/>
        <rect x="248" y="266" width="104" height="34" rx="8" fill="#070709" stroke="#ffffff" stroke-width="2"/>
        <line x1="300" y1="175" x2="300" y2="215" stroke="#ffffff" stroke-width="2.5"/>
        <line x1="300" y1="355" x2="300" y2="395" stroke="#ffffff" stroke-width="2.5"/>
      `;
    case 'mini-militia':
      // Dual Jetpack Thruster & Plasma Blaster Emblem
      return `
        <rect x="236" y="218" width="50" height="122" rx="18" fill="#161108" stroke="${accent}" stroke-width="3"/>
        <rect x="314" y="218" width="50" height="122" rx="18" fill="#161108" stroke="${accent}" stroke-width="3"/>
        <rect x="268" y="246" width="64" height="44" rx="8" fill="#0b0907" stroke="#ffffff" stroke-width="2"/>
        <polygon points="248,342 261,388 274,342" fill="${accent}"/>
        <polygon points="326,342 339,388 352,342" fill="${accent}"/>
      `;
    case 'online-chess':
      // Crystalline Knight Chess Piece on Holographic Board
      return `
        <ellipse cx="300" cy="364" rx="95" ry="20" fill="#141008" stroke="${accent}" stroke-width="2"/>
        <path d="M256 355 L268 292 L244 268 L266 218 L302 200 L338 225 L350 282 L334 355 Z" fill="#18130a" stroke="${accent}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="288" cy="238" r="5" fill="#ffffff"/>
        <line x1="250" y1="355" x2="350" y2="355" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      `;
    case 'rc-motorsports':
    default:
      // Carbon Turbo Wheel & Racing Apex Gate
      return `
        <circle cx="300" cy="285" r="94" fill="#140b08" stroke="${accent}" stroke-width="5"/>
        <circle cx="300" cy="285" r="62" fill="#090707" stroke="#ffffff" stroke-width="2"/>
        <circle cx="300" cy="285" r="20" fill="${accent}"/>
        <path d="M300 223 V347 M238 285 H362 M256 241 L344 329 M344 241 L256 329" stroke="${accent}" stroke-width="3" stroke-opacity="0.8"/>
      `;
  }
}

export function buildEventCardSrc(ev) {
  const accent = ev.color || '#ff4d00';
  const itemSvg = renderItemArtwork(ev.id, accent);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#11141d"/>
      <stop offset="50%" stop-color="#090a10"/>
      <stop offset="100%" stop-color="#140e18"/>
    </linearGradient>
    <radialGradient id="aura" cx="50%" cy="38%" r="45%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.34"/>
      <stop offset="60%" stop-color="${accent}" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="orbGrad" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.28"/>
      <stop offset="55%" stop-color="${accent}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#090c14" stop-opacity="0.95"/>
    </radialGradient>
  </defs>

  <rect width="600" height="800" fill="url(#bg)"/>
  <rect width="600" height="800" fill="url(#aura)"/>

  <!-- Subtle Holo Grid -->
  <path d="M0 160H600M0 320H600M0 480H600M0 640H600M150 0V800M300 0V800M450 0V800" stroke="#ffffff" stroke-opacity="0.04" stroke-width="1"/>

  <!-- Subtle Sparkle Stars -->
  <circle cx="110" cy="175" r="2.5" fill="#ffffff" fill-opacity="0.7"/>
  <circle cx="485" cy="195" r="3" fill="${accent}" fill-opacity="0.8"/>
  <circle cx="135" cy="410" r="2" fill="${accent}" fill-opacity="0.6"/>
  <circle cx="465" cy="395" r="2.5" fill="#ffffff" fill-opacity="0.6"/>
  <polygon points="460,130 464,140 474,144 464,148 460,158 456,148 446,144 456,140" fill="#ffffff" fill-opacity="0.55"/>
  <polygon points="130,330 133,337 140,340 133,343 130,350 127,343 120,340 127,337" fill="${accent}" fill-opacity="0.65"/>

  <!-- Center Holographic Pedestal Ring -->
  <ellipse cx="300" cy="418" rx="145" ry="22" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-opacity="0.3" stroke-width="1.5"/>

  <!-- Bespoke Event Item Illustration (No Characters) -->
  ${itemSvg}
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
