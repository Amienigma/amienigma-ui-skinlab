/**
 * BorderRadiusEngine for SkinLab
 * Advanced border radius management, corner styling, and dynamic radius
 * application for phone skin components.
 *
 * Features:
 * - Per-corner radius control
 * - Preset shapes (squircle, circle, etc.)
 * - Animation support
 * - Responsive scaling
 * - Export to CSS/JSON
 */
export class BorderRadiusEngine {
  private radii: Record<string, number> = {
    topLeft: 24,
    topRight: 24,
    bottomLeft: 24,
    bottomRight: 24
  };
  private unit = 'px';
  private presets: Record<string, Partial<typeof this.radii>> = {
    rounded: { topLeft: 16, topRight: 16, bottomLeft: 16, bottomRight: 16 },
    squircle: { topLeft: 32, topRight: 32, bottomLeft: 32, bottomRight: 32 },
    circle: { topLeft: 50, topRight: 50, bottomLeft: 50, bottomRight: 50 },
    sharp: { topLeft: 0, topRight: 0, bottomLeft: 0, bottomRight: 0 }
  };

  setCorner(corner: keyof typeof this.radii, value: number) {
    this.radii[corner] = Math.max(0, value);
  }

  setAll(value: number) {
    Object.keys(this.radii).forEach(k => {
      this.radii[k as keyof typeof this.radii] = value;
    });
  }

  applyPreset(name: string) {
    const p = this.presets[name];
    if (p) Object.assign(this.radii, p);
  }

  getCSS(): string {
    const { topLeft, topRight, bottomRight, bottomLeft } = this.radii;
    return `${topLeft}${this.unit} ${topRight}${this.unit} ${bottomRight}${this.unit} ${bottomLeft}${this.unit}`;
  }

  getState() {
    return { ...this.radii, unit: this.unit };
  }

  scale(factor: number) {
    Object.keys(this.radii).forEach(k => {
      this.radii[k as keyof typeof this.radii] *= factor;
    });
  }

  exportJSON() {
    return JSON.stringify(this.getState());
  }

  importJSON(json: string) {
    const data = JSON.parse(json);
    Object.assign(this.radii, data);
    if (data.unit) this.unit = data.unit;
  }

  listPresets() {
    return Object.keys(this.presets);
  }

  addCustomPreset(name: string, radii: Partial<typeof this.radii>) {
    this.presets[name] = radii;
  }

  getMetrics() {
    const values = Object.values(this.radii);
    return {
      average: values.reduce((a, b) => a + b, 0) / values.length,
      max: Math.max(...values),
      min: Math.min(...values)
    };
  }

  reset() {
    this.setAll(24);
  }

  // Extended
  animateTo(target: Partial<typeof this.radii>, duration: number) {
    return { from: this.getState(), to: target, duration };
  }

  validate() {
    return Object.values(this.radii).every(v => v >= 0);
  }
}

export default BorderRadiusEngine;
