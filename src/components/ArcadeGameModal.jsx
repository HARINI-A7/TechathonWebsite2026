import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, X } from 'lucide-react';

const LANES = 5;
const ROWS = 9;

export default function ArcadeGameModal({ isOpen, onClose }) {
  const [playerLane, setPlayerLane] = useState(2);
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('techathon_high_score');
    return saved ? Number(saved) : 0;
  });
  const [gameOver, setGameOver] = useState(false);

  const playerLaneRef = useRef(playerLane);
  playerLaneRef.current = playerLane;

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e) {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setPlayerLane((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setPlayerLane((prev) => Math.min(LANES - 1, prev + 1));
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || gameOver) return;

    const tick = setInterval(() => {
      setItems((prev) => {
        const moved = [];
        for (const item of prev) {
          const nextRow = item.row + 1;
          if (nextRow === ROWS - 1 && item.lane === playerLaneRef.current) {
            if (item.type === 'ghost') {
              setGameOver(true);
            } else {
              setScore((s) => {
                const next = s + 10;
                setHighScore((hs) => {
                  const best = Math.max(hs, next);
                  localStorage.setItem('techathon_high_score', String(best));
                  return best;
                });
                return next;
              });
            }
            continue;
          }
          if (nextRow < ROWS) {
            moved.push({ ...item, row: nextRow });
          }
        }

        if (Math.random() < 0.65) {
          moved.push({
            id: Math.random().toString(36).slice(2),
            lane: Math.floor(Math.random() * LANES),
            row: 0,
            type: Math.random() < 0.36 ? 'ghost' : 'coin',
          });
        }
        return moved;
      });
    }, 260);

    return () => clearInterval(tick);
  }, [isOpen, gameOver]);

  if (!isOpen) return null;

  function restart() {
    setItems([]);
    setScore(0);
    setPlayerLane(2);
    setGameOver(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-lg border-2 border-[#ff4d00]/80 bg-[#0c0908] p-5 shadow-[0_0_40px_rgba(255,77,0,0.25)]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded border border-white/15 p-1.5 text-zinc-400 hover:border-[#ff4d00] hover:text-white cursor-pointer"
          aria-label="Close arcade game"
        >
          <X size={16} />
        </button>

        <div className="mb-3 flex items-center justify-between pr-10">
          <div>
            <span className="font-pixel text-xs text-[#ff9500]">EMBER DASH</span>
            <p className="mt-1 font-mono-tech text-[10px] text-zinc-400">
              COLLECT COINS • DODGE GHOSTS
            </p>
          </div>
          <div className="text-right font-mono-tech text-xs">
            <div className="text-white">SCORE: {score}</div>
            <div className="text-[#ff4d00]">BEST: {highScore}</div>
          </div>
        </div>

        {/* Arcade Grid */}
        <div className="relative rounded border border-[#ff4d00]/30 bg-[#050507] p-2">
          <div className="grid grid-cols-5 gap-1">
            {Array.from({ length: ROWS * LANES }).map((_, idx) => {
              const row = Math.floor(idx / LANES);
              const lane = idx % LANES;
              const isPlayer = row === ROWS - 1 && lane === playerLane;
              const item = items.find((it) => it.row === row && it.lane === lane);

              return (
                <div
                  key={idx}
                  className="flex h-9 items-center justify-center rounded-xs bg-white/[0.02]"
                >
                  {isPlayer ? (
                    <div className="h-6 w-6 rounded-sm border-2 border-white bg-[#ff4d00] shadow-[0_0_12px_#ff4d00]" />
                  ) : item?.type === 'coin' ? (
                    <div className="h-5 w-5 rounded-full border-2 border-[#9a3412] bg-[#ffb74d] shadow-[0_0_8px_#ff9500]" />
                  ) : item?.type === 'ghost' ? (
                    <div className="h-5 w-5 rounded-t-full bg-[#ff4d00] shadow-[0_0_10px_#ff4d00]" />
                  ) : null}
                </div>
              );
            })}
          </div>

          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/85 text-center">
              <div className="font-pixel text-base text-[#ff4d00]">GAME OVER</div>
              <div className="mt-2 font-mono-tech text-xs text-zinc-300">
                FINAL SCORE: {score}
              </div>
              <button
                type="button"
                onClick={restart}
                className="mt-4 inline-flex items-center gap-2 rounded-sm bg-[#ff9500] px-4 py-2 font-pixel text-[10px] text-black hover:bg-[#ffb74d] cursor-pointer"
              >
                <RotateCcw size={13} />
                PLAY AGAIN
              </button>
            </div>
          )}
        </div>

        {/* Touch / Click Controls */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setPlayerLane((p) => Math.max(0, p - 1))}
            className="flex flex-1 items-center justify-center gap-2 rounded border border-white/15 bg-white/5 py-3.5 font-mono-tech text-xs text-white hover:border-[#ff4d00] active:bg-[#ff4d00]/20 cursor-pointer touch-manipulation select-none"
          >
            <ArrowLeft size={16} /> LEFT
          </button>
          <button
            type="button"
            onClick={() => setPlayerLane((p) => Math.min(LANES - 1, p + 1))}
            className="flex flex-1 items-center justify-center gap-2 rounded border border-white/15 bg-white/5 py-3.5 font-mono-tech text-xs text-white hover:border-[#ff4d00] active:bg-[#ff4d00]/20 cursor-pointer touch-manipulation select-none"
          >
            RIGHT <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
