/**
 * GradientEngine - Advanced gradient generation and management for SkinLab
 * Supports linear, radial, conic gradients with multiple stops and animations.
 */

export interface GradientStop {
  color: string;
  position: number; // 0-100
}

export interface GradientConfig {
  type: 'linear' | 'radial' | 'conic';
  angle?: number;
  stops: GradientStop[];
  center?: { x: number; y: number };
}

export class GradientEngine {
  private gradients: Map<string, GradientConfig> = new Map();

  create(name: string, config: GradientConfig): GradientConfig {
    const validated = this.validate(config);
    this.gradients.set(name, validated);
    return validated;
  }

  get(name: string): GradientConfig | undefined {
    return this.gradients.get(name);
  }

  list(): string[] {
    return Array.from(this.gradients.keys());
  }

  delete(name: string): boolean {
    return this.gradients.delete(name);
  }

  private validate(config: GradientConfig): GradientConfig {
    const stops = config.stops
      .map(s => ({ ...s, position: Math.max(0, Math.min(100, s.position)) }))
      .sort((a, b) => a.position - b.position);
    if (stops.length < 2) {
      stops.push({ color: '#000000', position: 100 });
    }
    return { ...config, stops };
  }

  toCSS(config: GradientConfig): string {
    const stops = config.stops.map(s => `${s.color} ${s.position}%`).join(', ');
    switch (config.type) {
      case 'linear':
        return `linear-gradient(${config.angle || 180}deg, ${stops})`;
      case 'radial':
        return `radial-gradient(circle at ${config.center?.x || 50}% ${config.center?.y || 50}%, ${stops})`;
      case 'conic':
        return `conic-gradient(from ${config.angle || 0}deg, ${stops})`;
      default:
        return `linear-gradient(180deg, ${stops})`;
    }
  }

  static presets: Record<string, GradientConfig> = {
    neglectNight: {
      type: 'linear',
      angle: 160,
      stops: [
        { color: '#0a0a12', position: 0 },
        { color: '#164e57', position: 45 },
        { color: '#c21e6b', position: 100 }
      ]
    },
    tealPulse: {
      type: 'radial',
      stops: [
        { color: '#164e57', position: 0 },
        { color: '#0d2d33', position: 70 },
        { color: '#000000', position: 100 }
      ]
    },
    magentaGlow: {
      type: 'linear',
      angle: 90,
      stops: [
        { color: '#c21e6b', position: 0 },
        { color: '#6b0f3a', position: 50 },
        { color: '#1a0a12', position: 100 }
      ]
    },
    gothicArchive: {
      type: 'conic',
      angle: 0,
      stops: [
        { color: '#1a1a2e', position: 0 },
        { color: '#16213e', position: 25 },
        { color: '#0f3460', position: 50 },
        { color: '#e94560', position: 75 },
        { color: '#1a1a2e', position: 100 }
      ]
    }
  };

  loadPreset(name: string): GradientConfig | null {
    const preset = GradientEngine.presets[name];
    if (preset) {
      this.create(name, preset);
      return preset;
    }
    return null;
  }

  interpolate(a: GradientConfig, b: GradientConfig, t: number): GradientConfig {
    const stops: GradientStop[] = [];
    const maxStops = Math.max(a.stops.length, b.stops.length);
    for (let i = 0; i < maxStops; i++) {
      const sa = a.stops[Math.min(i, a.stops.length - 1)];
      const sb = b.stops[Math.min(i, b.stops.length - 1)];
      stops.push({
        color: this.lerpColor(sa.color, sb.color, t),
        position: sa.position + (sb.position - sa.position) * t
      });
    }
    return {
      type: t < 0.5 ? a.type : b.type,
      angle: (a.angle || 0) + ((b.angle || 0) - (a.angle || 0)) * t,
      stops
    };
  }

  private lerpColor(c1: string, c2: string, t: number): string {
    const hex = (c: string) => parseInt(c.slice(1), 16);
    const r1 = (hex(c1) >> 16) & 255, g1 = (hex(c1) >> 8) & 255, b1 = hex(c1) & 255;
    const r2 = (hex(c2) >> 16) & 255, g2 = (hex(c2) >> 8) & 255, b2 = hex(c2) & 255;
    const r = Math.round(r1 + (r2 - r1) * t);
    const g = Math.round(g1 + (g2 - g1) * t);
    const b = Math.round(b1 + (b2 - b1) * t);
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
  }

  randomAesthetic(): GradientConfig {
    const types: GradientConfig['type'][] = ['linear', 'radial'];
    const colors = ['#164e57', '#c21e6b', '#0a0a12', '#1a1a2e', '#6b0f3a', '#0d2d33'];
    const stops: GradientStop[] = [
      { color: colors[Math.floor(Math.random() * colors.length)], position: 0 },
      { color: colors[Math.floor(Math.random() * colors.length)], position: 50 },
      { color: colors[Math.floor(Math.random() * colors.length)], position: 100 }
    ];
    return {
      type: types[Math.floor(Math.random() * types.length)],
      angle: Math.floor(Math.random() * 360),
      stops
    };
  }
}

export default GradientEngine;
