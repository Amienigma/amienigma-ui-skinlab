/**
 * SkinTransitionEngine - Smooth skin transitions for SkinLab
 * Handles cross-fades, morphs, and theme switching animations.
 * Daily addition 2026-12-19
 */

export class SkinTransitionEngine {
  private currentSkin: string | null = null;
  private transitionDuration: number = 300;
  private isTransitioning: boolean = false;

  constructor(duration: number = 300) {
    this.transitionDuration = duration;
  }

  async transitionTo(skinId: string, renderFn: (progress: number) => void): Promise<void> {
    if (this.isTransitioning) return;
    this.isTransitioning = true;
    const start = performance.now();

    return new Promise((resolve) => {
      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / this.transitionDuration);
        const eased = this.easeInOutCubic(progress);
        renderFn(eased);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          this.currentSkin = skinId;
          this.isTransitioning = false;
          resolve();
        }
      };
      requestAnimationFrame(step);
    });
  }

  private easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  getCurrentSkin(): string | null {
    return this.currentSkin;
  }

  setDuration(ms: number) {
    this.transitionDuration = Math.max(50, ms);
  }

  isBusy(): boolean {
    return this.isTransitioning;
  }
}

export function createSkinTransition(duration?: number) {
  return new SkinTransitionEngine(duration);
}
