/**
 * RendererEngine for SkinLab
 * Handles skin preview rendering, theme application, and export.
 * 2026-12-02 daily code addition.
 */

export class RendererEngine {
  private canvas: HTMLCanvasElement | null = null;
  private theme: any = {};

  setCanvas(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
  }

  applyTheme(theme: any) {
    this.theme = theme;
    this.render();
  }

  render() {
    if (!this.canvas) return;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = this.theme.background || '#000';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  exportImage(): string | null {
    return this.canvas ? this.canvas.toDataURL() : null;
  }

  reset() {
    this.theme = {};
    if (this.canvas) {
      const ctx = this.canvas.getContext('2d');
      ctx?.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}
