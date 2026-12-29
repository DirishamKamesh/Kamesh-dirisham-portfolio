'use client';

// Restrained, optional Web Audio tactile click synthesizer.
// Strictly OFF by default. Never plays unless explicitly enabled by user action.

class TactileAudioController {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  isEnabled() {
    return this.enabled;
  }

  setEnabled(next) {
    this.enabled = next;
    if (next) {
      this.playSubtleTick(660);
    }
    return this.enabled;
  }

  playSubtleTick(frequency = 520) {
    if (!this.enabled || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.028);

      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.03);
    } catch {
      // Ignore audio errors on restricted environments
    }
  }
}

export const soundController = new TactileAudioController();
