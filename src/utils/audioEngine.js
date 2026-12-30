/**
 * Cinema-Grade Organic Sound & Acoustic Score Synthesizer (Zero Robotic AI TTS)
 * - Master stereo DynamicsCompressor + warm Cinema Hall Delay bus (natural spatial tail)
 * - 3-Act Cinema Entry Score: Warm analog Rhodes prelude + footsteps -> mechanical builder cascade
 *   + heavy stone/steel door push -> radiant Ice-Silver harmonic pad portal swell
 * - Organic Foley Library: multi-crackling diagonal paper fire, liquid-glass droplet pops,
 *   hardcover leather creak + triple-page flutter, crystal skill shimmer, and tactile switches
 */

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryGain = null;
    this.wetBus = null;
    this.compressor = null;
    this.noiseBuffer = null;
    this.enabled = true;
    this._lastHoverAt = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
        const now = this.ctx.currentTime;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.enabled ? 1.15 : 0, now);

        this.dryGain = this.ctx.createGain();
        this.dryGain.gain.setValueAtTime(0.88, now);

        // Warm Cinema Hall feedback delay bus for organic room ambience
        const delay = this.ctx.createDelay(1.0);
        delay.delayTime.setValueAtTime(0.145, now);

        const dampFilter = this.ctx.createBiquadFilter();
        dampFilter.type = 'lowpass';
        dampFilter.frequency.setValueAtTime(1950, now);

        const feedback = this.ctx.createGain();
        feedback.gain.setValueAtTime(0.32, now);

        this.wetBus = this.ctx.createGain();
        this.wetBus.gain.setValueAtTime(0.34, now);

        this.wetBus.connect(delay);
        delay.connect(dampFilter);
        dampFilter.connect(feedback);
        feedback.connect(delay);
        dampFilter.connect(this.masterGain);

        this.dryGain.connect(this.masterGain);

        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-12, now);
        this.compressor.knee.setValueAtTime(14, now);
        this.compressor.ratio.setValueAtTime(5, now);
        this.compressor.attack.setValueAtTime(0.002, now);
        this.compressor.release.setValueAtTime(0.16, now);

        this.masterGain.connect(this.compressor);
        this.compressor.connect(this.ctx.destination);

        this.noiseBuffer = this._createNoiseBuffer(3.2);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  _route(node, reverbSend = 0.25) {
    if (!this.dryGain) return;
    node.connect(this.dryGain);
    if (reverbSend > 0 && this.wetBus) {
      const send = this.ctx.createGain();
      send.gain.setValueAtTime(reverbSend, this.ctx.currentTime);
      node.connect(send);
      send.connect(this.wetBus);
    }
  }

  _createNoiseBuffer(seconds = 3.0) {
    if (!this.ctx) return null;
    const length = Math.floor(this.ctx.sampleRate * seconds);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.34) * 0.65));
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
    gainVal = 0.35,
    reverb = 0.22
  }) {
    if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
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
      gain.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.035, duration * 0.22));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      this._route(gain, reverb);
      src.start(now, Math.random() * 0.5, duration + 0.05);
      src.stop(now + duration + 0.06);
    } catch (_) {}
  }

  // Warm analog voice note (dual detuned oscillators + lowpass bloom + cinema hall send)
  _playWarmNote(freq, { delay = 0, duration = 0.7, gainVal = 0.16, filterCut = 1800, reverb = 0.45 } = {}) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime + delay;
      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      o1.type = 'triangle';
      o2.type = 'sine';
      o1.frequency.setValueAtTime(freq, now);
      o2.frequency.setValueAtTime(freq * 1.0035, now);

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(filterCut * 1.6, now);
      lp.frequency.exponentialRampToValueAtTime(Math.max(240, filterCut * 0.45), now + duration);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gainVal, now + 0.028);
      g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      o1.connect(lp);
      o2.connect(lp);
      lp.connect(g);
      this._route(g, reverb);

      o1.start(now);
      o2.start(now);
      o1.stop(now + duration + 0.03);
      o2.stop(now + duration + 0.03);
    } catch (_) {}
  }

  stopSpeech() {
    // Kept for backwards API hygiene; triggers soft exit air-fade instead of any TTS
    if (this.enabled && this.ctx) {
      this._playNoiseBurst({
        delay: 0,
        duration: 0.28,
        filterType: 'bandpass',
        freqStart: 900,
        freqEnd: 280,
        q: 1.0,
        gainVal: 0.18
      });
    }
  }

  toggle() {
    this.init();
    this.enabled = !this.enabled;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.enabled ? 1.15 : 0, this.ctx.currentTime);
    }
    if (this.enabled) {
      this.playSuccessChime();
    }
    return this.enabled;
  }

  playTone(freq, type = 'sine', duration = 0.11, gainVal = 0.24, delay = 0, reverb = 0.25) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.012, duration * 0.2));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      this._route(gain, reverb);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  }

  /**
   * 3-Act Musical + Acoustic Cinema Entry Score (zero robotic voice):
   * - Act 1: Deep obsidian bass drop + warm Rhodes-style chord motif + footsteps
   * - Act 2: Full-stack builder mechanical key cascade + heavy vault doors sliding open
   * - Act 3: Expansive Ice-Silver & Burgundy horizon swell into the Hero world
   */
  playCinemaEntry() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    this.playNetflixTaDum();

    try {
      // Act 1 (0.0s - 1.1s): Warm Rhodes prelude notes + measured footsteps on stone
      this._playWarmNote(293.66, { delay: 0.16, duration: 0.9, gainVal: 0.14, filterCut: 1600, reverb: 0.55 }); // D4
      this._playWarmNote(369.99, { delay: 0.34, duration: 0.9, gainVal: 0.13, filterCut: 1700, reverb: 0.55 }); // F#4
      this._playWarmNote(440.0, { delay: 0.52, duration: 1.0, gainVal: 0.14, filterCut: 1850, reverb: 0.6 });  // A4
      this._playWarmNote(554.37, { delay: 0.72, duration: 1.1, gainVal: 0.13, filterCut: 2000, reverb: 0.62 }); // C#5

      // Crisp reverberant footsteps
      [0.32, 0.68, 1.04].forEach((stepT) => {
        this._playNoiseBurst({
          delay: stepT,
          duration: 0.12,
          filterType: 'lowpass',
          freqStart: 460,
          freqEnd: 95,
          q: 2.0,
          gainVal: 0.36,
          reverb: 0.48
        });
        this.playTone(88, 'sine', 0.11, 0.28, stepT, 0.35);
      });

      // Act 2 (~1.18s): Rapid Full-Stack keyboard cascade + Metallic latch click + Heavy Door Push
      [1.16, 1.24, 1.31, 1.38].forEach((kt, idx) => {
        this._playNoiseBurst({
          delay: kt,
          duration: 0.025,
          filterType: 'bandpass',
          freqStart: 2200 + idx * 240,
          freqEnd: 1400,
          q: 2.8,
          gainVal: 0.22,
          reverb: 0.38
        });
      });

      // Heavy obsidian doors groaning open + warm pressure rush
      this._playNoiseBurst({
        delay: 1.38,
        duration: 1.25,
        filterType: 'bandpass',
        freqStart: 140,
        freqEnd: 680,
        q: 1.7,
        gainVal: 0.44,
        reverb: 0.5
      });
      this.playTone(68, 'sawtooth', 1.05, 0.26, 1.4, 0.42);
      this.playTone(102, 'triangle', 0.85, 0.22, 1.45, 0.42);

      // Act 3 (1.9s -> 3.9s): Portal Immersion Bloom — radiant Dmaj9 acoustic crescendo
      this._playWarmNote(146.83, { delay: 1.9, duration: 2.1, gainVal: 0.22, filterCut: 950, reverb: 0.65 });  // D3
      this._playWarmNote(293.66, { delay: 2.0, duration: 2.0, gainVal: 0.16, filterCut: 1600, reverb: 0.65 }); // D4
      this._playWarmNote(440.0, { delay: 2.12, duration: 1.9, gainVal: 0.15, filterCut: 2100, reverb: 0.68 }); // A4
      this._playWarmNote(554.37, { delay: 2.24, duration: 1.8, gainVal: 0.14, filterCut: 2400, reverb: 0.7 }); // C#5
      this._playWarmNote(659.25, { delay: 2.38, duration: 1.7, gainVal: 0.14, filterCut: 2800, reverb: 0.75 }); // E5 (maj9 sheen)

      // Final portal light whoosh
      this._playNoiseBurst({
        delay: 3.1,
        duration: 1.0,
        filterType: 'bandpass',
        freqStart: 280,
        freqEnd: 2100,
        q: 0.85,
        gainVal: 0.32,
        reverb: 0.55
      });
    } catch (_) {}
  }

  playNetflixTaDum() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const b1 = this.ctx.createOscillator();
      const g1 = this.ctx.createGain();
      b1.type = 'triangle';
      b1.frequency.setValueAtTime(116, now);
      b1.frequency.exponentialRampToValueAtTime(42, now + 0.22);
      g1.gain.setValueAtTime(0.58, now);
      g1.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      b1.connect(g1);
      this._route(g1, 0.32);
      b1.start(now);
      b1.stop(now + 0.3);

      const b2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      b2.type = 'sawtooth';
      b2.frequency.setValueAtTime(92, now + 0.18);
      b2.frequency.exponentialRampToValueAtTime(48, now + 1.35);
      g2.gain.setValueAtTime(0.001, now + 0.18);
      g2.gain.linearRampToValueAtTime(0.42, now + 0.24);
      g2.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, now + 0.18);
      filter.frequency.exponentialRampToValueAtTime(135, now + 1.35);

      b2.connect(filter);
      filter.connect(g2);
      this._route(g2, 0.45);
      b2.start(now + 0.18);
      b2.stop(now + 1.42);
    } catch (_) {}
  }

  /**
   * Hardcover Book Open: Thick leather cover lift + triple parchment page-turn flutter + crystal bell
   */
  playDoorVaultOpen() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    // Leather spine creak
    this._playWarmNote(128, { delay: 0, duration: 0.18, gainVal: 0.24, filterCut: 420, reverb: 0.35 });
    // Triple rapid parchment page flutter
    [0.02, 0.09, 0.16].forEach((d, i) => {
      this._playNoiseBurst({
        delay: d,
        duration: 0.16,
        filterType: 'bandpass',
        freqStart: 900 + i * 320,
        freqEnd: 2400 + i * 260,
        q: 1.25,
        gainVal: 0.3 - i * 0.04,
        reverb: 0.4
      });
    });
    // Silver acoustic bloom
    this._playWarmNote(587.33, { delay: 0.12, duration: 0.55, gainVal: 0.14, filterCut: 2400, reverb: 0.58 });
    this._playWarmNote(880.0, { delay: 0.19, duration: 0.65, gainVal: 0.12, filterCut: 2800, reverb: 0.62 });
  }

  /**
   * Realistic Paper-Burn & Ember Bonfire Crackle (3.2s textured heat roar + 22 sharp ember snaps)
   */
  playPaperBurnSweep() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      // Soft ignition whump
      this.playTone(96, 'sine', 0.18, 0.24, 0, 0.3);
      // Warm diagonal flame rush
      this._playNoiseBurst({
        delay: 0.02,
        duration: 3.1,
        filterType: 'bandpass',
        freqStart: 220,
        freqEnd: 920,
        q: 0.85,
        gainVal: 0.34,
        reverb: 0.38
      });
      this._playNoiseBurst({
        delay: 0.3,
        duration: 2.8,
        filterType: 'lowpass',
        freqStart: 460,
        freqEnd: 165,
        q: 1.15,
        gainVal: 0.3,
        reverb: 0.3
      });

      // Scattered organic fire crackles & sizzling ember snaps
      for (let i = 0; i < 22; i++) {
        const crackleDelay = 0.06 + i * 0.14 + Math.random() * 0.1;
        this._playNoiseBurst({
          delay: crackleDelay,
          duration: 0.024 + Math.random() * 0.036,
          filterType: 'highpass',
          freqStart: 1700 + Math.random() * 2600,
          freqEnd: 850,
          q: 2.4,
          gainVal: 0.24 + Math.random() * 0.2,
          reverb: 0.32
        });
      }
    } catch (_) {}
  }

  /**
   * Liquid-Glass Droplet Plop for Hero Dots & Tactile Navigation
   */
  playDotSwitch() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(390, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.068);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.24, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.connect(g);
      this._route(g, 0.45);
      osc.start(now);
      osc.stop(now + 0.13);
    } catch (_) {}
  }

  playFilterSwitch() {
    if (!this.enabled) return;
    this.init();
    this._playNoiseBurst({
      delay: 0,
      duration: 0.075,
      filterType: 'bandpass',
      freqStart: 1200,
      freqEnd: 2100,
      q: 1.8,
      gainVal: 0.22,
      reverb: 0.25
    });
    this.playTone(540, 'triangle', 0.07, 0.16, 0, 0.25);
  }

  playSkillShimmer(pitchIndex = 0) {
    const scale = [587.33, 659.25, 739.99, 880.0]; // D major pentatonic
    const freq = scale[pitchIndex % scale.length];
    this._playWarmNote(freq, { delay: 0, duration: 0.32, gainVal: 0.08, filterCut: 2200, reverb: 0.55 });
  }

  playKeyClick(pitch = 1120) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const jitter = (Math.random() - 0.5) * 140;
      osc.frequency.setValueAtTime(pitch + jitter, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.032);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.034);
      osc.connect(gain);
      this._route(gain, 0.2);
      osc.start(now);
      osc.stop(now + 0.04);
      this._playNoiseBurst({
        delay: 0,
        duration: 0.02,
        filterType: 'highpass',
        freqStart: 2200,
        freqEnd: 1400,
        gainVal: 0.16,
        reverb: 0.18
      });
    } catch (_) {}
  }

  playWarpTeleport() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(260, now);
      osc1.frequency.exponentialRampToValueAtTime(1480, now + 0.26);
      osc1.frequency.exponentialRampToValueAtTime(587.33, now + 0.52);

      gain1.gain.setValueAtTime(0.03, now);
      gain1.gain.linearRampToValueAtTime(0.26, now + 0.14);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

      osc1.connect(gain1);
      this._route(gain1, 0.52);
      osc1.start(now);
      osc1.stop(now + 0.56);

      this._playNoiseBurst({
        delay: 0.02,
        duration: 0.44,
        filterType: 'bandpass',
        freqStart: 380,
        freqEnd: 2400,
        q: 1.4,
        gainVal: 0.3,
        reverb: 0.48
      });
    } catch (_) {}
  }

  playHover() {
    const nowMs = performance.now();
    if (nowMs - this._lastHoverAt < 90) return;
    this._lastHoverAt = nowMs;
    if (!this.enabled) return;
    this.init();
    this._playNoiseBurst({
      delay: 0,
      duration: 0.045,
      filterType: 'bandpass',
      freqStart: 1600,
      freqEnd: 2400,
      q: 2.2,
      gainVal: 0.09,
      reverb: 0.3
    });
  }

  playClick() {
    if (!this.enabled) return;
    this.init();
    this.playDotSwitch();
  }

  playSuccessChime() {
    if (!this.enabled) return;
    this.init();
    this._playWarmNote(523.25, { delay: 0, duration: 0.45, gainVal: 0.16, filterCut: 2200, reverb: 0.55 });    // C5
    this._playWarmNote(659.25, { delay: 0.07, duration: 0.48, gainVal: 0.15, filterCut: 2400, reverb: 0.55 }); // E5
    this._playWarmNote(783.99, { delay: 0.14, duration: 0.55, gainVal: 0.16, filterCut: 2600, reverb: 0.6 });  // G5
    this._playWarmNote(1046.5, { delay: 0.21, duration: 0.68, gainVal: 0.14, filterCut: 3000, reverb: 0.65 }); // C6
  }
}

export const audioEngine = new AudioEngine();
