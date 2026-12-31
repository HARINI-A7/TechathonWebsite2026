import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Upload } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

const MAX_IMAGE_BYTES = 1024 * 1024; // 1MB

const EVENT_FEES = {
  'logo-making': { amount: 30, label: '₹30' },
  'fastest-fingers': { amount: 20, label: '₹20' },
  'online-chess': { amount: 50, label: '₹50' },
  'mini-militia': { amount: 50, label: '₹50' },
  bgmi: { amount: 200, label: '₹200 per squad' },
  'free-fire': { amount: 200, label: '₹200 per squad' },
};

function getEventFee(eventId) {
  return EVENT_FEES[eventId] || { amount: 50, label: '₹50' };
}

async function compressImageIfNeeded(file) {
  if (!file || file.size <= MAX_IMAGE_BYTES) {
    return { file, compressed: false };
  }

  const imageUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = imageUrl;
    });

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return { file, compressed: false };

    let scale = 1;
    let width = img.naturalWidth || img.width;
    let height = img.naturalHeight || img.height;
    const maxDim = 1600;
    if (width > maxDim || height > maxDim) {
      scale = maxDim / Math.max(width, height);
      width = Math.round(width * scale);
      height = Math.round(height * scale);
    }

    let blob = null;
    for (let attempt = 0; attempt < 6; attempt++) {
      canvas.width = width;
      canvas.height = height;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      const quality = Math.max(0.4, 0.88 - attempt * 0.1);
      blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, 'image/jpeg', quality)
      );

      if (blob && blob.size <= MAX_IMAGE_BYTES) break;
      width = Math.round(width * 0.82);
      height = Math.round(height * 0.82);
    }

    if (!blob) return { file, compressed: false };

    const compressedName = file.name.replace(/\.[^.]+$/, '') + '.jpg';
    const compressedFile = new File([blob], compressedName, {
      type: 'image/jpeg',
    });
    return { file: compressedFile, compressed: true };
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

const DEFAULT_EVENT = `${EVENT_CONFIG.events[0].arena}::${EVENT_CONFIG.events[0].title}`;

const INITIAL_FORM = {
  eventChoice: DEFAULT_EVENT,
  collegeName: '',
  fullName: '',
  whatsappNumber: '',
  classDept: '',
  emailId: '',
  instagramId: '',
  member2Name: '',
  member2Phone: '',
  member3Name: '',
  member3Phone: '',
  member4Name: '',
  member4Phone: '',
  agreedToTerms: false,
};

export default function RegisterSection({ selectedEvent }) {
  const [form, setForm] = useState({
    ...INITIAL_FORM,
    eventChoice: selectedEvent || DEFAULT_EVENT,
  });
  const [collegeIdFile, setCollegeIdFile] = useState(null);
  const [compressionNote, setCompressionNote] = useState('');
  const [isCompressing, setIsCompressing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (selectedEvent) {
      setSubmitted(false);
      setForm((prev) => ({ ...prev, eventChoice: selectedEvent }));
    }
  }, [selectedEvent]);

  const [arenaId, eventName] = (form.eventChoice || DEFAULT_EVENT).split('::');
  const currentEventObj =
    EVENT_CONFIG.events.find(
      (ev) => ev.arena === arenaId && ev.title === eventName
    ) || EVENT_CONFIG.events[0];

  const isSquadArena =
    currentEventObj.id === 'bgmi' || currentEventObj.id === 'free-fire';
  const fee = getEventFee(currentEventObj.id);
  const arenaGroups = EVENT_CONFIG.arenas.filter((a) => a.id !== 'all');

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleFileChange(e) {
    const rawFile = e.target.files?.[0];
    if (!rawFile) {
      setCollegeIdFile(null);
      setCompressionNote('');
      return;
    }

    setIsCompressing(true);
    setCompressionNote('');
    try {
      const { file: processed, compressed } = await compressImageIfNeeded(rawFile);
      setCollegeIdFile(processed);
      const sizeKb = Math.max(1, Math.round(processed.size / 1024));
      setCompressionNote(
        compressed
          ? `Compressed automatically to ${sizeKb} KB`
          : `${sizeKb} KB`
      );
    } catch {
      setCollegeIdFile(rawFile);
      setCompressionNote('');
    } finally {
      setIsCompressing(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!collegeIdFile || !form.agreedToTerms || isCompressing) return;
    setSubmitted(true);
  }

  function handleReset() {
    setSubmitted(false);
    setForm((prev) => ({
      ...INITIAL_FORM,
      eventChoice: prev.eventChoice,
    }));
    setCollegeIdFile(null);
    setCompressionNote('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  const inputClass =
    'w-full rounded border border-white/15 bg-[#050507]/85 px-3.5 py-2.5 font-mono-tech text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:border-[#ff4d00] focus:outline-none transition';
  const labelClass =
    'mb-1.5 block font-mono-tech text-[11px] font-semibold tracking-wider text-zinc-300 uppercase';

  return (
    <section id="register" className="scroll-mt-24 mx-auto max-w-3xl px-4 sm:px-6">
      <div className="mb-10 text-center">
        <div className="mb-2 inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-widest text-[#ff9500]">
          <span>07</span>
          <span className="text-zinc-500">//</span>
          <span className="text-zinc-300">LOCK IN YOUR SLOT</span>
        </div>
        <h2 className="font-pixel text-xl sm:text-3xl tracking-wide text-white">
          EVENT REGISTRATION
        </h2>
      </div>

      <div className="relative rounded-md border border-[#ff4d00]/40 bg-[#0c0b0e]/90 p-5 sm:p-8 backdrop-blur-sm shadow-[0_0_32px_rgba(255,77,0,0.08)]">
        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-11 w-11 text-[#ff9500]" />
            <h3 className="mt-4 font-pixel text-sm sm:text-base text-white">
              REGISTRATION DETAILS SAVED
            </h3>
            <p className="mt-2 font-mono-tech text-xs sm:text-sm text-zinc-300">
              <span className="font-bold text-[#ff9500]">{form.fullName}</span>{' '}
              — {currentEventObj.title} ({fee.label})
            </p>
            <div className="mx-auto mt-5 max-w-md space-y-1.5 border-y border-white/10 py-4 text-left font-mono-tech text-xs text-zinc-300">
              <div>ARENA / EVENT: {currentEventObj.title}</div>
              <div>FEE: {fee.label}</div>
              <div>COLLEGE: {form.collegeName}</div>
              <div>PARTICIPANT 1: {form.fullName} ({form.classDept})</div>
              <div>WHATSAPP: {form.whatsappNumber}</div>
              <div>EMAIL: {form.emailId}</div>
              {isSquadArena && (
                <>
                  <div>MEMBER 2: {form.member2Name} ({form.member2Phone})</div>
                  <div>MEMBER 3: {form.member3Name} ({form.member3Phone})</div>
                  <div>MEMBER 4: {form.member4Name} ({form.member4Phone})</div>
                </>
              )}
              <div>COLLEGE ID: {collegeIdFile?.name}</div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 rounded-sm bg-[#ff4d00] px-6 py-3 font-pixel text-[10px] tracking-wider text-white transition hover:bg-[#ff661a] cursor-pointer"
            >
              REGISTER ANOTHER EVENT
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Arena / Event Selection + Fee Display */}
            <div className="space-y-3 border-b border-white/10 pb-6">
              <label htmlFor="reg-event" className={labelClass}>
                Select Arena / Event <span className="text-[#ff4d00]">*</span>
              </label>
              <select
                id="reg-event"
                value={form.eventChoice}
                onChange={(e) => updateField('eventChoice', e.target.value)}
                className={inputClass}
              >
                {arenaGroups.map((arena) => {
                  const arenaEvents = EVENT_CONFIG.events.filter(
                    (ev) => ev.arena === arena.id
                  );
                  if (arenaEvents.length === 0) return null;
                  return (
                    <optgroup
                      key={arena.id}
                      label={arena.label}
                      className="bg-[#0c0b0e] text-[#ff9500]"
                    >
                      {arenaEvents.map((ev) => {
                        const evFee = getEventFee(ev.id);
                        return (
                          <option
                            key={ev.id}
                            value={`${ev.arena}::${ev.title}`}
                            className="bg-[#050507] text-white"
                          >
                            {ev.title} — {evFee.label}
                          </option>
                        );
                      })}
                    </optgroup>
                  );
                })}
              </select>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#ff4d00]/35 bg-[#050507]/80 px-4 py-3">
                <span className="font-mono-tech text-xs text-zinc-300">
                  REGISTRATION FEE ({currentEventObj.title.toUpperCase()})
                </span>
                <span className="font-pixel text-xs sm:text-sm text-[#ff9500]">
                  {fee.label}
                </span>
              </div>
            </div>

            {/* Participant Details */}
            <div className="space-y-4">
              <h3 className="font-cyber text-sm font-bold tracking-widest text-[#ff9500] uppercase">
                Participant Details
              </h3>
              <div>
                <label htmlFor="reg-college" className={labelClass}>
                  College Name <span className="text-[#ff4d00]">*</span>
                </label>
                <input
                  id="reg-college"
                  type="text"
                  required
                  value={form.collegeName}
                  onChange={(e) => updateField('collegeName', e.target.value)}
                  placeholder="Enter your college name"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Leader / Participant 1 */}
            <div className="space-y-4 border-t border-white/10 pt-5">
              <h3 className="font-cyber text-sm font-bold tracking-widest text-[#ff9500] uppercase">
                Leader / Participant 1
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-fullname" className={labelClass}>
                    Full Name <span className="text-[#ff4d00]">*</span>
                  </label>
                  <input
                    id="reg-fullname"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Enter full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="reg-whatsapp" className={labelClass}>
                    WhatsApp Number <span className="text-[#ff4d00]">*</span>
                  </label>
                  <input
                    id="reg-whatsapp"
                    type="tel"
                    required
                    value={form.whatsappNumber}
                    onChange={(e) => updateField('whatsappNumber', e.target.value)}
                    placeholder="10-digit WhatsApp number"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="reg-class" className={labelClass}>
                    Class / Dept <span className="text-[#ff4d00]">*</span>
                  </label>
                  <input
                    id="reg-class"
                    type="text"
                    required
                    value={form.classDept}
                    onChange={(e) => updateField('classDept', e.target.value)}
                    placeholder="e.g. SY BSc IT / TY CS"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="reg-email" className={labelClass}>
                    Email ID <span className="text-[#ff4d00]">*</span>
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={form.emailId}
                    onChange={(e) => updateField('emailId', e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="reg-instagram" className={labelClass}>
                    Instagram ID (Optional)
                  </label>
                  <input
                    id="reg-instagram"
                    type="text"
                    value={form.instagramId}
                    onChange={(e) => updateField('instagramId', e.target.value)}
                    placeholder="@username"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Upload College ID (Image) */}
              <div>
                <label htmlFor="reg-college-id" className={labelClass}>
                  Upload College ID (Image) <span className="text-[#ff4d00]">*</span>
                </label>
                <div className="flex flex-wrap items-center gap-3 rounded border border-dashed border-[#ff4d00]/40 bg-[#050507]/85 px-3.5 py-3">
                  <input
                    ref={fileInputRef}
                    id="reg-college-id"
                    type="file"
                    accept="image/*"
                    required
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <label
                    htmlFor="reg-college-id"
                    className="inline-flex items-center gap-2 rounded-xs border border-[#ff4d00]/60 bg-[#ff4d00]/15 px-3 py-1.5 font-mono-tech text-xs font-semibold text-[#ffb74d] transition hover:bg-[#ff4d00]/25 cursor-pointer"
                  >
                    <Upload size={14} />
                    Choose File
                  </label>
                  <span className="font-mono-tech text-xs text-zinc-300 truncate max-w-full">
                    {isCompressing
                      ? 'Compressing image...'
                      : collegeIdFile
                        ? `${collegeIdFile.name}${compressionNote ? ` (${compressionNote})` : ''}`
                        : 'No file chosen'}
                  </span>
                </div>
                <p className="mt-1.5 font-mono-tech text-[11px] text-zinc-400">
                  Max size: 1MB. Image will be compressed automatically.
                </p>
              </div>
            </div>

            {/* Squad Members (ONLY for BGMI or Free Fire) */}
            {isSquadArena && (
              <div className="space-y-4 border-t border-white/10 pt-5">
                <h3 className="font-cyber text-sm font-bold tracking-widest text-[#ffb74d] uppercase">
                  Squad Members (4-Player Roster)
                </h3>

                {[2, 3, 4].map((num) => {
                  const nameKey = `member${num}Name`;
                  const phoneKey = `member${num}Phone`;
                  return (
                    <div
                      key={num}
                      className="grid gap-3 sm:grid-cols-2 rounded border border-white/10 bg-[#050507]/60 p-3.5"
                    >
                      <div>
                        <label htmlFor={`reg-m${num}-name`} className={labelClass}>
                          Member {num} Name <span className="text-[#ff4d00]">*</span>
                        </label>
                        <input
                          id={`reg-m${num}-name`}
                          type="text"
                          required
                          value={form[nameKey]}
                          onChange={(e) => updateField(nameKey, e.target.value)}
                          placeholder={`Member ${num} full name`}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor={`reg-m${num}-phone`} className={labelClass}>
                          Member {num} Phone <span className="text-[#ff4d00]">*</span>
                        </label>
                        <input
                          id={`reg-m${num}-phone`}
                          type="tel"
                          required
                          value={form[phoneKey]}
                          onChange={(e) => updateField(phoneKey, e.target.value)}
                          placeholder={`Member ${num} phone number`}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Terms & Conditions Checkbox */}
            <div className="border-t border-white/10 pt-5">
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  checked={form.agreedToTerms}
                  onChange={(e) => updateField('agreedToTerms', e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#ff4d00] cursor-pointer"
                />
                <span className="font-mono-tech text-xs leading-relaxed text-zinc-300">
                  I agree to the Terms &amp; Conditions, Privacy Policy, and Refund Policy.{' '}
                  <span className="text-[#ff4d00]">*</span>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isCompressing}
              className="w-full rounded-sm bg-[#ff4d00] px-6 py-3.5 font-pixel text-[11px] sm:text-xs tracking-wider text-white transition hover:bg-[#ff661a] disabled:opacity-60 cursor-pointer"
            >
              PROCEED TO PAY ({fee.label.toUpperCase()})
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
