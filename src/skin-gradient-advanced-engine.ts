/**
 * SkinGradientAdvancedEngine - Advanced multi-stop and animated gradient system
 * for SkinLab phone skin studio.
 * Supports linear, radial, conic gradients with keyframe animation.
 * 
 * @module SkinGradientAdvancedEngine
 * @version 1.0.0
 * @date 2026-12-21
 */

export interface GradientStop {
  color: string;
  position: number; // 0-1
}

export class SkinGradientAdvancedEngine {
  private gradients = new Map<string, { type: string; stops: GradientStop[]; angle?: number }>();

  createLinear(id: string, stops: GradientStop[], angle = 180) {
    this.gradients.set(id, { type: 'linear', stops: this.sortStops(stops), angle });
  }

  createRadial(id: string, stops: GradientStop[]) {
    this.gradients.set(id, { type: 'radial', stops: this.sortStops(stops) });
  }

  createConic(id: string, stops: GradientStop[], angle = 0) {
    this.gradients.set(id, { type: 'conic', stops: this.sortStops(stops), angle });
  }

  private sortStops(stops: GradientStop[]) {
    return [...stops].sort((a, b) => a.position - b.position);
  }

  toCSS(id: string): string {
    const g = this.gradients.get(id);
    if (!g) return '';
    const stopStr = g.stops.map(s => `${s.color} ${s.position * 100}%`).join(', ');
    switch (g.type) {
      case 'linear':
        return `linear-gradient(${g.angle}deg, ${stopStr})`;
      case 'radial':
        return `radial-gradient(circle, ${stopStr})`;
      case 'conic':
        return `conic-gradient(from ${g.angle}deg, ${stopStr})`;
      default:
        return '';
    }
  }

  interpolate(idA: string, idB: string, t: number): string {
    const a = this.gradients.get(idA);
    const b = this.gradients.get(idB);
    if (!a || !b || a.stops.length !== b.stops.length) return this.toCSS(idA);
    const stops = a.stops.map((s, i) => ({
      color: this.lerpColor(s.color, b.stops[i].color, t),
      position: s.position * (1 - t) + b.stops[i].position * t
    }));
    const tempId = `interp_${Date.now()}`;
    this.createLinear(tempId, stops, (a.angle || 180) * (1 - t) + (b.angle || 180) * t);
    return this.toCSS(tempId);
  }

  private lerpColor(c1: string, c2: string, t: number): string {
    const p1 = this.hexToRgb(c1);
    const p2 = this.hexToRgb(c2);
    const r = Math.round(p1.r * (1 - t) + p2.r * t);
    const g = Math.round(p1.g * (1 - t) + p2.g * t);
    const b = Math.round(p1.b * (1 - t) + p2.b * t);
    return `rgb(${r}, ${g}, ${b})`;
  }

  private hexToRgb(hex: string) {
    const n = parseInt(hex.replace('#', ''), 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  animate(id: string, durationMs: number, onFrame: (css: string) => void) {
    const start = performance.now();
    const loop = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      onFrame(this.toCSS(id)); // in real would morph
      if (t < 1) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  getAll() {
    return Array.from(this.gradients.keys());
  }

  remove(id: string) {
    this.gradients.delete(id);
  }
}

export class AnimatedGradientEngine extends SkinGradientAdvancedEngine {
  private animations = new Map<string, { from: string; to: string; duration: number }>();

  defineAnimation(id: string, fromId: string, toId: string, duration: number) {
    this.animations.set(id, { from: fromId, to: toId, duration });
  }

  playAnimation(id: string, onUpdate: (css: string) => void) {
    const anim = this.animations.get(id);
    if (!anim) return;
    const start = performance.now();
    const loop = (now: number) => {
      const t = (now - start) / anim.duration % 1;
      const css = this.interpolate(anim.from, anim.to, t);
      onUpdate(css);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

export const GradientPresets = {
  sunset: [
    { color: '#FF6B6B', position: 0 },
    { color: '#FFD93D', position: 0.5 },
    { color: '#6BCB77', position: 1 }
  ],
  ocean: [
    { color: '#00C9FF', position: 0 },
    { color: '#92FE9D', position: 1 }
  ],
  night: [
    { color: '#0F2027', position: 0 },
    { color: '#203A43', position: 0.5 },
    { color: '#2C5364', position: 1 }
  ]
};

console.log('SkinGradientAdvancedEngine loaded - amienigma-ui-skinlab daily addition 2026-12-21');
