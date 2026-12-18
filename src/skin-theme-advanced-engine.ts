/**
 * SkinThemeAdvancedEngine
 * Advanced theme generation and management for SkinLab.
 * Supports dynamic color schemes, gradient generation, and export to various formats.
 */

export interface ThemeConfig {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  mode: 'light' | 'dark' | 'auto';
}

export class SkinThemeAdvancedEngine {
  private themes: Map<string, ThemeConfig> = new Map();

  constructor() {
    this.loadDefaultThemes();
  }

  private loadDefaultThemes() {
    this.themes.set('night', {
      primary: '#164e57',
      secondary: '#c21e6b',
      accent: '#ff6b9d',
      background: '#0a0a0a',
      text: '#ffffff',
      mode: 'dark'
    });
    this.themes.set('day', {
      primary: '#3b82f6',
      secondary: '#10b981',
      accent: '#f59e0b',
      background: '#ffffff',
      text: '#1f2937',
      mode: 'light'
    });
  }

  generateTheme(baseColor: string, mode: 'light' | 'dark' = 'dark'): ThemeConfig {
    // Simple generation based on base color
    const hsl = this.hexToHsl(baseColor);
    return {
      primary: baseColor,
      secondary: this.hslToHex((hsl.h + 120) % 360, hsl.s, hsl.l),
      accent: this.hslToHex((hsl.h + 180) % 360, Math.min(100, hsl.s + 20), hsl.l),
      background: mode === 'dark' ? '#0a0a0a' : '#ffffff',
      text: mode === 'dark' ? '#ffffff' : '#1f2937',
      mode
    };
  }

  applyTheme(name: string, element?: HTMLElement) {
    const theme = this.themes.get(name);
    if (!theme) return;
    const target = element || document.documentElement;
    target.style.setProperty('--primary', theme.primary);
    target.style.setProperty('--secondary', theme.secondary);
    target.style.setProperty('--accent', theme.accent);
    target.style.setProperty('--background', theme.background);
    target.style.setProperty('--text', theme.text);
  }

  exportToCSS(name: string): string {
    const theme = this.themes.get(name);
    if (!theme) return '';
    return `:root {
  --primary: ${theme.primary};
  --secondary: ${theme.secondary};
  --accent: ${theme.accent};
  --background: ${theme.background};
  --text: ${theme.text};
}`;
  }

  saveTheme(name: string, config: ThemeConfig) {
    this.themes.set(name, config);
  }

  getThemes(): string[] {
    return Array.from(this.themes.keys());
  }

  private hexToHsl(hex: string): { h: number; s: number; l: number } {
    // Simplified conversion
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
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
    return { h: h * 360, s: s * 100, l: l * 100 };
  }

  private hslToHex(h: number, s: number, l: number): string {
    // Simplified
    return `#${Math.round(h).toString(16).padStart(2, '0')}${Math.round(s).toString(16).padStart(2, '0')}${Math.round(l).toString(16).padStart(2, '0')}`;
  }
}

export default SkinThemeAdvancedEngine;
