/* ============================================================
   MYKEL — ambient room
   A quiet synthesized wind, a low pad, and the occasional dust.
   Muted by default. No audio files required.
   ============================================================ */

let engine = null;

class Ambient {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.playing = false;
    this.nodes = [];
  }

  async build() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error('Web Audio is unavailable');
    this.ctx = new AudioCtx();
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(ctx.destination);

    // A slow, filtered wind. The noise buffer is generated once.
    const seconds = 4;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = last * .985 + white * .015;
      data[i] = last * 2.8;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = 520;
    noiseFilter.Q.value = .8;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = .12;
    noise.connect(noiseFilter).connect(noiseGain).connect(this.master);

    // A very low pad, two voices, slightly detuned.
    const padGain = ctx.createGain();
    padGain.gain.value = .045;
    padGain.connect(this.master);
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 240;
    padFilter.Q.value = 2;
    padFilter.connect(padGain);

    const freqs = [55, 82.5, 110];
    for (const [i, freq] of freqs.entries()) {
      const osc = ctx.createOscillator();
      osc.type = i === 2 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = i === 1 ? -7 : i === 2 ? 5 : 0;
      const g = ctx.createGain();
      g.gain.value = i === 0 ? .45 : i === 1 ? .18 : .1;
      osc.connect(g).connect(padFilter);
      osc.start();
      this.nodes.push(osc);
    }

    // Slow filter movement, like a window opening and closing.
    const lfo = ctx.createOscillator();
    lfo.frequency.value = .035;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 120;
    lfo.connect(lfoGain).connect(noiseFilter.frequency);
    lfo.start();
    this.nodes.push(lfo, noise);

    this.dustTimer = null;
  }

  async toggle() {
    if (!this.ctx) await this.build();
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    this.playing = !this.playing;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(this.playing ? .5 : 0, now + (this.playing ? 2.4 : .7));
    if (!this.playing && this.dustTimer) {
      clearTimeout(this.dustTimer);
      this.dustTimer = null;
    } else if (this.playing) {
      const tick = () => {
        if (!this.playing) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = 1000 + Math.random() * 2600;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(.005, t + .004);
        gain.gain.exponentialRampToValueAtTime(.0001, t + .05);
        osc.connect(gain).connect(this.master);
        osc.start(t);
        osc.stop(t + .06);
        this.dustTimer = setTimeout(tick, 1400 + Math.random() * 4200);
      };
      tick();
    }
    return this.playing;
  }

  stop() {
    if (!this.ctx || !this.playing) return;
    this.playing = false;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0, now + .6);
    if (this.dustTimer) clearTimeout(this.dustTimer);
  }
}

export function getAmbient() {
  if (!engine) engine = new Ambient();
  return engine;
}

export async function toggleAmbient() {
  return getAmbient().toggle();
}
