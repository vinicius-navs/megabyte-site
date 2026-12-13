import { describe, expect, it } from 'vitest';
import { getLocalBusinessJsonLd, getPageMeta } from './seo';

describe('SEO', () => {
  it('dados estruturados trazem somente informações confirmadas da empresa', () => {
    const data = getLocalBusinessJsonLd();
    expect(data.telephone).toBe('+5534988785335');
    expect(data.address).toMatchObject({
      streetAddress: 'Rua José Avelino, 757',
      addressLocality: 'Monte Carmelo',
      addressRegion: 'MG',
      addressCountry: 'BR',
    });
    expect(data.sameAs).toEqual(['https://www.instagram.com/mega.byt3/']);
    // Nada de avaliações, nota ou e-mail inventados.
    expect(data).not.toHaveProperty('aggregateRating');
    expect(data).not.toHaveProperty('review');
    expect(data).not.toHaveProperty('email');
  });

  it('páginas desconhecidas não são indexadas', () => {
    expect(getPageMeta('/nao-existe').noindex).toBe(true);
    expect(getPageMeta('/servicos/upgrades').noindex).toBeUndefined();
  });
});
