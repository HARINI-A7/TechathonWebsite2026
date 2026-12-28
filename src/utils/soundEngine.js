// Multi-track Web Audio API retro synth music & SFX engine (zero external assets)

export const TRACKS = [
  {
    id: 'neon-arena',
    name: '01. NEON ARENA',
    bpm: 128,
    leadWave: 'sawtooth',
    bassWave: 'triangle',
    // C minor pentatonic / synthwave arpeggio (MIDI notes)
    lead: [60, 63, 67, 72, 70, 67, 63, 67, 60, 63, 67, 75, 72, 70, 67, 63],
    bass: [36, 36, 43, 36, 39, 39, 43, 39, 41, 41, 44, 41, 43, 43, 46, 43],
  },
  {
    id: 'cosmic-quest',
    name: '02. COSMIC QUEST',
    bpm: 106,
    leadWave: 'square',
    bassWave: 'sine',
    // Dreamy space chiptune
    lead: [64, 67, 71, 76, 74, 71, 67, 64, 62, 66, 69, 74, 72, 69, 66, 62],
    bass: [40, 40, 47, 40, 43, 43, 47, 43, 38, 38, 45, 38, 40, 40, 43, 40],
  },
  {
    id: 'boss-rush',
    name: '03. BOSS RUSH',
    bpm: 144,
    leadWave: 'sawtooth',
    bassWave: 'square',
    // High-energy e-sports boss theme
    lead: [57, 60, 64, 69, 68, 64, 60, 64, 57, 60, 65, 72, 71, 69, 67, 64],
    bass: [33, 33, 45, 33, 36, 36, 48, 36, 38, 38, 50, 38, 40, 40, 52, 40],
  },
  {
    id: 'victory-calm',
    name: '04. VICTORY CALM',
    bpm: 76,
    leadWave: 'sine',
    bassWave: 'sine',
    // Peaceful dreamy major-7th ambient chimes
    lead: [72, 76, 79, 83, 79, 76, 74, 79, 71, 74, 79, 83, 79, 74, 72, 76],
    bass: [48, 48, 55, 55, 45, 45, 52, 52, 43, 43, 50, 50, 48, 48, 55, 55],
  },
];

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.isPlaying = true; // ON by default
    this.userMuted = false;
    this.trackIndex = 3; // Peaceful ambient music by default across the app
    this.step = 0;
    this.timer = null;
    this.listeners = new Set();
  }

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.14;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getState() {
    return {
      isPlaying: this.isPlaying,
      trackIndex: this.trackIndex,
      track: TRACKS[this.trackIndex],
    };
  }

  playTone(freq, duration, type = 'sine', volume = 0.25, delay = 0) {
    const ctx = this.ensureCtx();
    if (!ctx || !this.master) return;
    const now = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  tick() {
    if (!this.isPlaying) return;
    const track = TRACKS[this.trackIndex];
    const idx = this.step % track.lead.length;
    const stepSec = 60 / track.bpm / 2;

    this.playTone(
      midiToFreq(track.lead[idx]),
      stepSec * 0.85,
      track.leadWave,
      0.16
    );
    if (idx % 2 === 0) {
      this.playTone(
        midiToFreq(track.bass[idx]),
        stepSec * 1.4,
        track.bassWave,
        0.22
      );
    }
    this.step += 1;
  }

  start() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (this.master) {
      this.master.gain.setValueAtTime(0.14, ctx.currentTime);
    }
    if (this.timer) clearInterval(this.timer);
    this.isPlaying = true;
    this.userMuted = false;
    const track = TRACKS[this.trackIndex];
    const intervalMs = (60 / track.bpm / 2) * 1000;
    this.tick();
    this.timer = setInterval(() => this.tick(), intervalMs);
    this.notify();
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.master) {
      this.master.gain.setValueAtTime(0, this.ctx.currentTime);
      if (this.ctx.state === 'running') {
        this.ctx.suspend();
      }
    }
    this.notify();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.userMuted = true;
      this.stop();
    } else {
      this.userMuted = false;
      this.start();
    }
  }

  autoStartIfAllowed() {
    if (this.userMuted) return;
    if (!this.timer || !this.ctx || this.ctx.state === 'suspended') {
      this.start();
    }
  }

  nextTrack() {
    this.trackIndex = (this.trackIndex + 1) % TRACKS.length;
    this.step = 0;
    if (this.isPlaying) {
      this.start();
    } else {
      this.start();
    }
  }

  playBlip() {
    this.playTone(740, 0.03, 'square', 0.06, 0);
  }

  playTear() {
    this.playTone(420, 0.08, 'sawtooth', 0.28, 0);
    this.playTone(260, 0.12, 'triangle', 0.25, 0.05);
  }

  playGrandExplosion() {
    const ctx = this.ensureCtx();
    if (ctx && this.master) {
      // Filtered white-noise cinematic fire roar
      const bufferSize = ctx.sampleRate * 1.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.45));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 1.2);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.9, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.35);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      noise.start();
    }

    // Sub-bass boom + ascending victory chord
    this.playTone(65, 0.65, 'sine', 0.55, 0);
    this.playTone(110, 0.45, 'triangle', 0.35, 0.03);
    [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((freq, i) => {
      this.playTone(freq, 0.38, 'triangle', 0.3, 0.25 + i * 0.08);
    });
  }

  playFanfare() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
      this.playTone(freq, 0.24, 'triangle', 0.32, i * 0.08);
    });
  }

  startExcitingTrack() {
    if (this.userMuted) return;
    this.trackIndex = 2; // 03. BOSS RUSH high-energy track
    this.step = 0;
    this.start();
  }

  startPeacefulTrack() {
    if (this.userMuted) return;
    this.trackIndex = 3; // 04. VICTORY CALM peaceful ambient track
    this.step = 0;
    this.start();
  }

  playFlip() {
    this.playTone(540, 0.06, 'sine', 0.14, 0);
  }
}

export const soundEngine = new SoundEngine();
