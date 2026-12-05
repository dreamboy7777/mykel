/* ============================================================
   MYKEL — petal engine
   A small, deliberately unscientific drift of roses and lilacs.
   ============================================================ */

import { getState } from './store.js';
import { prefersReducedMotion } from './utils.js';

const PALETTES = [
  [184, 29, 58],
  [220, 208, 232],
  [232, 197, 206],
  [230, 194, 139],
  [217, 167, 176]
];

export class PetalEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.petals = [];
    this.running = false;
    this.raf = null;
    this.pointer = { x: -1000, y: -1000, active: false };
    this.last = 0;
    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.reduced = prefersReducedMotion();
    this.onResize = this.resize.bind(this);
    this.onMove = this.pointerMove.bind(this);
    this.onLeave = () => { this.pointer.active = false; };
    this.onVisibility = () => {
      if (document.hidden) this.pause();
      else this.start();
    };
    window.addEventListener('resize', this.onResize);
    window.addEventListener('pointermove', this.onMove, { passive: true });
    window.addEventListener('pointerleave', this.onLeave);
    document.addEventListener('visibilitychange', this.onVisibility);
    this.resize();
    this.rebuild();
    this.start();
  }

  get settings() {
    const s = getState().atmosphere || {};
    return {
      count: Math.max(0, Math.min(60, s.petals ?? 34)),
      speed: Math.max(.2, Math.min(3, s.speed ?? 1)),
      grain: s.grain ?? .045
    };
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.width = Math.max(1, rect.width);
    this.height = Math.max(1, rect.height);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  rebuild() {
    const { count } = this.settings;
    const mobile = this.width < 760;
    const target = Math.round(count * (mobile ? .55 : 1));
    this.petals = Array.from({ length: target }, (_, i) => this.makePetal(i));
  }

  makePetal(i) {
    const depth = Math.random();
    const color = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    const size = depth < .18
      ? 12 + Math.random() * 16
      : depth > .82
        ? 4 + Math.random() * 5
        : 7 + Math.random() * 10;
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      depth,
      size,
      color,
      alpha: .22 + Math.random() * .45,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - .5) * .006,
      drift: .12 + Math.random() * .38,
      sway: 10 + Math.random() * 30,
      phase: Math.random() * Math.PI * 2,
      vx: 0,
      vy: 0,
      seed: i
    };
  }

  pointerMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = e.clientX - rect.left;
    this.pointer.y = e.clientY - rect.top;
    this.pointer.active = this.pointer.x >= 0 && this.pointer.y >= 0 && this.pointer.x <= rect.width && this.pointer.y <= rect.height;
  }

  start() {
    if (this.running || this.reduced || !this.petals.length) return;
    this.running = true;
    this.last = performance.now();
    const loop = now => {
      if (!this.running) return;
      const dt = Math.min(48, now - this.last);
      this.last = now;
      this.step(dt);
      this.draw();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  pause() {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
  }

  step(dt) {
    const speed = this.settings.speed;
    const f = dt / 16.667;
    for (const p of this.petals) {
      const depthSpeed = .35 + p.depth * 1.15;
      p.phase += .006 * f;
      p.rot += p.spin * f;
      p.y += p.drift * depthSpeed * speed * f;
      p.x += Math.sin(p.phase) * .16 * speed * f;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= .94;
      p.vy *= .94;

      if (this.pointer.active) {
        const dx = p.x - this.pointer.x;
        const dy = p.y - this.pointer.y;
        const d2 = dx * dx + dy * dy;
        const radius = 90 + p.size * 4;
        if (d2 < radius * radius && d2 > .01) {
          const d = Math.sqrt(d2);
          const force = (1 - d / radius) * .9;
          p.vx += (dx / d) * force;
          p.vy += (dy / d) * force;
        }
      }

      if (p.y > this.height + 40) {
        p.y = -40;
        p.x = Math.random() * this.width;
      }
      if (p.x < -50) p.x = this.width + 40;
      if (p.x > this.width + 50) p.x = -40;
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);
    for (const p of this.petals) {
      const [r, g, b] = p.color;
      const isForeground = p.depth < .22;
      const isBackground = p.depth > .8;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const scale = isForeground ? 1.15 : isBackground ? .7 : 1;
      ctx.scale(scale, scale);
      if (isForeground) ctx.filter = 'blur(3px)';
      else if (isBackground) ctx.filter = 'blur(.6px)';
      else ctx.filter = 'none';
      const grad = ctx.createLinearGradient(0, -p.size, 0, p.size);
      grad.addColorStop(0, `rgba(${r},${g},${b},${p.alpha * .95})`);
      grad.addColorStop(.55, `rgba(${r},${g},${b},${p.alpha * .7})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},${p.alpha * .12})`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * .82, -p.size * .52, p.size * .66, p.size * .42, 0, p.size);
      ctx.bezierCurveTo(-p.size * .66, p.size * .42, -p.size * .82, -p.size * .52, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }
    ctx.filter = 'none';
  }

  refresh() {
    this.rebuild();
    if (!this.reduced) this.start();
  }

  destroy() {
    this.pause();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerleave', this.onLeave);
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.ctx.clearRect(0, 0, this.width, this.height);
  }
}
