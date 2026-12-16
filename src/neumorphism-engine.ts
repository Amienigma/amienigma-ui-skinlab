/**
 * NeumorphismEngine for SkinLab
 * Generates soft UI (neumorphism) styles, shadows, and depth effects
 * for Harmony / One UI / iOS inspired phone skins.
 */

export interface NeumorphOptions {
  distance?: number;
  blur?: number;
  intensity?: number;
  lightSource?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  color?: string;
}

export class NeumorphismEngine {
  private defaults: NeumorphOptions = {
    distance: 8,
    blur: 16,
    intensity: 0.15,
    lightSource: 'top-left',
    color: '#e0e0e0'
  };

  generateShadow(options: NeumorphOptions = {}): string {
    const opts = { ...this.defaults, ...options };
    const { distance, blur, intensity, lightSource, color } = opts;
    const light = this.getLightShadow(lightSource!, distance!, blur!, intensity!, color!);
    const dark = this.getDarkShadow(lightSource!, distance!, blur!, intensity!, color!);
    return `${light}, ${dark}`;
  }

  private getLightShadow(source: string, dist: number, blur: number, intensity: number, color: string): string {
    const offset = this.getOffset(source, dist);
    return `${-offset.x}px ${-offset.y}px ${blur}px rgba(255,255,255,${intensity})`;
  }

  private getDarkShadow(source: string, dist: number, blur: number, intensity: number, color: string): string {
    const offset = this.getOffset(source, dist);
    return `${offset.x}px ${offset.y}px ${blur}px rgba(0,0,0,${intensity})`;
  }

  private getOffset(source: string, dist: number): {x: number, y: number} {
    switch (source) {
      case 'top-left': return { x: dist, y: dist };
      case 'top-right': return { x: -dist, y: dist };
      case 'bottom-left': return { x: dist, y: -dist };
      case 'bottom-right': return { x: -dist, y: -dist };
      default: return { x: dist, y: dist };
    }
  }

  applyToElement(element: HTMLElement, options?: NeumorphOptions) {
    element.style.boxShadow = this.generateShadow(options);
    element.style.background = options?.color || this.defaults.color;
    element.style.borderRadius = '16px';
  }

  generateCSSClass(name: string, options: NeumorphOptions = {}): string {
    const shadow = this.generateShadow(options);
    return `.${name} { box-shadow: ${shadow}; background: ${options.color || this.defaults.color}; border-radius: 16px; }`;
  }
}

export function createNeumorphismEngine() {
  return new NeumorphismEngine();
}

console.log('NeumorphismEngine loaded');
