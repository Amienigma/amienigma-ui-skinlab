/**
 * SkinTextureEngine - Manages textures and materials for phone skins in SkinLab.
 */
export class SkinTextureEngine {
  private textures: Map<string, TextureConfig> = new Map();

  interface TextureConfig {
    id: string;
    name: string;
    type: 'solid' | 'gradient' | 'pattern' | 'image';
    properties: Record<string, any>;
    opacity: number;
    blendMode: string;
  }

  addTexture(config: TextureConfig) {
    this.textures.set(config.id, { ...config });
  }

  getTexture(id: string): TextureConfig | undefined {
    return this.textures.get(id);
  }

  updateTexture(id: string, updates: Partial<TextureConfig>) {
    const existing = this.textures.get(id);
    if (existing) {
      this.textures.set(id, { ...existing, ...updates });
    }
  }

  removeTexture(id: string) {
    this.textures.delete(id);
  }

  applyToSkin(skinId: string, textureId: string, layer: string = 'base') {
    const texture = this.getTexture(textureId);
    if (!texture) return null;
    return {
      skinId,
      layer,
      texture: { ...texture },
      appliedAt: Date.now()
    };
  }

  generateCSS(texture: TextureConfig): string {
    switch (texture.type) {
      case 'solid':
        return `background-color: ${texture.properties.color || '#000'}; opacity: ${texture.opacity};`;
      case 'gradient':
        return `background: linear-gradient(${texture.properties.angle || 45}deg, ${texture.properties.colors?.join(', ') || '#000, #fff'}); opacity: ${texture.opacity};`;
      case 'pattern':
        return `background-image: ${texture.properties.url || 'none'}; opacity: ${texture.opacity}; mix-blend-mode: ${texture.blendMode};`;
      default:
        return `opacity: ${texture.opacity};`;
    }
  }

  listTextures(): TextureConfig[] {
    return Array.from(this.textures.values());
  }

  cloneTexture(id: string, newId: string): boolean {
    const original = this.textures.get(id);
    if (!original) return false;
    this.addTexture({ ...original, id: newId, name: original.name + ' (copy)' });
    return true;
  }

  // Preset textures
  loadPresets() {
    this.addTexture({
      id: 'glass',
      name: 'Glass',
      type: 'solid',
      properties: { color: 'rgba(255,255,255,0.1)' },
      opacity: 0.8,
      blendMode: 'overlay'
    });
    this.addTexture({
      id: 'metal',
      name: 'Metal',
      type: 'gradient',
      properties: { angle: 135, colors: ['#888', '#ccc', '#666'] },
      opacity: 1,
      blendMode: 'normal'
    });
  }
}

export default SkinTextureEngine;
