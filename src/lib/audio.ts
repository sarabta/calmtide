import type { AmbientKind, Side, ToneKind } from './types';

/**
 * These sounds are synthesised with the Web Audio API: no audio files, no network.
 * The one exception is the recorded voice and music of box breathing (guided.ts).
 * Tones are short, soft and low in level; stereo placement carries the left/right cue,
 * so headphones are needed for audio stimulation to be bilateral.
 */
class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private glide: { osc: OscillatorNode; gain: GainNode; pan: StereoPannerNode } | null = null;
  private ambient: { src: AudioBufferSourceNode; gain: GainNode; lfo?: OscillatorNode; kind: AmbientKind } | null = null;
  private noise: AudioBuffer | null = null;

  private ensure(): { ctx: AudioContext; master: GainNode } {
    if (!this.ctx || !this.master) {
      this.ctx = new AudioContext({ latencyHint: 'interactive' });
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return { ctx: this.ctx, master: this.master };
  }

  /** One alternating tone on the given side. */
  tick(side: Side, tone: ToneKind, volume: number): void {
    if (volume <= 0) return;
    const { ctx, master } = this.ensure();
    const t = ctx.currentTime + 0.005;
    const pan = ctx.createStereoPanner();
    pan.pan.value = side === 'left' ? -0.92 : 0.92;
    const gain = ctx.createGain();
    gain.connect(pan).connect(master);
    const peak = 0.5 * volume;

    const env = (attack: number, decay: number, level = peak) => {
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, level), t + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    };
    const osc = (type: OscillatorType, freq: number, stopAfter: number, into: AudioNode = gain) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      o.connect(into);
      o.start(t);
      o.stop(t + stopAfter);
      return o;
    };

    switch (tone) {
      case 'soft': {
        env(0.03, 0.32);
        osc('sine', 196, 0.45);
        break;
      }
      case 'chime': {
        env(0.008, 0.9, peak * 0.8);
        osc('sine', 528, 1);
        const upper = ctx.createGain();
        upper.gain.value = 0.25;
        upper.connect(gain);
        osc('sine', 1056, 1, upper);
        break;
      }
      case 'drop': {
        env(0.006, 0.22);
        const o = osc('sine', 620, 0.3);
        o.frequency.exponentialRampToValueAtTime(240, t + 0.18);
        break;
      }
      case 'wood': {
        env(0.002, 0.07, peak * 0.9);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 900;
        filter.Q.value = 6;
        filter.connect(gain);
        osc('triangle', 440, 0.1, filter);
        break;
      }
    }
    // Free the per-tick nodes once the tone has rung out.
    window.setTimeout(() => {
      gain.disconnect();
      pan.disconnect();
    }, 1400);
  }

  /** One quiet centred bell: "time is up, continue when you are ready". */
  bell(volume: number): void {
    if (volume <= 0) return;
    const { ctx, master } = this.ensure();
    const t = ctx.currentTime + 0.005;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.28 * volume, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
    gain.connect(master);
    for (const [freq, level] of [
      [396, 1],
      [792, 0.3],
      [1188, 0.12],
    ] as const) {
      const part = ctx.createGain();
      part.gain.value = level;
      part.connect(gain);
      const o = ctx.createOscillator();
      o.frequency.value = freq;
      o.connect(part);
      o.start(t);
      o.stop(t + 2.3);
    }
    window.setTimeout(() => gain.disconnect(), 2600);
  }

  /** Centred cue for paced breathing: rises on the in-breath, falls on the out-breath. */
  breathCue(kind: 'in' | 'top-up' | 'hold' | 'out', volume: number): void {
    if (volume <= 0 || kind === 'hold') return;
    const { ctx, master } = this.ensure();
    const t = ctx.currentTime + 0.005;
    const [from, to, len] = kind === 'in' ? [196, 262, 0.7] : kind === 'top-up' ? [262, 294, 0.35] : [262, 174, 0.9];
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.3 * volume, t + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + len * 0.9);
    o.connect(gain).connect(master);
    o.start(t);
    o.stop(t + len + 0.05);
    window.setTimeout(() => gain.disconnect(), (len + 0.3) * 1000);
  }

  /** Continuous tone that travels with the dot. x in [-1, 1]. */
  setGlide(x: number | null, volume: number): void {
    if (x === null || volume <= 0) {
      if (this.glide && this.ctx) {
        const g = this.glide;
        const t = this.ctx.currentTime;
        g.gain.gain.cancelScheduledValues(t);
        g.gain.gain.setTargetAtTime(0, t, 0.08);
        g.osc.stop(t + 0.5);
        this.glide = null;
      }
      return;
    }
    const { ctx, master } = this.ensure();
    if (!this.glide) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = 174;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const pan = ctx.createStereoPanner();
      osc.connect(gain).connect(pan).connect(master);
      osc.start();
      this.glide = { osc, gain, pan };
    }
    const t = ctx.currentTime;
    this.glide.pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, x)) * 0.95, t, 0.02);
    this.glide.gain.gain.setTargetAtTime(0.22 * volume, t, 0.1);
  }

  private noiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noise) return this.noise;
    const seconds = 6;
    const buf = ctx.createBuffer(2, ctx.sampleRate * seconds, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < data.length; i++) {
        // Brown noise: integrated white noise, gently leaky so it stays centred.
        last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
        data[i] = last * 3.2;
      }
      // Cross-fade the tail into the head so the loop has no click.
      const fade = Math.floor(ctx.sampleRate * 0.25);
      for (let i = 0; i < fade; i++) {
        const k = i / fade;
        const tail = data.length - fade + i;
        data[tail] = data[tail]! * (1 - k) + data[i]! * k;
      }
    }
    this.noise = buf;
    return buf;
  }

  /** Optional background wash: 'ocean' swells slowly, 'brown' is steady. */
  setAmbient(kind: AmbientKind, volume: number): void {
    if (this.ambient && (kind === 'off' || this.ambient.kind !== kind)) {
      const a = this.ambient;
      const t = this.ctx!.currentTime;
      a.gain.gain.setTargetAtTime(0, t, 0.25);
      a.src.stop(t + 1.5);
      a.lfo?.stop(t + 1.5);
      this.ambient = null;
    }
    if (kind === 'off') return;
    const { ctx, master } = this.ensure();
    const level = 0.55 * Math.max(0, Math.min(1, volume));
    if (this.ambient) {
      this.ambient.gain.gain.setTargetAtTime(level, ctx.currentTime, 0.2);
      return;
    }
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(ctx);
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = kind === 'ocean' ? 700 : 420;
    const swell = ctx.createGain();
    swell.gain.value = kind === 'ocean' ? 0.6 : 1;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(level, ctx.currentTime, 0.6);
    src.connect(filter).connect(swell).connect(gain).connect(master);
    let lfo: OscillatorNode | undefined;
    if (kind === 'ocean') {
      // A wave roughly every nine seconds.
      lfo = ctx.createOscillator();
      lfo.frequency.value = 0.11;
      const depth = ctx.createGain();
      depth.gain.value = 0.4;
      lfo.connect(depth).connect(swell.gain);
      lfo.start();
    }
    src.start();
    this.ambient = { src, gain, lfo, kind };
  }

  /** Silence everything immediately (used by Stop & ground). */
  silence(): void {
    this.setGlide(null, 0);
    this.setAmbient('off', 0);
  }
}

export const audio = new AudioEngine();
