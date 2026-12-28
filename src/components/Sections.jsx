import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ShieldAlert,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';
import { soundEngine } from '../utils/soundEngine';
import ArcadeGameSection from './ArcadeGameSection';
import CrtRegisterButton from './CrtRegisterButton';
import FlipCard from './FlipCard';
import TcgCardFront from './TcgCardFront';

function SectionHeader({ num, title, subtitle }) {
  return (
    <div className="mb-10 text-center">
      <div className="mb-2 inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-widest text-[#ff9500]">
        <span>{num}</span>
        <span className="text-zinc-500">//</span>
        <span className="text-zinc-300">{subtitle}</span>
      </div>
      <h2 className="font-pixel text-xl sm:text-3xl tracking-wide text-white">
        {title}
      </h2>
    </div>
  );
}

export default function Sections({ onSelectEvent }) {
  const [activeArena, setActiveArena] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);

  const visibleEvents = useMemo(
    () =>
      activeArena === 'all'
        ? EVENT_CONFIG.events
        : EVENT_CONFIG.events.filter((ev) => ev.arena === activeArena),
    [activeArena]
  );

  return (
    <div className="relative z-10 space-y-20 sm:space-y-28 pb-20 sm:pb-28">
      {/* 01. ABOUT */}
      <section id="about" className="scroll-mt-24 mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          num="01"
          title={EVENT_CONFIG.about.title}
          subtitle={EVENT_CONFIG.about.subtitle}
        />

        <p className="mx-auto max-w-3xl text-center text-sm sm:text-base leading-relaxed text-zinc-300">
          {EVENT_CONFIG.about.description}
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {EVENT_CONFIG.about.highlights.map((item) => (
            <div key={item.code} className="pt-4 border-t border-[#ff4d00]/45">
              <span className="font-pixel text-[10px] text-[#ff4d00]">
                {item.code}
              </span>
              <h3 className="mt-2.5 font-pixel text-xs text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 02. FLIP CARDS FOR EACH EVENT (Click or Drag to Flip for Rules) */}
      <section id="tracks" className="scroll-mt-24 w-full">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            num="02"
            title="ARENA EVENTS"
            subtitle="CLICK OR DRAG ANY CARD TO FLIP FOR RULES"
          />

          {/* Arena Filter Tabs */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {EVENT_CONFIG.arenas.map((arena) => {
              const isActive = activeArena === arena.id;
              return (
                <button
                  key={arena.id}
                  type="button"
                  onClick={() => setActiveArena(arena.id)}
                  className={`pb-1.5 font-pixel text-[9px] sm:text-[10px] tracking-wider transition cursor-pointer touch-manipulation border-b-2 ${isActive
                      ? 'border-[#ff4d00] text-[#ff9500]'
                      : 'border-transparent text-zinc-400 hover:text-white'
                    }`}
                >
                  {arena.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Responsive FlipCard Grid (Bigger Cards: 340x460) */}
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-7 sm:gap-9 px-4 sm:px-8">
          {visibleEvents.map((ev) => (
            <FlipCard
              key={ev.id}
              width={350}
              height={480}
              radius={20}
              background="#0f0b09"
              color="#f5f5f5"
              tilt
              tiltMax={11}
              glare
              glareOpacity={0.2}
              hoverScale={1.03}
              flipOnClick
              draggable
              ariaLabel={`${ev.title} card — click or drag to flip for rules`}
              onFlipChange={() => soundEngine.playFlip()}
              front={<TcgCardFront event={ev} />}
              back={
                <div className="flex h-full flex-col justify-between p-5 text-left">
                  <div className="overflow-y-auto pr-1 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-xs px-2 py-0.5 font-pixel text-[8px] text-black"
                        style={{ backgroundColor: ev.color }}
                      >
                        {ev.arenaLabel}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#ff9500]">
                        {ev.mode}
                      </span>
                    </div>

                    <h3 className="flex items-center gap-2 font-cyber text-base font-bold tracking-wide text-white">
                      <span>{ev.emoji}</span>
                      <span>{ev.title}</span>
                    </h3>

                    <div>
                      <h4 className="flex items-center gap-1.5 font-cyber text-xs font-bold tracking-widest text-[#ff4d00]">
                        <ShieldAlert size={14} /> OFFICIAL RULES
                      </h4>
                      <ul className="mt-2.5 space-y-2">
                        {ev.rules.map((rule, idx) => {
                          const colonIdx = rule.indexOf(':');
                          return (
                            <li
                              key={idx}
                              className="flex items-start gap-2 font-fun text-[13.5px] leading-snug text-zinc-200"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff9500]" />
                              <span>
                                {colonIdx > 0 && colonIdx < 22 ? (
                                  <>
                                    <strong className="font-cyber font-bold text-white">
                                      {rule.slice(0, colonIdx + 1)}
                                    </strong>
                                    {rule.slice(colonIdx + 1)}
                                  </>
                                ) : (
                                  rule
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    {ev.scoring && (
                      <div className="pt-2.5 border-t border-white/10">
                        <h4 className="flex items-center gap-1.5 font-cyber text-xs font-bold tracking-widest text-[#ffb74d]">
                          <Trophy size={14} /> SCORING
                        </h4>
                        <div className="mt-2 space-y-1 font-mono-tech text-xs text-zinc-200">
                          {ev.scoring.map((line, i) => (
                            <div key={i}>{line}</div>
                          ))}
                        </div>
                      </div>
                    )}

                    {ev.judging && (
                      <div className="pt-2.5 border-t border-white/10">
                        <h4 className="flex items-center gap-1.5 font-cyber text-xs font-bold tracking-widest text-[#ff9500]">
                          <Award size={14} /> JUDGING
                        </h4>
                        <p className="mt-1.5 font-fun text-[13px] text-zinc-200">
                          {ev.judging.join(' • ')}
                        </p>
                      </div>
                    )}
                  </div>

                  <CrtRegisterButton
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectEvent(`${ev.arena}::${ev.title}`);
                    }}
                    className="mt-3 w-full shrink-0 rounded-sm py-2.5 text-[9px] touch-manipulation"
                  >
                    REGISTER FOR {ev.title.toUpperCase()} ▶
                  </CrtRegisterButton>
                </div>
              }
            />
          ))}
        </div>
      </section>

      {/* 03. SCHEDULE */}
      <section id="schedule" className="scroll-mt-24 mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeader
          num="03"
          title="EVENT TIMELINE"
          subtitle="FULL DAY RUN OF SHOW"
        />

        <div className="divide-y divide-white/10">
          {EVENT_CONFIG.schedule.map((slot, i) => (
            <div
              key={slot.time}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-4"
            >
              <div className="flex items-center gap-3 sm:w-40 shrink-0">
                <span className="font-mono-tech text-[10px] text-zinc-500">
                  0{i + 1}
                </span>
                <span className="font-mono-tech text-xs font-bold text-[#ff9500]">
                  {slot.time}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="font-pixel text-[11px] sm:text-xs text-white">
                  {slot.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{slot.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04. PERKS & RECOGNITION */}
      <section id="perks" className="scroll-mt-24 mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          num="04"
          title="PERKS & RECOGNITION"
          subtitle="CERTIFICATES, TROPHIES & SWAG"
        />

        <div className="grid gap-8 md:grid-cols-3">
          {EVENT_CONFIG.perks.map((perk, idx) => (
            <div
              key={perk.tier}
              className="pt-4 border-t-2"
              style={{ borderColor: perk.accent }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-mono-tech text-[11px] font-bold tracking-widest"
                  style={{ color: perk.accent }}
                >
                  {perk.tier}
                </span>
                {idx === 0 ? (
                  <Award className="h-5 w-5 text-[#ff4d00]" />
                ) : idx === 1 ? (
                  <Trophy className="h-5 w-5 text-[#ff9500]" />
                ) : (
                  <Sparkles className="h-5 w-5 text-[#ffb74d]" />
                )}
              </div>
              <h3 className="mt-3 font-pixel text-xs sm:text-sm leading-relaxed text-white">
                {perk.title}
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-400">
                {perk.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 05. SPONSORS */}
      <section id="sponsors" className="scroll-mt-24 mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          num="05"
          title="ORGANIZERS & PARTNERS"
          subtitle="POWERING TECHATHON"
        />

        <div className="grid grid-cols-2 gap-y-8 gap-x-6 sm:grid-cols-3 text-center">
          {EVENT_CONFIG.sponsors.map((sponsor) => (
            <div key={sponsor.name} className="py-2">
              <span className="block font-pixel text-[10px] sm:text-xs text-white">
                {sponsor.name}
              </span>
              <span className="mt-2 block font-mono-tech text-[10px] tracking-widest text-[#ff9500]">
                {sponsor.tier}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 06. FAQ */}
      <section id="faq" className="scroll-mt-24 mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeader
          num="06"
          title="FREQUENTLY ASKED"
          subtitle="ARENA MANUAL"
        />

        <div className="divide-y divide-white/10">
          {EVENT_CONFIG.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="py-1">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer"
                >
                  <span className="font-mono-tech text-xs sm:text-sm font-semibold text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#ff9500] transition-transform ${isOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-4 text-xs sm:text-sm leading-relaxed text-zinc-400">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* INLINE ARCADE MINI-GAME */}
      <ArcadeGameSection />
    </div>
  );
}
