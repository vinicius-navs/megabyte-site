import request from 'supertest';
import { afterAll, describe, expect, it } from 'vitest';
import { buildTestApp } from './helpers.js';

const { app, db } = buildTestApp();
afterAll(() => db.$disconnect());

describe('GET /api/v1/health', () => {
  it('informa que a API e o banco estão disponíveis', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ status: 'ok', database: 'up' });
    expect(res.headers['cache-control']).toBe('no-store');
  });

  it('aplica cabeçalhos de segurança e identificador de requisição', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
    expect(res.headers['x-request-id']).toMatch(/^[\w-]{8,64}$/);
  });
});

describe('GET /api/v1/services', () => {
  it('lista apenas campos públicos dos serviços ativos, em ordem', async () => {
    const res = await request(app).get('/api/v1/services');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(7);
    expect(res.body.data[0]).toEqual({
      slug: 'manutencao-de-computadores',
      name: 'Manutenção de computadores',
      summary: expect.any(String),
    });
    for (const service of res.body.data) {
      expect(Object.keys(service).sort()).toEqual(['name', 'slug', 'summary']);
    }
  });
});

describe('Rotas e CORS', () => {
  it('responde 404 em JSON para rotas inexistentes', async () => {
    const res = await request(app).get('/api/v1/nao-existe');
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });

  it('não expõe listagem pública de orçamentos (dados pessoais)', async () => {
    const res = await request(app).get('/api/v1/quotes');
    expect(res.status).toBe(404);
  });

  it('libera CORS apenas para origens configuradas', async () => {
    const allowed = await request(app).get('/api/v1/health').set('Origin', 'http://localhost:5173');
    expect(allowed.headers['access-control-allow-origin']).toBe('http://localhost:5173');

    const blocked = await request(app).get('/api/v1/health').set('Origin', 'https://site-malicioso.example');
    expect(blocked.headers['access-control-allow-origin']).toBeUndefined();
  });
});
