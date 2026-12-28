import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

const SQUAD_EVENTS = new Set(['Free Fire', 'BGMI', 'Ideathon', 'Bug Busters']);
const ESPORTS_EVENTS = new Set(['Free Fire', 'BGMI', 'Mini-Militia', 'Online Chess']);

const DEFAULT_EVENT = `${EVENT_CONFIG.events[0].arena}::${EVENT_CONFIG.events[0].title}`;

export default function RegisterModal({ isOpen, initialEvent, onClose }) {
  const [form, setForm] = useState({
    eventChoice: initialEvent || DEFAULT_EVENT,
    participantName: '',
    teamName: '',
    inGameId: '',
    email: '',
    phone: '',
    college: '',
    teamSize: '4',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        eventChoice: initialEvent || prev.eventChoice || DEFAULT_EVENT,
      }));
    }
  }, [isOpen, initialEvent]);

  if (!isOpen) return null;

  const [arenaId, eventName] = (form.eventChoice || DEFAULT_EVENT).split('::');
  const isSquad = SQUAD_EVENTS.has(eventName);
  const isEsports = ESPORTS_EVENTS.has(eventName) || arenaId === 'esports';
  const isFourPlayerOnly = eventName === 'Free Fire' || eventName === 'BGMI';

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleResetAndClose() {
    setSubmitted(false);
    setForm({
      eventChoice: DEFAULT_EVENT,
      participantName: '',
      teamName: '',
      inGameId: '',
      email: '',
      phone: '',
      college: '',
      teamSize: '4',
    });
    onClose();
  }

  const arenaGroups = EVENT_CONFIG.arenas.filter((a) => a.id !== 'all');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-4 backdrop-blur-sm">
      <div className="relative max-h-[90dvh] overflow-y-auto w-full max-w-lg rounded-lg border-2 border-[#ff4d00]/75 bg-[#0c0908] p-5 sm:p-6 shadow-[0_0_40px_rgba(255,77,0,0.28)]">
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute right-4 top-4 rounded border border-white/15 p-1.5 text-zinc-400 hover:border-[#ff4d00] hover:text-white cursor-pointer"
          aria-label="Close registration modal"
        >
          <X size={16} />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#ff9500]" />
            <h3 className="mt-4 font-pixel text-sm sm:text-base text-white">
              EVENT PASS GENERATED!
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-zinc-300">
              <span className="font-bold text-[#ff9500]">
                {isSquad && form.teamName ? form.teamName : form.participantName}
              </span>{' '}
              is registered for <span className="text-[#ff4d00]">{eventName}</span>.
            </p>
            <div className="mt-5 rounded border border-[#ff4d00]/30 bg-[#050507] p-4 text-left font-mono-tech text-xs text-zinc-300 space-y-1">
              <div>EVENT: {eventName}</div>
              <div>PARTICIPANT: {form.participantName}</div>
              {isSquad && (
                <div>
                  SQUAD: {form.teamName} ({isFourPlayerOnly ? '4' : form.teamSize} PLAYERS)
                </div>
              )}
              {isEsports && form.inGameId && <div>IN-GAME / CHESS ID: {form.inGameId}</div>}
              <div>COLLEGE: {form.college}</div>
              <div>STATUS: [CONFIRMED]</div>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 rounded-sm bg-[#ff4d00] px-6 py-3 font-pixel text-[10px] text-white hover:bg-[#ff661a] cursor-pointer"
            >
              RETURN TO ARENA
            </button>
          </div>
        ) : (
          <>
            <div className="mb-5">
              <span className="font-mono-tech text-[11px] tracking-widest text-[#ff9500]">
                [INDIVIDUAL EVENT REGISTRATION]
              </span>
              <h3 className="mt-1 font-pixel text-sm sm:text-base text-white">
                {eventName.toUpperCase()}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Individual Event Selector */}
              <div>
                <label className="mb-1.5 block font-mono-tech text-[11px] text-zinc-400">
                  SELECT EVENT *
                </label>
                <select
                  value={form.eventChoice}
                  onChange={(e) => setForm({ ...form, eventChoice: e.target.value })}
                  className="w-full rounded border border-[#ff4d00]/45 bg-[#050507] px-3 py-2 text-sm text-white outline-none focus:border-[#ff4d00]"
                >
                  {arenaGroups.map((group) => (
                    <optgroup key={group.id} label={group.label}>
                      {EVENT_CONFIG.events
                        .filter((ev) => ev.arena === group.id)
                        .map((ev) => (
                          <option key={ev.id} value={`${ev.arena}::${ev.title}`}>
                            {ev.title}
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono-tech text-[11px] text-zinc-400">
                    {isSquad ? 'LEADER / PLAYER NAME *' : 'FULL NAME *'}
                  </label>
                  <input
                    required
                    value={form.participantName}
                    onChange={(e) =>
                      setForm({ ...form, participantName: e.target.value })
                    }
                    placeholder="Your full name"
                    className="w-full rounded border border-white/15 bg-[#050507] px-3 py-2 text-sm text-white outline-none focus:border-[#ff4d00]"
                  />
                </div>

                {isSquad ? (
                  <div>
                    <label className="mb-1.5 block font-mono-tech text-[11px] text-zinc-400">
                      SQUAD / TEAM NAME *
                    </label>
                    <input
                      required
                      value={form.teamName}
                      onChange={(e) => setForm({ ...form, teamName: e.target.value })}
                      placeholder="e.g. Cyber Phoenix"
                      className="w-full rounded border border-white/15 bg-[#050507] px-3 py-2 text-sm text-white outline-none focus:border-[#ff4d00]"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="mb-1.5 block font-mono-tech text-[11px] text-zinc-400">
                      PHONE / WHATSAPP *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded border border-white/15 bg-[#050507] px-3 py-2 text-sm text-white outline-none focus:border-[#ff4d00]"
                    />
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono-tech text-[11px] text-zinc-400">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@college.edu"
                    className="w-full rounded border border-white/15 bg-[#050507] px-3 py-2 text-sm text-white outline-none focus:border-[#ff4d00]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono-tech text-[11px] text-zinc-400">
                    COLLEGE / DEPARTMENT *
                  </label>
                  <input
                    required
                    value={form.college}
                    onChange={(e) => setForm({ ...form, college: e.target.value })}
                    placeholder="Vartak College / BSc IT"
                    className="w-full rounded border border-white/15 bg-[#050507] px-3 py-2 text-sm text-white outline-none focus:border-[#ff4d00]"
                  />
                </div>
              </div>

              {(isEsports || isSquad) && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {isEsports && (
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-[11px] text-zinc-400">
                        {eventName === 'Online Chess'
                          ? 'LICHESS / CHESS.COM ID *'
                          : 'IN-GAME ID / USERNAME *'}
                      </label>
                      <input
                        required
                        value={form.inGameId}
                        onChange={(e) => setForm({ ...form, inGameId: e.target.value })}
                        placeholder={`Your ${eventName} ID`}
                        className="w-full rounded border border-white/15 bg-[#050507] px-3 py-2 text-sm text-white outline-none focus:border-[#ff4d00]"
                      />
                    </div>
                  )}
                  {isSquad && (
                    <div>
                      <label className="mb-1.5 block font-mono-tech text-[11px] text-zinc-400">
                        SQUAD SIZE
                      </label>
                      {isFourPlayerOnly ? (
                        <div className="rounded border border-[#ff4d00]/30 bg-[#050507] px-3 py-2 text-sm text-[#ff9500] font-mono-tech">
                          4 Players (Squad Only)
                        </div>
                      ) : (
                        <select
                          value={form.teamSize}
                          onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                          className="w-full rounded border border-white/15 bg-[#050507] px-3 py-2 text-sm text-white outline-none focus:border-[#ff4d00]"
                        >
                          <option value="2">2 Players</option>
                          <option value="3">3 Players</option>
                          <option value="4">4 Players</option>
                        </select>
                      )}
                    </div>
                  )}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-sm bg-[#ff4d00] py-3.5 font-pixel text-xs text-white shadow-[0_0_20px_rgba(255,77,0,0.45)] transition hover:bg-[#ff661a] cursor-pointer"
              >
                REGISTER FOR {eventName.toUpperCase()} ▶
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
