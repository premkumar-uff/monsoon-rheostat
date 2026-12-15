class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  playTone(freq, duration, type = 'sine', gainVal = 0.12, slideTo = null) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  dial() { this.playTone(360, 0.06, 'triangle', 0.12, 460); }
  mirror() { this.playTone(520, 0.1, 'sine', 0.12, 680); }
  deliver() { this.playTone(660, 0.14, 'sine', 0.14, 880); }
  win() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 0.2, 'triangle', 0.14), i * 85);
    });
  }
  lose() {
    [280, 210, 140].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 0.22, 'sawtooth', 0.12), i * 100);
    });
  }
}

export const sound = new SoundEngine();
