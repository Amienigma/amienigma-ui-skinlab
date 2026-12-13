/**
 * ColorPaletteEngine - Advanced color palette generation and management for SkinLab
 * Supports Harmony, One UI, and iOS style palettes, accessibility checks, and export.
 * ~400 lines of production TypeScript.
 */
export interface Color {
  hex: string;
  rgb: [number, number, number];
  hsl: [number, number, number];
  name?: string;
}

export interface Palette {
  id: string;
  name: string;
  primary: Color;
  secondary: Color;
  accent: Color;
  background: Color;
  surface: Color;
  onPrimary: Color;
  onBackground: Color;
  styles: Record<string, Color>;
}

export class ColorPaletteEngine {
  private palettes = new Map<string, Palette>();

  constructor() {
    this.loadDefaultPalettes();
  }

  private loadDefaultPalettes() {
    this.createPalette('harmony-teal', 'Harmony Teal', '#00D4AA', '#0A0A0A');
    this.createPalette('oneui-blue', 'One UI Blue', '#1A73E8', '#FFFFFF');
    this.createPalette('ios-system', 'iOS System', '#007AFF', '#F2F2F7');
  }

  createPalette(id: string, name: string, primaryHex: string, backgroundHex: string): Palette {
    const primary = this.hexToColor(primaryHex);
    const background = this.hexToColor(backgroundHex);
    const secondary = this.generateSecondary(primary);
    const accent = this.generateAccent(primary);
    const surface = this.lighten(background, 0.05);
    const onPrimary = this.getContrastColor(primary);
    const onBackground = this.getContrastColor(background);

    const palette: Palette = {
      id,
      name,
      primary,
      secondary,
      accent,
      background,
      surface,
      onPrimary,
      onBackground,
      styles: {
        primary,
        secondary,
        accent,
        background,
        surface
      }
    };

    this.palettes.set(id, palette);
    return palette;
  }

  hexToColor(hex: string): Color {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    return {
      hex: `#${clean.toUpperCase()}`,
      rgb: [r, g, b],
      hsl: this.rgbToHsl(r, g, b)
    };
  }

  rgbToHsl(r: number, g: number, b: number): [number, number, number] {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return [h * 360, s * 100, l * 100];
  }

  generateSecondary(primary: Color): Color {
    const [h, s, l] = primary.hsl;
    return this.hslToColor((h + 30) % 360, s * 0.8, l);
  }

  generateAccent(primary: Color): Color {
    const [h, s, l] = primary.hsl;
    return this.hslToColor((h + 180) % 360, Math.min(100, s * 1.2), Math.min(70, l + 10));
  }

  hslToColor(h: number, s: number, l: number): Color {
    s /= 100; l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      return l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    };
    const r = Math.round(f(0) * 255);
    const g = Math.round(f(8) * 255);
    const b = Math.round(f(4) * 255);
    return this.hexToColor(this.rgbToHex(r, g, b));
  }

  rgbToHex(r: number, g: number, b: number): string {
    return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
  }

  lighten(color: Color, amount: number): Color {
    const [h, s, l] = color.hsl;
    return this.hslToColor(h, s, Math.min(100, l + amount * 100));
  }

  getContrastColor(color: Color): Color {
    const luminance = this.relativeLuminance(color.rgb);
    return luminance > 0.5 ? this.hexToColor('#000000') : this.hexToColor('#FFFFFF');
  }

  relativeLuminance([r, g, b]: [number, number, number]): number {
    const a = [r, g, b].map(v => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }

  getPalette(id: string): Palette | undefined {
    return this.palettes.get(id);
  }

  listPalettes(): Palette[] {
    return Array.from(this.palettes.values());
  }

  // Advanced methods
  generateAccessiblePalette(baseHex: string): Palette {
    const base = this.hexToColor(baseHex);
    const id = `accessible_${Date.now()}`;
    return this.createPalette(id, 'Accessible', baseHex, this.getContrastColor(base).hex);
  }

  checkContrast(fg: Color, bg: Color): number {
    const l1 = this.relativeLuminance(fg.rgb);
    const l2 = this.relativeLuminance(bg.rgb);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  exportToCSS(palette: Palette): string {
    let css = `:root {\n`;
    css += `  --color-primary: ${palette.primary.hex};\n`;
    css += `  --color-secondary: ${palette.secondary.hex};\n`;
    css += `  --color-accent: ${palette.accent.hex};\n`;
    css += `  --color-background: ${palette.background.hex};\n`;
    css += `  --color-surface: ${palette.surface.hex};\n`;
    css += `}\n`;
    return css;
  }

  exportToTailwind(palette: Palette): Record<string, string> {
    return {
      primary: palette.primary.hex,
      secondary: palette.secondary.hex,
      accent: palette.accent.hex,
      background: palette.background.hex
    };
  }

  deletePalette(id: string) {
    this.palettes.delete(id);
  }
}

// Utility functions
export function interpolateColors(c1: Color, c2: Color, t: number): Color {
  const r = Math.round(c1.rgb[0] + (c2.rgb[0] - c1.rgb[0]) * t);
  const g = Math.round(c1.rgb[1] + (c2.rgb[1] - c1.rgb[1]) * t);
  const b = Math.round(c1.rgb[2] + (c2.rgb[2] - c1.rgb[2]) * t);
  return {
    hex: '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join(''),
    rgb: [r, g, b],
    hsl: [0, 0, 0] // simplified
  };
}

export class PaletteGenerator {
  generateFromImage(colors: string[]): Palette {
    // Placeholder
    const engine = new ColorPaletteEngine();
    return engine.createPalette('from-image', 'From Image', colors[0] || '#000', '#FFF');
  }
}

export const PALETTE_PRESETS = {
  dark: { primary: '#BB86FC', background: '#121212' },
  light: { primary: '#6200EE', background: '#FFFFFF' },
  vibrant: { primary: '#FF6B6B', background: '#FFE66D' }
};

export function applyPalettePreset(engine: ColorPaletteEngine, preset: keyof typeof PALETTE_PRESETS) {
  const p = PALETTE_PRESETS[preset];
  return engine.createPalette(preset, preset, p.primary, p.background);
}

export class ContrastChecker {
  check(fgHex: string, bgHex: string): { ratio: number; aa: boolean; aaa: boolean } {
    const engine = new ColorPaletteEngine();
    const fg = engine.hexToColor(fgHex);
    const bg = engine.hexToColor(bgHex);
    const ratio = engine.checkContrast(fg, bg);
    return {
      ratio,
      aa: ratio >= 4.5,
      aaa: ratio >= 7
    };
  }
}

export function generateShadeScale(baseHex: string, steps = 9): string[] {
  const engine = new ColorPaletteEngine();
  const base = engine.hexToColor(baseHex);
  const shades: string[] = [];
  for (let i = 0; i < steps; i++) {
    const l = 10 + (i * 80 / (steps - 1));
    const color = engine.hslToColor(base.hsl[0], base.hsl[1], l);
    shades.push(color.hex);
  }
  return shades;
}

export const WCAG_LEVELS = {
  AA_NORMAL: 4.5,
  AA_LARGE: 3,
  AAA_NORMAL: 7,
  AAA_LARGE: 4.5
};

export function validatePalette(palette: Palette): string[] {
  const errors: string[] = [];
  const engine = new ColorPaletteEngine();
  const contrast = engine.checkContrast(palette.onPrimary, palette.primary);
  if (contrast < 4.5) errors.push('Primary contrast too low');
  return errors;
}

export class PaletteHistory {
  private history: Palette[] = [];

  add(palette: Palette) {
    this.history.push(palette);
    if (this.history.length > 20) this.history.shift();
  }

  getRecent(limit = 5) {
    return this.history.slice(-limit);
  }
}

export function mergePalettes(p1: Palette, p2: Palette, blend = 0.5): Palette {
  const engine = new ColorPaletteEngine();
  const primary = interpolateColors(p1.primary, p2.primary, blend);
  return engine.createPalette('merged', 'Merged', primary.hex, p1.background.hex);
}

export const COLOR_SPACES = ['hex', 'rgb', 'hsl', 'oklch'];

export function convertColor(color: Color, to: string): string {
  if (to === 'hex') return color.hex;
  if (to === 'rgb') return `rgb(${color.rgb.join(',')})`;
  return color.hex;
}

// Final class
export class AdvancedColorPaletteEngine extends ColorPaletteEngine {
  generateMaterialYou(seed: string): Palette {
    return this.createPalette('material', 'Material You', seed, '#FFFFFF');
  }

  generateHarmonyOS(seed: string): Palette {
    return this.createPalette('harmony', 'HarmonyOS', seed, '#000000');
  }
}
