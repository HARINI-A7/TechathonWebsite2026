import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play, RotateCcw } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

const GAME_W = 520;
const GAME_H = 380;

export default function ArcadeGameSection() {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'playing' | 'gameover'
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [shieldActive, setShieldActive] = useState(false);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('techathon_arena_high');
    return saved ? Number(saved) : 0;
  });

  const keysRef = useRef({ left: false, right: false });
  const stateRef = useRef({
    playerX: GAME_W / 2,
    score: 0,
    lives: 3,
    shieldUntil: 0,
    entities: [],
    particles: [],
    stars: Array.from({ length: 42 }, () => ({
      x: Math.random() * GAME_W,
      y: Math.random() * GAME_H,
      speed: 0.6 + Math.random() * 1.4,
      color: ['#ffffff', '#22d3ee', '#ff4d00', '#ffd43b', '#f472b6'][
        Math.floor(Math.random() * 5)
      ],
    })),
    lastSpawn: 0,
  });

  function startGame() {
    stateRef.current = {
      ...stateRef.current,
      playerX: GAME_W / 2,
      score: 0,
      lives: 3,
      shieldUntil: 0,
      entities: [],
      particles: [],
      lastSpawn: performance.now(),
    };
    setScore(0);
    setLives(3);
    setShieldActive(false);
    setStatus('playing');
  }

  useEffect(() => {
    function onKeyDown(e) {
      if (status !== 'playing') return;
      if (e.key === 'Escape') {
        e.preventDefault();
        keysRef.current.left = false;
        keysRef.current.right = false;
        setStatus('idle');
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        keysRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        keysRef.current.right = true;
      }
    }
    function onKeyUp(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        keysRef.current.left = false;
        keysRef.current.right = false;
        setStatus('idle');
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      }
    }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [status]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = null;

    function spawnParticles(x, y, color, count = 12) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 1.5 + Math.random() * 4;
        stateRef.current.particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          color,
        });
      }
    }

    function drawGhost(x, y, px) {
      // Pink Pac-Man Ghost whose eyes look at the player
      ctx.fillStyle = '#ff1e7a';
      ctx.beginPath();
      ctx.arc(x, y - 3, 13, Math.PI, 0);
      ctx.lineTo(x + 13, y + 11);
      ctx.lineTo(x + 6, y + 7);
      ctx.lineTo(x, y + 11);
      ctx.lineTo(x - 6, y + 7);
      ctx.lineTo(x - 13, y + 11);
      ctx.closePath();
      ctx.fill();

      const lookX = Math.max(-2, Math.min(2, (px - x) / 40));
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x - 4.5, y - 3, 3.8, 0, Math.PI * 2);
      ctx.arc(x + 4.5, y - 3, 3.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.arc(x - 4.5 + lookX, y - 2.5, 2, 0, Math.PI * 2);
      ctx.arc(x + 4.5 + lookX, y - 2.5, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawBug(x, y) {
      // Glitch Cyber Bug
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(x - 9, y - 7, 18, 14);
      ctx.strokeStyle = '#ff4d00';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 13, y - 4);
      ctx.lineTo(x + 13, y - 4);
      ctx.moveTo(x - 13, y + 4);
      ctx.lineTo(x + 13, y + 4);
      ctx.stroke();
    }

    function drawStar(x, y) {
      // Golden Mario Star
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 14 : 6.5;
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const sx = x + Math.cos(a) * r;
        const sy = y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(x - 4, y - 3, 2.5, 5);
      ctx.fillRect(x + 1.5, y - 3, 2.5, 5);
    }

    function drawQBlock(x, y) {
      // '?' Mystery Block
      ctx.fillStyle = '#d97706';
      ctx.fillRect(x - 12, y - 12, 24, 24);
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 12, y - 12, 24, 24);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('?', x, y + 1);
    }

    function drawCoin(x, y) {
      ctx.fillStyle = '#ffd43b';
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    function drawPlayer(x, y, shielded) {
      if (shielded) {
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(x, y, 24, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Techathon Hex Cube Pilot
      ctx.fillStyle = '#110d0b';
      ctx.strokeStyle = '#ff4d00';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        const hx = x + Math.cos(a) * 16;
        const hy = y + Math.sin(a) * 16;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TH', x, y + 1);
    }

    function loop(now) {
      const st = stateRef.current;

      // Background
      ctx.fillStyle = '#050507';
      ctx.fillRect(0, 0, GAME_W, GAME_H);

      // Scrolling space stars
      for (const s of st.stars) {
        s.y += s.speed;
        if (s.y > GAME_H) {
          s.y = 0;
          s.x = Math.random() * GAME_W;
        }
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x, s.y, 2, 2);
      }

      const shielded = now < st.shieldUntil;

      if (status === 'playing') {
        if (keysRef.current.left) st.playerX -= 5.8;
        if (keysRef.current.right) st.playerX += 5.8;
        st.playerX = Math.max(22, Math.min(GAME_W - 22, st.playerX));

        // Spawn entities
        if (now - st.lastSpawn > 520) {
          st.lastSpawn = now;
          const r = Math.random();
          let kind = 'coin';
          if (r < 0.3) kind = 'ghost';
          else if (r < 0.45) kind = 'bug';
          else if (r < 0.56) kind = 'qblock';
          else if (r < 0.63) kind = 'star';

          st.entities.push({
            kind,
            x: 24 + Math.random() * (GAME_W - 48),
            y: -20,
            vy: 2.6 + Math.min(3.5, st.score / 250) + Math.random() * 1.4,
            phase: Math.random() * Math.PI * 2,
          });
        }

        const playerY = GAME_H - 36;
        const nextEntities = [];

        for (const ent of st.entities) {
          ent.y += ent.vy;
          if (ent.kind === 'bug') {
            ent.x += Math.sin(ent.y * 0.06 + ent.phase) * 2.2;
          }

          const dist = Math.hypot(ent.x - st.playerX, ent.y - playerY);
          if (dist < 26) {
            if (ent.kind === 'coin') {
              st.score += 10;
              soundEngine.playBlip();
              spawnParticles(ent.x, ent.y, '#ffd43b', 10);
            } else if (ent.kind === 'qblock') {
              st.score += 30;
              soundEngine.playFlip();
              spawnParticles(ent.x, ent.y, '#ff9500', 14);
            } else if (ent.kind === 'star') {
              st.score += 25;
              st.shieldUntil = now + 5000;
              setShieldActive(true);
              soundEngine.playFlip();
              spawnParticles(ent.x, ent.y, '#22d3ee', 18);
            } else if (ent.kind === 'ghost' || ent.kind === 'bug') {
              if (shielded) {
                st.score += 20;
                soundEngine.playBlip();
                spawnParticles(ent.x, ent.y, '#ff1e7a', 14);
              } else {
                st.lives -= 1;
                setLives(st.lives);
                soundEngine.playTear();
                spawnParticles(st.playerX, playerY, '#ff4d00', 22);
                if (st.lives <= 0) {
                  setStatus('gameover');
                }
              }
            }

            setScore(st.score);
            setHighScore((hs) => {
              const best = Math.max(hs, st.score);
              localStorage.setItem('techathon_arena_high', String(best));
              return best;
            });
            continue;
          }

          if (ent.y < GAME_H + 30) {
            nextEntities.push(ent);
          }
        }
        st.entities = nextEntities;

        if (!shielded) setShieldActive(false);
      }

      // Draw entities
      for (const ent of st.entities) {
        if (ent.kind === 'ghost') drawGhost(ent.x, ent.y, st.playerX);
        else if (ent.kind === 'bug') drawBug(ent.x, ent.y);
        else if (ent.kind === 'star') drawStar(ent.x, ent.y);
        else if (ent.kind === 'qblock') drawQBlock(ent.x, ent.y);
        else drawCoin(ent.x, ent.y);
      }

      // Draw particles
      st.particles = st.particles.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.04;
        if (p.life <= 0) return false;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.fillRect(p.x, p.y, 3.5, 3.5);
        ctx.globalAlpha = 1;
        return true;
      });

      drawPlayer(st.playerX, GAME_H - 36, shielded);
      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [status]);

  function handlePointerMove(e) {
    if (status !== 'playing') return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * GAME_W;
    stateRef.current.playerX = Math.max(22, Math.min(GAME_W - 22, x));
  }

  return (
    <section id="arcade" className="scroll-mt-24 mx-auto max-w-2xl px-4 sm:px-6">
      <div className="mb-8 text-center">
        <div className="mb-2 inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-widest text-[#ff9500]">
          <span>MINI-GAME</span>
          <span className="text-zinc-500">//</span>
          <span className="text-zinc-200">TECHATHON ARENA RUSH</span>
        </div>
        <h2 className="font-pixel text-lg sm:text-2xl tracking-wide text-white">
          ARCADE ZONE
        </h2>
        <p className="mt-2 font-mono-tech text-xs text-zinc-400">
          Pilot the <span className="text-[#ff4d00]">TH Cube</span> • Catch Coins, ? Blocks &amp; Shield Stars • Dodge Pink Ghosts &amp; Cyber Bugs
        </p>
      </div>

      {/* HUD Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs">
        <div className="flex items-center gap-4">
          <span className="text-white">SCORE: <strong className="text-[#ffd43b]">{score}</strong></span>
          <span className="text-zinc-400">BEST: <strong className="text-[#ff4d00]">{highScore}</strong></span>
        </div>
        <div className="flex items-center gap-3">
          {shieldActive && (
            <span className="rounded bg-[#22d3ee]/20 px-2 py-0.5 text-[10px] font-bold text-[#22d3ee]">
              STAR SHIELD ON
            </span>
          )}
          <span className="text-[#ff1e7a]">
            {'♥'.repeat(Math.max(0, lives))}{'♡'.repeat(Math.max(0, 3 - lives))}
          </span>
          {status === 'playing' && (
            <button
              type="button"
              onClick={() => {
                keysRef.current.left = false;
                keysRef.current.right = false;
                setStatus('idle');
              }}
              className="rounded border border-white/20 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-zinc-300 transition hover:border-[#ff4d00] hover:text-white cursor-pointer"
            >
              EXIT (ESC)
            </button>
          )}
        </div>
      </div>

      {/* Canvas Stage */}
      <div className="relative overflow-hidden rounded-lg border border-white/15 bg-[#050507]">
        <canvas
          ref={canvasRef}
          width={GAME_W}
          height={GAME_H}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          className="block w-full h-auto touch-none cursor-crosshair"
        />

        {status !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-center p-4">
            <div className="font-pixel text-base sm:text-xl text-white">
              {status === 'gameover' ? 'GAME OVER' : 'ARENA RUSH'}
            </div>
            {status === 'gameover' ? (
              <div className="mt-2 font-mono-tech text-xs text-zinc-300">
                FINAL SCORE: <span className="text-[#ffd43b] font-bold">{score}</span>
              </div>
            ) : (
              <div className="mt-2 font-mono-tech text-xs text-zinc-400">
                Move with Mouse, Touch, or Arrow Keys
              </div>
            )}
            <button
              type="button"
              onClick={startGame}
              className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#ff4d00] px-6 py-3 font-pixel text-[10px] text-white transition hover:bg-[#ff661a] cursor-pointer touch-manipulation"
            >
              {status === 'gameover' ? <RotateCcw size={13} /> : <Play size={13} />}
              {status === 'gameover' ? 'PLAY AGAIN' : 'INSERT COIN & PLAY'}
            </button>
          </div>
        )}
      </div>

      {/* Touch / Button Controls for Mobile */}
      <div className="mt-3 flex items-center justify-between gap-3 sm:hidden">
        <button
          type="button"
          onTouchStart={() => (keysRef.current.left = true)}
          onTouchEnd={() => (keysRef.current.left = false)}
          onMouseDown={() => (keysRef.current.left = true)}
          onMouseUp={() => (keysRef.current.left = false)}
          className="flex flex-1 items-center justify-center gap-2 rounded border border-white/15 bg-white/5 py-3.5 font-mono-tech text-xs text-white touch-manipulation select-none"
        >
          <ArrowLeft size={16} /> LEFT
        </button>
        <button
          type="button"
          onTouchStart={() => (keysRef.current.right = true)}
          onTouchEnd={() => (keysRef.current.right = false)}
          onMouseDown={() => (keysRef.current.right = true)}
          onMouseUp={() => (keysRef.current.right = false)}
          className="flex flex-1 items-center justify-center gap-2 rounded border border-white/15 bg-white/5 py-3.5 font-mono-tech text-xs text-white touch-manipulation select-none"
        >
          RIGHT <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
