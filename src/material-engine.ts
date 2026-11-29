/**
 * MaterialEngine - Handles materials, shaders, reflections, and surface properties
 * for SkinLab UI components.
 */
export interface Material {
  id: string;
  name: string;
  roughness: number;
  metalness: number;
  color: string;
  emissive: string;
  opacity: number;
  normalMap?: string;
}

export class MaterialEngine {
  private materials: Map<string, Material> = new Map();

  constructor() {
    this.registerDefaultMaterials();
  }

  private registerDefaultMaterials() {
    this.addMaterial({
      id: 'glass',
      name: 'Glass',
      roughness: 0.1,
      metalness: 0.0,
      color: '#ffffff',
      emissive: '#000000',
      opacity: 0.3
    });
    this.addMaterial({
      id: 'metal',
      name: 'Brushed Metal',
      roughness: 0.4,
      metalness: 0.9,
      color: '#888888',
      emissive: '#000000',
      opacity: 1.0
    });
    this.addMaterial({
      id: 'plastic',
      name: 'Matte Plastic',
      roughness: 0.8,
      metalness: 0.0,
      color: '#cccccc',
      emissive: '#000000',
      opacity: 1.0
    });
  }

  addMaterial(material: Material) {
    this.materials.set(material.id, material);
  }

  getMaterial(id: string): Material | undefined {
    return this.materials.get(id);
  }

  listMaterials(): Material[] {
    return Array.from(this.materials.values());
  }

  applyMaterial(componentId: string, materialId: string) {
    const material = this.getMaterial(materialId);
    if (material) {
      // Apply to component (placeholder)
      console.log(`Applied ${material.name} to ${componentId}`);
      return material;
    }
    return null;
  }

  generateShaderCode(material: Material): string {
    return `
      roughness: ${material.roughness},
      metalness: ${material.metalness},
      color: ${material.color},
      opacity: ${material.opacity}
    `;
  }

  blendMaterials(id1: string, id2: string, factor: number): Material {
    const m1 = this.getMaterial(id1);
    const m2 = this.getMaterial(id2);
    if (!m1 || !m2) throw new Error('Materials not found');
    return {
      id: `${id1}_${id2}`,
      name: `${m1.name} + ${m2.name}`,
      roughness: m1.roughness * (1 - factor) + m2.roughness * factor,
      metalness: m1.metalness * (1 - factor) + m2.metalness * factor,
      color: m1.color, // simplified
      emissive: m1.emissive,
      opacity: m1.opacity * (1 - factor) + m2.opacity * factor
    };
  }
}

export default MaterialEngine;
