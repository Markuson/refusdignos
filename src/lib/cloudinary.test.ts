import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildCloudinarySrcSet, buildCloudinaryUrl } from './cloudinary';

describe('Cloudinary URLs', () => {
  beforeEach(() => vi.stubEnv('PUBLIC_CLOUDINARY_CLOUD_NAME', 'demo'));
  afterEach(() => vi.unstubAllEnvs());

  it('builds an image URL with the default transforms', () => {
    expect(buildCloudinaryUrl('refugios/foto')).toBe(
      'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto/refugios/foto',
    );
  });

  it('builds one srcset entry per width', () => {
    expect(buildCloudinarySrcSet('foto', [400, 800])).toBe(
      'https://res.cloudinary.com/demo/image/upload/w_400,f_auto,q_auto/foto 400w, ' +
        'https://res.cloudinary.com/demo/image/upload/w_800,f_auto,q_auto/foto 800w',
    );
  });

  it('throws instead of returning a broken URL when the cloud name is missing', () => {
    vi.stubEnv('PUBLIC_CLOUDINARY_CLOUD_NAME', '');
    expect(() => buildCloudinaryUrl('foto')).toThrow('PUBLIC_CLOUDINARY_CLOUD_NAME');
  });
});
