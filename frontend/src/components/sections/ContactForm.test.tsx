import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { mockFetch, renderWithProviders } from '@/test/render';
import { ContactForm } from './ContactForm';

const originalFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = originalFetch;
});

const SERVICES_OK = {
  status: 200,
  body: {
    data: [
      { slug: 'upgrades', name: 'Upgrades', summary: '' },
      { slug: 'outro', name: 'Outro assunto', summary: '' },
    ],
  },
};

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/^Nome/), 'Maria da Silva');
  await user.type(screen.getByLabelText(/Telefone ou WhatsApp/), '34988785335');
  await user.selectOptions(screen.getByLabelText(/Serviço desejado/), 'upgrades');
  await user.type(screen.getByLabelText(/Descreva sua necessidade/), 'Quero instalar um SSD no notebook.');
  await user.click(screen.getByRole('checkbox'));
}

describe('<ContactForm />', () => {
  it('valida no navegador e não envia dados inválidos', async () => {
    const calls = mockFetch({ 'GET /api/v1/services': SERVICES_OK });
    const user = userEvent.setup();
    renderWithProviders(<ContactForm channel="api" />);

    await user.click(screen.getByRole('button', { name: /Enviar solicitação/ }));

    expect(await screen.findByText('Informe seu nome.')).toBeInTheDocument();
    expect(screen.getByText('Informe seu telefone ou WhatsApp.')).toBeInTheDocument();
    expect(screen.getByLabelText(/^Nome/)).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText(/^Nome/)).toHaveFocus();
    expect(calls.filter((call) => call.method === 'POST')).toHaveLength(0);
  });

  it('aplica a máscara de telefone enquanto digita', async () => {
    mockFetch({ 'GET /api/v1/services': SERVICES_OK });
    const user = userEvent.setup();
    renderWithProviders(<ContactForm channel="api" />);
    const phone = screen.getByLabelText(/Telefone ou WhatsApp/);
    await user.type(phone, '34988785335');
    expect(phone).toHaveValue('(34) 98878-5335');
  });

  it('envia para a API e mostra a confirmação real com o protocolo', async () => {
    const calls = mockFetch({
      'GET /api/v1/services': SERVICES_OK,
      'POST /api/v1/quotes': {
        status: 201,
        body: {
          data: {
            protocol: 'MB-ABC234',
            status: 'PENDING',
            createdAt: new Date().toISOString(),
            service: { slug: 'upgrades', name: 'Upgrades' },
          },
        },
      },
    });
    const user = userEvent.setup();
    renderWithProviders(<ContactForm channel="api" />);
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: /Enviar solicitação/ }));

    expect(await screen.findByText('Solicitação enviada.')).toBeInTheDocument();
    // O foco vai para a confirmação (anunciada por leitores de tela).
    expect(screen.getByRole('status')).toHaveFocus();
    expect(screen.getByText('MB-ABC234')).toBeInTheDocument();
    expect(screen.getByText('Pendente')).toBeInTheDocument();

    const post = calls.find((call) => call.method === 'POST');
    expect(post?.body).toEqual({
      name: 'Maria da Silva',
      phone: '(34) 98878-5335',
      email: '',
      service: 'upgrades',
      description: 'Quero instalar um SSD no notebook.',
      consent: true,
      website: '',
    });
    expect(screen.getByRole('link', { name: /Agilizar pelo WhatsApp/ })).toHaveAttribute(
      'href',
      expect.stringContaining('MB-ABC234'),
    );
  });

  it('exibe os erros de validação devolvidos pelo backend', async () => {
    mockFetch({
      'GET /api/v1/services': SERVICES_OK,
      'POST /api/v1/quotes': {
        status: 422,
        body: {
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Verifique os campos destacados.',
            fields: { phone: 'Informe um telefone válido com DDD.' },
          },
        },
      },
    });
    const user = userEvent.setup();
    renderWithProviders(<ContactForm channel="api" />);
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: /Enviar solicitação/ }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Verifique os campos destacados.');
    expect(screen.getByText('Informe um telefone válido com DDD.')).toBeInTheDocument();
    expect(screen.queryByText('Solicitação enviada.')).not.toBeInTheDocument();
  });

  it('não finge sucesso quando o servidor está indisponível', async () => {
    mockFetch({
      'GET /api/v1/services': SERVICES_OK,
      'POST /api/v1/quotes': () => Promise.reject(new TypeError('Failed to fetch')),
    });
    const user = userEvent.setup();
    renderWithProviders(<ContactForm channel="api" />);
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: /Enviar solicitação/ }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/Não foi possível conectar ao servidor/);
    expect(screen.queryByText('Solicitação enviada.')).not.toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole('button', { name: /Enviar solicitação/ })).toBeEnabled());
  });

  it('no modo WhatsApp (sem backend) abre o WhatsApp com a mensagem pronta e não grava nada', async () => {
    const calls = mockFetch({});
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    const user = userEvent.setup();
    renderWithProviders(<ContactForm channel="whatsapp" />);

    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: /Enviar pelo WhatsApp/ }));

    expect(open).toHaveBeenCalledTimes(1);
    const [url, target, features] = open.mock.calls[0];
    expect(target).toBe('_blank');
    expect(features).toContain('noopener');
    const link = new URL(String(url));
    expect(link.origin + link.pathname).toBe('https://wa.me/5534988785335');
    const text = link.searchParams.get('text');
    expect(text).toContain('*Nome:* Maria da Silva');
    expect(text).toContain('*Telefone:* (34) 98878-5335');
    expect(text).toContain('*Serviço:* Upgrades');
    expect(text).toContain('Quero instalar um SSD no notebook.');
    expect(text).not.toContain('E-mail');

    // Confirmação honesta: não há protocolo; a pessoa ainda precisa enviar no WhatsApp.
    const status = await screen.findByRole('status');
    expect(status).toHaveFocus();
    expect(status).toHaveTextContent('Para concluir, toque em enviar no WhatsApp.');
    expect(status).not.toHaveTextContent('Protocolo');
    expect(screen.getByRole('link', { name: /Abrir o WhatsApp/ })).toHaveAttribute('href', String(url));
    // Nenhuma chamada à API (nem para listar serviços).
    expect(calls).toHaveLength(0);
  });

  it('no modo WhatsApp não abre nada enquanto houver erro de validação', async () => {
    mockFetch({});
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    const user = userEvent.setup();
    renderWithProviders(<ContactForm channel="whatsapp" />);

    await user.click(screen.getByRole('button', { name: /Enviar pelo WhatsApp/ }));

    expect(await screen.findByText('Informe seu nome.')).toBeInTheDocument();
    expect(open).not.toHaveBeenCalled();
  });
});
