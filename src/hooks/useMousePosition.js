import { useEffect, useState } from 'react';

export function useMousePosition() {
  const [mouse, setMouse] = useState({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
    normX: 0,
    normY: 0,
  });

  useEffect(() => {
    let rafId = null;
    let latest = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    function scheduleUpdate(clientX, clientY) {
      latest = { x: clientX, y: clientY };
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        const w = window.innerWidth || 1;
        const h = window.innerHeight || 1;
        setMouse({
          x: latest.x,
          y: latest.y,
          normX: (latest.x / w - 0.5) * 2,
          normY: (latest.y / h - 0.5) * 2,
        });
        rafId = null;
      });
    }

    function handleMouseMove(e) {
      scheduleUpdate(e.clientX, e.clientY);
    }

    function handleTouch(e) {
      if (e.touches && e.touches[0]) {
        scheduleUpdate(e.touches[0].clientX, e.touches[0].clientY);
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouch, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('touchmove', handleTouch);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return mouse;
}
