/**
 * ShadowEngine - Advanced shadow, elevation, and depth effects for SkinLab
 * Supports multi-layer shadows, colored shadows, and dynamic elevation.
 */

export interface ShadowLayer {
  offsetX: number;
  offsetY: number;
  blur: number;
  spread: number;
  color: string;
  opacity: number;
}

export interface ElevationConfig {
  level: number;
  shadows: ShadowLayer[];
}

export class ShadowEngine {
  private presets: Map<string, ElevationConfig> = new Map();

  constructor() {
    this._initializePresets();
  }

  private _initializePresets(): void {
    // Material Design inspired elevations
    this.presets.set('none', { level: 0, shadows: [] });
    
    this.presets.set('sm', {
      level: 1,
      shadows: [
        { offsetX: 0, offsetY: 1, blur: 2, spread: 0, color: '#000000', opacity: 0.05 }
      ]
    });

    this.presets.set('md', {
      level: 2,
      shadows: [
        { offsetX: 0, offsetY: 2, blur: 4, spread: -1, color: '#000000', opacity: 0.1 },
        { offsetX: 0, offsetY: 4, blur: 6, spread: -1, color: '#000000', opacity: 0.06 }
      ]
    });

    this.presets.set('lg', {
      level: 3,
      shadows: [
        { offsetX: 0, offsetY: 4, blur: 6, spread: -2, color: '#000000', opacity: 0.1 },
        { offsetX: 0, offsetY: 10, blur: 15, spread: -3, color: '#000000', opacity: 0.08 }
      ]
    });

    this.presets.set('xl', {
      level: 4,
      shadows: [
        { offsetX: 0, offsetY: 10, blur: 15, spread: -3, color: '#000000', opacity: 0.1 },
        { offsetX: 0, offsetY: 20, blur: 25, spread: -5, color: '#000000', opacity: 0.08 }
      ]
    });

    // Cybercore / dark romanticism style
    this.presets.set('neon', {
      level: 5,
      shadows: [
        { offsetX: 0, offsetY: 0, blur: 10, spread: 0, color: '#c21e6b', opacity: 0.4 },
        { offsetX: 0, offsetY: 0, blur: 20, spread: 0, color: '#164e57', opacity: 0.3 }
      ]
    });
  }

  /**
   * Get CSS box-shadow string for a preset
   */
  getShadowCSS(preset: string): string {
    const config = this.presets.get(preset);
    if (!config || config.shadows.length === 0) return 'none';

    return config.shadows.map(s => {
      const color = this._applyOpacity(s.color, s.opacity);
      return `${s.offsetX}px ${s.offsetY}px ${s.blur}px ${s.spread}px ${color}`;
    }).join(', ');
  }

  /**
   * Create custom elevation
   */
  createElevation(level: number, color: string = '#000000'): ElevationConfig {
    const intensity = level * 0.05;
    return {
      level,
      shadows: [
        {
          offsetX: 0,
          offsetY: level,
          blur: level * 2,
          spread: -level * 0.5,
          color,
          opacity: Math.min(0.3, intensity)
        }
      ]
    };
  }

  /**
   * Apply colored shadow (for neon effects)
   */
  getColoredShadow(color: string, intensity: number = 0.5): string {
    const blur = 10 + intensity * 20;
    return `0 0 ${blur}px ${this._applyOpacity(color, intensity)}`;
  }

  /**
   * Generate layered shadows for depth
   */
  getLayeredShadow(layers: number, baseColor: string = '#000000'): string {
    const shadows: string[] = [];
    for (let i = 1; i <= layers; i++) {
      const opacity = 0.05 + (i * 0.02);
      const blur = i * 3;
      const offset = i;
      shadows.push(`0 ${offset}px ${blur}px ${this._applyOpacity(baseColor, opacity)}`);
    }
    return shadows.join(', ');
  }

  /**
   * Get inset shadow
   */
  getInsetShadow(preset: string = 'md'): string {
    const outer = this.getShadowCSS(preset);
    if (outer === 'none') return 'inset 0 1px 2px rgba(0,0,0,0.1)';
    return `inset ${outer}`;
  }

  private _applyOpacity(color: string, opacity: number): string {
    // Simple hex to rgba conversion
    if (color.startsWith('#')) {
      const hex = color.slice(1);
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    }
    return color;
  }

  /**
   * List available presets
   */
  listPresets(): string[] {
    return Array.from(this.presets.keys());
  }

  /**
   * Register custom preset
   */
  registerPreset(name: string, config: ElevationConfig): void {
    this.presets.set(name, config);
  }

  /**
   * Generate style object for React
   */
  getStyle(preset: string): React.CSSProperties {
    return {
      boxShadow: this.getShadowCSS(preset)
    };
  }
}

export default ShadowEngine;
