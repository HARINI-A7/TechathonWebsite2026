import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Scene3D from './components/Scene3D';
import Sections from './components/Sections';
import TicketRegisterPage from './components/TicketRegisterPage';
import { useMousePosition } from './hooks/useMousePosition';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [page, setPage] = useState(() =>
    window.location.hash.startsWith('#ticket') ? 'ticket' : 'home'
  );
  const [selectedEvent, setSelectedEvent] = useState(null);
  const mouse = useMousePosition();

  useEffect(() => {
    soundEngine.autoStartIfAllowed();

    function onHashChange() {
      setPage(window.location.hash.startsWith('#ticket') ? 'ticket' : 'home');
    }
    function onFirstInteract(e) {
      if (e.target?.closest?.('[data-music-toggle]')) return;
      soundEngine.autoStartIfAllowed();
    }
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('pointerdown', onFirstInteract, { passive: true });
    window.addEventListener('touchstart', onFirstInteract, { passive: true });
    window.addEventListener('keydown', onFirstInteract);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('pointerdown', onFirstInteract);
      window.removeEventListener('touchstart', onFirstInteract);
      window.removeEventListener('keydown', onFirstInteract);
    };
  }, []);

  function openTicketPage(eventKey = null) {
    setSelectedEvent(eventKey);
    window.location.hash = '#ticket';
    setPage('ticket');
  }

  function backToHome() {
    window.location.hash = '';
    setPage('home');
    soundEngine.startPeacefulTrack();
  }

  function scrollToSection(id) {
    if (page !== 'home') {
      backToHome();
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="relative min-h-screen bg-[#050507] text-white">
      <Scene3D mouse={mouse} />

      {page !== 'ticket' && (
        <Navbar
          onOpenRegister={() => openTicketPage(null)}
          onOpenGame={() => scrollToSection('arcade')}
        />
      )}

      {page === 'ticket' ? (
        <main>
          <TicketRegisterPage
            initialEvent={selectedEvent}
            onBack={backToHome}
          />
        </main>
      ) : (
        <main>
          <Hero mouse={mouse} />
          <Sections onSelectEvent={openTicketPage} />
        </main>
      )}

      {page !== 'ticket' && (
        <footer className="relative z-10 border-t border-white/10 bg-[#050507]/90 py-8 text-center backdrop-blur-sm">
          <p className="font-pixel text-[10px] text-zinc-300">
            TECHATHON &apos;26 • IGNITE THE ARENA
          </p>
          <p className="mt-2 font-mono-tech text-xs text-zinc-500">
            ITECH CLUB × IQAC • Vidyavardhini&apos;s Annasaheb Vartak College
          </p>
        </footer>
      )}
    </div>
  );
}
