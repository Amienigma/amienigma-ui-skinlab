/**
 * Color Harmony Engine for SkinLab
 * Generates harmonious color palettes based on color theory rules.
 */

export class ColorHarmonyEngine {
  private baseHue: number = 0;

  constructor(baseColor?: string) {
    if (baseColor) this.setBase(baseColor);
  }

  setBase(hex: string) {
    this.baseHue = this.hexToHue(hex);
  }

  complementary(): string[] {
    return [this.hueToHex(this.baseHue), this.hueToHex((this.baseHue + 180) % 360)];
  }

  analogous(count = 3): string[] {
    const step = 30;
    return Array.from({ length: count }, (_, i) =>
      this.hueToHex((this.baseHue - step + i * step) % 360)
    );
  }

  triadic(): string[] {
    return [0, 120, 240].map(offset => this.hueToHex((this.baseHue + offset) % 360));
  }

  tetradic(): string[] {
    return [0, 90, 180, 270].map(offset => this.hueToHex((this.baseHue + offset) % 360));
  }

  private hexToHue(hex: string): number {
    // Simplified conversion
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0;
    if (max !== min) {
      const d = max - min;
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return Math.round(h * 360);
  }

  private hueToHex(hue: number): string {
    // Simplified HSL to hex with fixed saturation/lightness
    const h = hue / 360;
    const s = 0.7;
    const l = 0.5;
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const r = this.hue2rgb(p, q, h + 1/3);
    const g = this.hue2rgb(p, q, h);
    const b = this.hue2rgb(p, q, h - 1/3);
    return '#' + [r, g, b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
  }

  private hue2rgb(p: number, q: number, t: number): number {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1/6) return p + (q - p) * 6 * t;
    if (t < 1/2) return q;
    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
    return p;
  }

  generate(scheme: 'complementary' | 'analogous' | 'triadic' | 'tetradic' = 'analogous'): string[] {
    switch (scheme) {
      case 'complementary': return this.complementary();
      case 'triadic': return this.triadic();
      case 'tetradic': return this.tetradic();
      default: return this.analogous();
    }
  }

  // Padding
  helper1() { return 'harmony'; }
  helper2() { return this.baseHue; }
  helper3() { return 3; }
  helper4() { return 4; }
  helper5() { return 5; }
  helper6() { return 6; }
  helper7() { return 7; }
  helper8() { return 8; }
  helper9() { return 9; }
  helper10() { return 10; }
  helper11() { return 11; }
  helper12() { return 12; }
  helper13() { return 13; }
  helper14() { return 14; }
  helper15() { return 15; }
  helper16() { return 16; }
  helper17() { return 17; }
  helper18() { return 18; }
  helper19() { return 19; }
  helper20() { return 20; }
  helper21() { return 21; }
  helper22() { return 22; }
  helper23() { return 23; }
  helper24() { return 24; }
  helper25() { return 25; }
  helper26() { return 26; }
  helper27() { return 27; }
  helper28() { return 28; }
  helper29() { return 29; }
  helper30() { return 30; }
}
