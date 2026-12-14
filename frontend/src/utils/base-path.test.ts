import { describe, expect, it } from 'vitest';
import { publicAsset, stripBase } from './base-path';

describe('caminho base (raiz do domínio nos testes)', () => {
  it('prefixa arquivos da pasta public/', () => {
    expect(publicAsset('/images/foto.webp')).toBe('/images/foto.webp');
    expect(publicAsset('images/foto.webp')).toBe('/images/foto.webp');
    expect(publicAsset('https://exemplo.com/a.png')).toBe('https://exemplo.com/a.png');
  });

  it('normaliza o caminho atual', () => {
    expect(stripBase('/')).toBe('/');
    expect(stripBase('/privacidade/')).toBe('/privacidade');
    expect(stripBase('/servicos/upgrades')).toBe('/servicos/upgrades');
  });
});
