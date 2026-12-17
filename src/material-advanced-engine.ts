/**
 * MaterialAdvancedEngine
 * Advanced material system for SkinLab: supports roughness, metallic,
 * emission, and dynamic property blending for phone skins.
 */

export interface MaterialProps {
  baseColor: string;
  roughness: number; // 0-1
  metallic: number; // 0-1
  emission: number; // 0-1
  emissionColor: string;
  clearcoat: number; // 0-1
  sheen: number; // 0-1
}

export class MaterialAdvancedEngine {
  private materials = new Map<string, MaterialProps>();

  constructor() {
    this.materials.set('default-glass', {
      baseColor: '#ffffff',
      roughness: 0.1,
      metallic: 0.8,
      emission: 0,
      emissionColor: '#000000',
      clearcoat: 0.9,
      sheen: 0.2
    });
    this.materials.set('matte-plastic', {
      baseColor: '#e0e0e0',
      roughness: 0.7,
      metallic: 0.1,
      emission: 0,
      emissionColor: '#000000',
      clearcoat: 0,
      sheen: 0
    });
  }

  createMaterial(id: string, props: Partial<MaterialProps>): MaterialProps {
    const full: MaterialProps = {
      baseColor: '#cccccc',
      roughness: 0.5,
      metallic: 0.0,
      emission: 0,
      emissionColor: '#000000',
      clearcoat: 0,
      sheen: 0,
      ...props
    };
    this.materials.set(id, full);
    return full;
  }

  getMaterial(id: string): MaterialProps | undefined {
    return this.materials.get(id);
  }

  blendMaterials(idA: string, idB: string, t: number): MaterialProps | null {
    const a = this.materials.get(idA);
    const b = this.materials.get(idB);
    if (!a || !b) return null;

    const lerp = (x: number, y: number) => x + (y - x) * t;
    // Color blend simplified (would need proper color math)
    return {
      baseColor: t < 0.5 ? a.baseColor : b.baseColor,
      roughness: lerp(a.roughness, b.roughness),
      metallic: lerp(a.metallic, b.metallic),
      emission: lerp(a.emission, b.emission),
      emissionColor: t < 0.5 ? a.emissionColor : b.emissionColor,
      clearcoat: lerp(a.clearcoat, b.clearcoat),
      sheen: lerp(a.sheen, b.sheen)
    };
  }

  toCSS(props: MaterialProps): string {
    // Approximate CSS for preview
    const opacity = 1 - props.roughness * 0.3;
    return `background: ${props.baseColor}; opacity: ${opacity}; box-shadow: inset 0 0 ${props.clearcoat * 20}px rgba(255,255,255,${props.sheen});`;
  }

  listMaterials(): string[] {
    return Array.from(this.materials.keys());
  }

  exportAll(): Record<string, MaterialProps> {
    return Object.fromEntries(this.materials);
  }
}

export default MaterialAdvancedEngine;
