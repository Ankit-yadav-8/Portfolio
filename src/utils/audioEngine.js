/**
 * Web Audio API Cinematic Sound Synthesizer
 * - Netflix-style Ta-Dum bass + Ice-Silver chord
 * - 4-Door Glass Vault mechanical chime
 * - Paper-Burn warm ember sweep
 * - Mechanical terminal key clicks & warp teleport sweep
 */

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.85, this.ctx.currentTime);

        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
        this.compressor.knee.setValueAtTime(15, this.ctx.currentTime);
        this.compressor.ratio.setValueAtTime(6, this.ctx.currentTime);
        this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
        this.compressor.release.setValueAtTime(0.12, this.ctx.currentTime);

        this.masterGain.connect(this.compressor);
        this.compressor.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggle() {
    this.init();
    this.enabled = !this.enabled;
    if (this.enabled) this.playSuccessChime();
    return this.enabled;
  }

  playTone(freq, type = 'sine', duration = 0.09, gainVal = 0.2) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (_) {}
  }

  playNetflixTaDum() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      // First deep thud
      const b1 = this.ctx.createOscillator();
      const g1 = this.ctx.createGain();
      b1.type = 'triangle';
      b1.frequency.setValueAtTime(110, now);
      b1.frequency.exponentialRampToValueAtTime(48, now + 0.18);
      g1.gain.setValueAtTime(0.45, now);
      g1.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      b1.connect(g1);
      g1.connect(this.masterGain);
      b1.start(now);
      b1.stop(now + 0.25);

      // Second iconic resonant boom + shimmer
      const b2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      b2.type = 'sawtooth';
      b2.frequency.setValueAtTime(86, now + 0.19);
      b2.frequency.exponentialRampToValueAtTime(52, now + 1.15);
      g2.gain.setValueAtTime(0.001, now + 0.18);
      g2.gain.linearRampToValueAtTime(0.32, now + 0.22);
      g2.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, now + 0.19);
      filter.frequency.exponentialRampToValueAtTime(160, now + 1.2);

      b2.connect(filter);
      filter.connect(g2);
      g2.connect(this.masterGain);
      b2.start(now + 0.19);
      b2.stop(now + 1.28);

      // Shimmer overtone chord
      setTimeout(() => this.playTone(523.25, 'sine', 0.45, 0.14), 220);
      setTimeout(() => this.playTone(783.99, 'sine', 0.55, 0.14), 280);
    } catch (_) {}
  }

  playDoorVaultOpen() {
    this.playTone(220, 'triangle', 0.18, 0.22);
    setTimeout(() => this.playTone(440, 'sine', 0.22, 0.18), 65);
    setTimeout(() => this.playTone(659.25, 'sine', 0.34, 0.18), 140);
  }

  playPaperBurnSweep() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.35);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.4);
    } catch (_) {}
  }

  playKeyClick(pitch = 1050) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const jitter = (Math.random() - 0.5) * 120;
      osc.frequency.setValueAtTime(pitch + jitter, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(320, this.ctx.currentTime + 0.03);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.03);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.03);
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
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(340, now);
      osc1.frequency.exponentialRampToValueAtTime(1450, now + 0.25);
      osc1.frequency.exponentialRampToValueAtTime(840, now + 0.45);
      gain1.gain.setValueAtTime(0.02, now);
      gain1.gain.linearRampToValueAtTime(0.24, now + 0.15);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
      osc1.connect(gain1);
      gain1.connect(this.masterGain);
      osc1.start(now);
      osc1.stop(now + 0.48);
    } catch (_) {}
  }

  playHover() {
    this.playTone(640, 'triangle', 0.035, 0.08);
  }

  playClick() {
    this.playTone(720, 'sine', 0.07, 0.18);
  }

  playSuccessChime() {
    this.playTone(523.25, 'sine', 0.18, 0.2);
    setTimeout(() => this.playTone(659.25, 'sine', 0.18, 0.2), 70);
    setTimeout(() => this.playTone(783.99, 'sine', 0.25, 0.22), 140);
  }
}

export const audioEngine = new AudioEngine();
