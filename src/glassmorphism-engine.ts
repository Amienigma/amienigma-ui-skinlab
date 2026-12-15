/**
 * GlassmorphismEngine - Advanced glass, blur, and frosted effects for SkinLab
 */
export class GlassmorphismEngine {
  private blurRadius = 20;
  private opacity = 0.25;
  private borderOpacity = 0.3;
  private saturation = 1.2;
  private brightness = 1.1;

  constructor(options: Partial<{ blur: number; opacity: number }> = {}) {
    if (options.blur) this.blurRadius = options.blur;
    if (options.opacity) this.opacity = options.opacity;
  }

  generateCSS(selector = '.glass'): string {
    return `
${selector} {
  background: rgba(255, 255, 255, ${this.opacity});
  backdrop-filter: blur(${this.blurRadius}px) saturate(${this.saturation}) brightness(${this.brightness});
  -webkit-backdrop-filter: blur(${this.blurRadius}px) saturate(${this.saturation}) brightness(${this.brightness});
  border: 1px solid rgba(255, 255, 255, ${this.borderOpacity});
  border-radius: 16px;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
}
`.trim();
  }

  setBlur(radius: number) {
    this.blurRadius = Math.max(0, Math.min(100, radius));
  }

  setOpacity(op: number) {
    this.opacity = Math.max(0, Math.min(1, op));
  }

  setSaturation(s: number) {
    this.saturation = Math.max(0.5, Math.min(3, s));
  }

  applyToElement(el: HTMLElement) {
    el.style.background = `rgba(255,255,255,${this.opacity})`;
    el.style.backdropFilter = `blur(${this.blurRadius}px) saturate(${this.saturation})`;
    el.style.border = `1px solid rgba(255,255,255,${this.borderOpacity})`;
    el.style.borderRadius = '16px';
  }

  createPreset(name: string) {
    return {
      name,
      blur: this.blurRadius,
      opacity: this.opacity,
      borderOpacity: this.borderOpacity,
      saturation: this.saturation,
      brightness: this.brightness,
      css: this.generateCSS()
    };
  }

  loadPreset(preset: any) {
    this.blurRadius = preset.blur ?? this.blurRadius;
    this.opacity = preset.opacity ?? this.opacity;
    this.borderOpacity = preset.borderOpacity ?? this.borderOpacity;
    this.saturation = preset.saturation ?? this.saturation;
    this.brightness = preset.brightness ?? this.brightness;
  }

  getDarkModeVariant() {
    const originalOp = this.opacity;
    this.opacity = 0.15;
    const css = this.generateCSS('.glass-dark');
    this.opacity = originalOp;
    return css.replace('rgba(255, 255, 255', 'rgba(20, 20, 30');
  }
}
