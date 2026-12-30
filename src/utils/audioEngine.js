/**
 * Cinema-Grade Web Audio + Journey Voice Synthesizer
 * - Strong DynamicsCompressor + boosted master stage (no weak beeps)
 * - Entry Cinema Suite: Deep sub-bass drop, footsteps, heavy door push & portal swell + voiceover narration
 * - Real Paper-Fire Crackle: Filtered pink/white noise roar + randomized ember snap crackles
 * - Luxury Book Open: Tactile paper page-flip noise sweep + resonant chord
 */

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.noiseBuffer = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.enabled ? 1.15 : 0, this.ctx.currentTime);

        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-12, this.ctx.currentTime);
        this.compressor.knee.setValueAtTime(14, this.ctx.currentTime);
        this.compressor.ratio.setValueAtTime(5, this.ctx.currentTime);
        this.compressor.attack.setValueAtTime(0.002, this.ctx.currentTime);
        this.compressor.release.setValueAtTime(0.14, this.ctx.currentTime);

        this.masterGain.connect(this.compressor);
        this.compressor.connect(this.ctx.destination);

        this.noiseBuffer = this._createNoiseBuffer(3.0);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  _createNoiseBuffer(seconds = 2.0) {
    if (!this.ctx) return null;
    const length = Math.floor(this.ctx.sampleRate * seconds);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Warm pink-tinted noise
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.32) * 0.65));
    }
    return buffer;
  }

  _playNoiseBurst({
    delay = 0,
    duration = 0.25,
    filterType = 'bandpass',
    freqStart = 800,
    freqEnd = 400,
    q = 1.4,
    gainVal = 0.35
  }) {
    if (!this.enabled || !this.ctx || !this.masterGain || !this.noiseBuffer) return;
    try {
      const now = this.ctx.currentTime + delay;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = filterType;
      filter.Q.setValueAtTime(q, now);
      filter.frequency.setValueAtTime(Math.max(40, freqStart), now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.04, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(now, Math.random() * 0.4, duration + 0.05);
      src.stop(now + duration + 0.06);
    } catch (_) {}
  }

  stopSpeech() {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch (_) {}
  }

  toggle() {
    this.init();
    this.enabled = !this.enabled;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.enabled ? 1.15 : 0, this.ctx.currentTime);
    }
    if (!this.enabled) {
      this.stopSpeech();
    } else {
      this.playSuccessChime();
    }
    return this.enabled;
  }

  playTone(freq, type = 'sine', duration = 0.11, gainVal = 0.26, delay = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  }

  /**
   * Spoken cinema narration describing Ankit Kumar's journey during Entry
   */
  speakJourneyNarration() {
    if (!this.enabled) return;
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(
        'Ankit Kumar. Full-Stack Developer, AI Analytics Engineer, and Founder from IIT Roorkee. Building scalable systems for over one hundred thousand users.'
      );
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const preferred =
        voices.find((v) => /Natural|Guy|Ryan|Daniel|Microsoft Mark|Google UK English Male/i.test(v.name)) ||
        voices.find((v) => /en/i.test(v.lang));
      if (preferred) utter.voice = preferred;
      utter.rate = 1.02;
      utter.pitch = 0.92;
      utter.volume = 0.95;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  /**
   * Full Cinema Entry Sequence Soundscape:
   * - Sub-bass cinema boom + rhythmic footsteps approaching the vault
   * - Heavy door friction slide & thunderous ice-silver portal bloom
   * - Narration of Ankit's Full-Stack Developer & IITR Founder journey
   */
  playCinemaEntry() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    this.playNetflixTaDum();
    this.speakJourneyNarration();

    try {
      // Rhythmic footsteps on obsidian glass floor (Beats 1-3)
      [0.35, 0.72, 1.08].forEach((stepT) => {
        this._playNoiseBurst({
          delay: stepT,
          duration: 0.11,
          filterType: 'lowpass',
          freqStart: 420,
          freqEnd: 110,
          q: 2.0,
          gainVal: 0.34
        });
        this.playTone(95, 'sine', 0.1, 0.28, stepT);
      });

      // Heavy Doors Pushed Open (Beat at ~1.35s): metallic friction + deep air rush
      this._playNoiseBurst({
        delay: 1.32,
        duration: 1.15,
        filterType: 'bandpass',
        freqStart: 160,
        freqEnd: 620,
        q: 1.8,
        gainVal: 0.42
      });
      this.playTone(72, 'sawtooth', 0.9, 0.24, 1.35);

      // Portal Light Spill Rising Harmonic Chord (1.9s -> 3.8s)
      this.playTone(293.66, 'triangle', 1.4, 0.18, 1.85); // D4
      this.playTone(440.0, 'sine', 1.4, 0.16, 1.95);      // A4
      this.playTone(587.33, 'sine', 1.5, 0.16, 2.05);     // D5
      this.playTone(739.99, 'sine', 1.6, 0.13, 2.2);      // F#5 shimmer

      // Final step into light whoosh
      this._playNoiseBurst({
        delay: 3.1,
        duration: 0.95,
        filterType: 'bandpass',
        freqStart: 320,
        freqEnd: 1850,
        q: 0.9,
        gainVal: 0.3
      });
    } catch (_) {}
  }

  playNetflixTaDum() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      const b1 = this.ctx.createOscillator();
      const g1 = this.ctx.createGain();
      b1.type = 'triangle';
      b1.frequency.setValueAtTime(118, now);
      b1.frequency.exponentialRampToValueAtTime(42, now + 0.22);
      g1.gain.setValueAtTime(0.62, now);
      g1.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      b1.connect(g1);
      g1.connect(this.masterGain);
      b1.start(now);
      b1.stop(now + 0.3);

      const b2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      b2.type = 'sawtooth';
      b2.frequency.setValueAtTime(92, now + 0.18);
      b2.frequency.exponentialRampToValueAtTime(48, now + 1.35);
      g2.gain.setValueAtTime(0.001, now + 0.18);
      g2.gain.linearRampToValueAtTime(0.46, now + 0.24);
      g2.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, now + 0.18);
      filter.frequency.exponentialRampToValueAtTime(140, now + 1.35);

      b2.connect(filter);
      filter.connect(g2);
      g2.connect(this.masterGain);
      b2.start(now + 0.18);
      b2.stop(now + 1.42);

      this.playTone(587.33, 'sine', 0.65, 0.18, 0.22);
      this.playTone(880.0, 'sine', 0.75, 0.16, 0.28);
    } catch (_) {}
  }

  /**
   * Hardcover Book Open: Crisp parchment page-rustle noise + resonant wood/silver chord
   */
  playDoorVaultOpen() {
    if (!this.enabled) return;
    this.init();
    this._playNoiseBurst({
      delay: 0,
      duration: 0.34,
      filterType: 'bandpass',
      freqStart: 750,
      freqEnd: 2600,
      q: 1.1,
      gainVal: 0.36
    });
    this.playTone(246.94, 'triangle', 0.22, 0.26, 0.02);
    this.playTone(493.88, 'sine', 0.28, 0.22, 0.08);
    this.playTone(739.99, 'sine', 0.4, 0.2, 0.15);
  }

  /**
   * Realistic Paper-Burn & Fire Crackle Sound (warm flame roar + sharp popping embers)
   */
  playPaperBurnSweep() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;
    try {
      // Sustained diagonal flame roar
      this._playNoiseBurst({
        delay: 0,
        duration: 2.9,
        filterType: 'bandpass',
        freqStart: 240,
        freqEnd: 880,
        q: 0.9,
        gainVal: 0.36
      });
      this._playNoiseBurst({
        delay: 0.35,
        duration: 2.5,
        filterType: 'lowpass',
        freqStart: 480,
        freqEnd: 180,
        q: 1.2,
        gainVal: 0.3
      });

      // Scattered sharp fire crackles & ember pops across 2.6 seconds
      for (let i = 0; i < 16; i++) {
        const crackleDelay = 0.08 + i * 0.16 + Math.random() * 0.12;
        this._playNoiseBurst({
          delay: crackleDelay,
          duration: 0.03 + Math.random() * 0.04,
          filterType: 'highpass',
          freqStart: 1600 + Math.random() * 2400,
          freqEnd: 900,
          q: 2.2,
          gainVal: 0.26 + Math.random() * 0.18
        });
      }
    } catch (_) {}
  }

  playKeyClick(pitch = 1120) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const jitter = (Math.random() - 0.5) * 140;
      osc.frequency.setValueAtTime(pitch + jitter, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.035);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.04);
      this._playNoiseBurst({
        delay: 0,
        duration: 0.02,
        filterType: 'highpass',
        freqStart: 2200,
        freqEnd: 1400,
        gainVal: 0.14
      });
    } catch (_) {}
  }

  playWarpTeleport() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(280, now);
      osc1.frequency.exponentialRampToValueAtTime(1600, now + 0.26);
      osc1.frequency.exponentialRampToValueAtTime(620, now + 0.52);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, now);

      gain1.gain.setValueAtTime(0.03, now);
      gain1.gain.linearRampToValueAtTime(0.28, now + 0.14);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.54);

      osc1.connect(filter);
      filter.connect(gain1);
      gain1.connect(this.masterGain);
      osc1.start(now);
      osc1.stop(now + 0.56);

      this._playNoiseBurst({
        delay: 0.02,
        duration: 0.42,
        filterType: 'bandpass',
        freqStart: 400,
        freqEnd: 2400,
        q: 1.5,
        gainVal: 0.28
      });
    } catch (_) {}
  }

  playHover() {
    this.playTone(720, 'triangle', 0.04, 0.12);
  }

  playClick() {
    this.playTone(780, 'sine', 0.08, 0.24);
  }

  playSuccessChime() {
    this.playTone(523.25, 'sine', 0.2, 0.25);
    this.playTone(659.25, 'sine', 0.22, 0.25, 0.07);
    this.playTone(783.99, 'sine', 0.3, 0.28, 0.14);
  }
}

export const audioEngine = new AudioEngine();
