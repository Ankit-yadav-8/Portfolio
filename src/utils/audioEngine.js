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
    this._entryNodes = [];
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
    // Gracefully stop all active entry arena oscillators/buffers when user clicks Skip Intro
    if (this.ctx && this._entryNodes.length > 0) {
      const now = this.ctx.currentTime;
      this._entryNodes.forEach(({ gain, node }) => {
        try {
          if (gain && gain.gain) {
            gain.gain.cancelScheduledValues(now);
            gain.gain.setValueAtTime(gain.gain.value || 0.01, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
          }
          if (node && node.stop) {
            node.stop(now + 0.2);
          }
        } catch (_) {}
      });
      this._entryNodes = [];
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

  _trackEntryNode(node, gain) {
    this._entryNodes.push({ node, gain });
  }

  // Sculpted Stadium Brass / Tech Arena Pad Voice (rich stereo detune + opening filter swell)
  _playArenaPad(freq, { delay = 0, duration = 2.0, gainVal = 0.16, sweepFrom = 320, sweepTo = 2800, reverb = 0.65 } = {}) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime + delay;
      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      const o3 = this.ctx.createOscillator();
      o1.type = 'sawtooth';
      o2.type = 'sawtooth';
      o3.type = 'triangle';
      o1.frequency.setValueAtTime(freq * 0.996, now);
      o2.frequency.setValueAtTime(freq * 1.004, now);
      o3.frequency.setValueAtTime(freq * 0.5, now); // Octave sub body

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.Q.setValueAtTime(2.2, now);
      filter.frequency.setValueAtTime(sweepFrom, now);
      filter.frequency.exponentialRampToValueAtTime(sweepTo, now + duration * 0.62);
      filter.frequency.exponentialRampToValueAtTime(Math.max(400, sweepTo * 0.55), now + duration);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.28, duration * 0.18));
      g.gain.setValueAtTime(gainVal * 0.88, now + duration * 0.72);
      g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      o1.connect(filter);
      o2.connect(filter);
      o3.connect(filter);
      filter.connect(g);
      this._route(g, reverb);

      o1.start(now);
      o2.start(now);
      o3.start(now);
      o1.stop(now + duration + 0.04);
      o2.stop(now + duration + 0.04);
      o3.stop(now + duration + 0.04);
      this._trackEntryNode(o1, g);
      this._trackEntryNode(o2, g);
      this._trackEntryNode(o3, g);
    } catch (_) {}
  }

  /**
   * Continuous 4.6-Second "Welcome to the Tech Arena" Entrance Score & Foley
   * Plays actively from Play click continuously until the 3D bot finishes walking through the doors:
   * - 0.0s–1.3s: Stadium heartbeat sub-hits + Hologram telemetry pings + Boot footsteps
   * - 1.2s–2.6s: Pneumatic air-seal hiss + Hydraulic obsidian doors pushing open + Rising turbine sweep
   * - 2.2s–4.6s: Monumental Tech Arena synth-brass anthem + cyber energy arpeggio till bot exits light
   */
  playCinemaEntry() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    this._entryNodes = [];

    this.playNetflixTaDum();

    try {
      // 1. Stadium Arena Sub-Pulse Heartbeats (t = 0.0s, 0.9s, 1.85s, 2.8s)
      [0.0, 0.9, 1.85, 2.8].forEach((hb, idx) => {
        this._playWarmNote(55 - idx * 2, {
          delay: hb,
          duration: 0.48,
          gainVal: 0.34,
          filterCut: 260,
          reverb: 0.55
        });
      });

      // 2. Tech Telemetry Activation Pings (futuristic system lock-on as bot steps forward)
      [0.18, 0.32, 0.46, 0.85, 0.98].forEach((pt, idx) => {
        this.playTone(880 + idx * 220, 'sine', 0.09, 0.14, pt, 0.55);
      });

      // 3. Reverberant Arena Boot Footsteps matching bot stride toward doors & through portal
      [0.34, 0.72, 1.1, 2.45, 2.82, 3.18, 3.55, 3.92].forEach((stepT, i) => {
        const volScale = i < 3 ? 0.36 : 0.3;
        this._playNoiseBurst({
          delay: stepT,
          duration: 0.12,
          filterType: 'lowpass',
          freqStart: 480,
          freqEnd: 95,
          q: 2.1,
          gainVal: volScale,
          reverb: 0.52
        });
        this.playTone(84, 'sine', 0.11, 0.28, stepT, 0.38);
      });

      // 4. Heavy Tech Vault Doors Pushing Open (~1.25s – 2.7s): Pneumatic hiss + hydraulic drive + turbine riser
      this._playNoiseBurst({
        delay: 1.22,
        duration: 0.35,
        filterType: 'highpass',
        freqStart: 2400,
        freqEnd: 900,
        q: 1.8,
        gainVal: 0.28,
        reverb: 0.5
      });
      this._playNoiseBurst({
        delay: 1.35,
        duration: 1.45,
        filterType: 'bandpass',
        freqStart: 130,
        freqEnd: 780,
        q: 1.6,
        gainVal: 0.44,
        reverb: 0.55
      });
      this._playArenaPad(73.42, {
        delay: 1.25,
        duration: 1.6,
        gainVal: 0.22,
        sweepFrom: 180,
        sweepTo: 1200,
        reverb: 0.58
      });

      // 5. Monumental "Welcome to the Tech Arena" Anthem Swell (2.0s -> 4.65s — lasts till bot finishes walking!)
      this._playArenaPad(146.83, { delay: 1.95, duration: 2.7, gainVal: 0.19, sweepFrom: 260, sweepTo: 2400, reverb: 0.68 }); // D3
      this._playArenaPad(220.0,  { delay: 2.08, duration: 2.55, gainVal: 0.15, sweepFrom: 340, sweepTo: 2900, reverb: 0.7 }); // A3
      this._playArenaPad(293.66, { delay: 2.22, duration: 2.4, gainVal: 0.14, sweepFrom: 420, sweepTo: 3400, reverb: 0.72 }); // D4
      this._playArenaPad(369.99, { delay: 2.45, duration: 2.2, gainVal: 0.12, sweepFrom: 520, sweepTo: 3600, reverb: 0.75 }); // F#4

      // Rising Arena Spark Arpeggio through the bright doorway (2.6s – 4.2s)
      [
        { t: 2.55, f: 587.33 },
        { t: 2.82, f: 739.99 },
        { t: 3.1,  f: 880.0 },
        { t: 3.38, f: 1174.66 },
        { t: 3.68, f: 1318.51 }
      ].forEach((n) => {
        this._playWarmNote(n.f, { delay: n.t, duration: 0.95, gainVal: 0.13, filterCut: 2800, reverb: 0.72 });
      });

      // Continuous Arena Portal Energy Rush sustaining through 4.65s transition
      this._playNoiseBurst({
        delay: 2.85,
        duration: 1.8,
        filterType: 'bandpass',
        freqStart: 280,
        freqEnd: 2400,
        q: 0.85,
        gainVal: 0.34,
        reverb: 0.6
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
   * Liquid-Glass Droplet Plop for Tactile UI Clicks & Navigation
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
