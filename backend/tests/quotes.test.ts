import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { buildTestApp, validQuote } from './helpers.js';

// Limite alto aqui: o rate limit tem seu próprio teste mais abaixo.
const { app, db } = buildTestApp({ QUOTE_RATE_LIMIT_MAX: '1000' });

beforeEach(async () => {
  await db.quoteRequest.deleteMany();
});
afterAll(() => db.$disconnect());

describe('POST /api/v1/quotes', () => {
  it('cria a solicitação, persiste no PostgreSQL e retorna protocolo sem dados pessoais', async () => {
    const res = await request(app).post('/api/v1/quotes').send(validQuote());

    expect(res.status).toBe(201);
    expect(res.body.data).toEqual({
      protocol: expect.stringMatching(/^MB-[2-9A-Z]{6}$/),
      status: 'PENDING',
      createdAt: expect.any(String),
      service: { slug: 'formatacao-e-otimizacao', name: 'Formatação e otimização' },
    });
    expect(JSON.stringify(res.body)).not.toContain('Maria');

    const saved = await db.quoteRequest.findUniqueOrThrow({
      where: { protocol: res.body.data.protocol },
      include: { service: true },
    });
    expect(saved).toMatchObject({
      customerName: 'Maria da Silva',
      phone: '34988776655',
      email: 'maria@example.com',
      status: 'PENDING',
      source: 'website',
    });
    expect(saved.service.slug).toBe('formatacao-e-otimizacao');
    expect(saved.consentAt).toBeInstanceOf(Date);
  });

  it('aceita e-mail vazio (opcional) e normaliza telefone com +55', async () => {
    const res = await request(app)
      .post('/api/v1/quotes')
      .send({ ...validQuote(), email: '', phone: '+55 34 3842-1234' });
    expect(res.status).toBe(201);
    const saved = await db.quoteRequest.findUniqueOrThrow({ where: { protocol: res.body.data.protocol } });
    expect(saved.email).toBeNull();
    expect(saved.phone).toBe('3438421234');
  });

  it('retorna 422 com mensagens por campo quando os dados são inválidos', async () => {
    const res = await request(app).post('/api/v1/quotes').send({
      name: 'A',
      phone: '123',
      email: 'invalido',
      service: '',
      description: 'curto',
      consent: false,
    });

    expect(res.status).toBe(422);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(Object.keys(res.body.error.fields).sort()).toEqual(
      ['consent', 'description', 'email', 'name', 'phone', 'service'].sort(),
    );
    expect(await db.quoteRequest.count()).toBe(0);
  });

  it('rejeita serviço inexistente', async () => {
    const res = await request(app)
      .post('/api/v1/quotes')
      .send({ ...validQuote(), service: 'servico-inexistente' });
    expect(res.status).toBe(422);
    expect(res.body.error.fields.service).toBeDefined();
  });

  it('rejeita campos não permitidos', async () => {
    const res = await request(app)
      .post('/api/v1/quotes')
      .send({ ...validQuote(), status: 'COMPLETED' });
    expect(res.status).toBe(422);
    expect(await db.quoteRequest.count()).toBe(0);
  });

  it('exige JSON e trata JSON malformado', async () => {
    const form = await request(app).post('/api/v1/quotes').type('form').send('name=Teste');
    expect(form.status).toBe(415);

    const malformed = await request(app)
      .post('/api/v1/quotes')
      .set('Content-Type', 'application/json')
      .send('{"name": ');
    expect(malformed.status).toBe(400);
    expect(malformed.body.error.code).toBe('INVALID_JSON');
  });

  it('não salva nada quando o honeypot é preenchido', async () => {
    const res = await request(app)
      .post('/api/v1/quotes')
      .send({ ...validQuote(), website: 'https://spam.example' });
    expect(res.status).toBe(400);
    expect(await db.quoteRequest.count()).toBe(0);
  });

  it('bloqueia envios idênticos repetidos em sequência', async () => {
    const first = await request(app).post('/api/v1/quotes').send(validQuote());
    expect(first.status).toBe(201);
    const second = await request(app).post('/api/v1/quotes').send(validQuote());
    expect(second.status).toBe(409);
    expect(second.body.error.code).toBe('DUPLICATE_REQUEST');
    expect(await db.quoteRequest.count()).toBe(1);
  });
});

describe('Rate limiting do formulário', () => {
  it('responde 429 após exceder o limite configurado', async () => {
    const limited = buildTestApp({ QUOTE_RATE_LIMIT_MAX: '2', DUPLICATE_WINDOW_MINUTES: '0' });
    try {
      const statuses: number[] = [];
      for (let i = 0; i < 3; i += 1) {
        const res = await request(limited.app)
          .post('/api/v1/quotes')
          .send({ ...validQuote(), description: `Solicitação de teste número ${i + 1}.` });
        statuses.push(res.status);
        if (res.status === 429) expect(res.body.error.code).toBe('RATE_LIMITED');
      }
      expect(statuses).toEqual([201, 201, 429]);
    } finally {
      await limited.db.$disconnect();
    }
  });
});
