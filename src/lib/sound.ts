// Lightweight synthesized Web Audio 8-bit SFX & optional ambient pulse

class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = false;
  private loopTimer: number | null = null;
  private step = 0;

  private ensureCtx(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) this.ctx = new Ctx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.play("powerup");
      this.startLoop();
    } else {
      this.stopLoop();
    }
    return this.enabled;
  }

  public play(kind: "tap" | "select" | "open" | "close" | "theme" | "copy" | "powerup" | "place" | "sparkle") {
    if (!this.enabled && kind !== "powerup") return;
    const ctx = this.ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const tone = (freq: number, dur: number, type: OscillatorType = "triangle", delay = 0, vol = 0.04) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(vol, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur);
    };

    switch (kind) {
      case "tap":
        tone(520, 0.04, "sine", 0, 0.03);
        break;
      case "select":
        tone(660, 0.06, "triangle", 0, 0.035);
        break;
      case "open":
        tone(440, 0.06, "triangle", 0, 0.035);
        tone(660, 0.08, "triangle", 0.05, 0.035);
        break;
      case "close":
        tone(520, 0.06, "triangle", 0, 0.03);
        tone(340, 0.07, "triangle", 0.04, 0.03);
        break;
      case "theme":
        tone(587, 0.06, "sine", 0, 0.035);
        tone(880, 0.09, "sine", 0.05, 0.03);
        break;
      case "copy":
        tone(784, 0.06, "triangle", 0, 0.04);
        tone(1046, 0.09, "triangle", 0.06, 0.04);
        break;
      case "place":
        tone(392, 0.05, "square", 0, 0.025);
        tone(523, 0.08, "triangle", 0.04, 0.035);
        break;
      case "powerup":
        tone(523, 0.06, "triangle", 0, 0.035);
        tone(659, 0.06, "triangle", 0.06, 0.035);
        tone(784, 0.1, "triangle", 0.12, 0.04);
        break;
      case "sparkle":
        [587, 740, 880, 1175].forEach((f, i) => tone(f, 0.07, "sine", i * 0.045, 0.03));
        break;
    }
  }

  private startLoop() {
    if (this.loopTimer) return;
    const notes = [261.6, 329.6, 392.0, 493.9, 392.0, 329.6, 293.7, 349.2];
    this.loopTimer = window.setInterval(() => {
      if (!this.enabled) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(notes[this.step % notes.length], now);
      gain.gain.setValueAtTime(0.012, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
      this.step++;
    }, 380);
  }

  private stopLoop() {
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }
}

export const sfx = new SoundEngine();
