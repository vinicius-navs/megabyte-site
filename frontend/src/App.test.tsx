import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AppRoutes } from '@/App';
import { THEME_STORAGE_KEY } from '@/contexts/theme';
import { mockFetch, renderWithProviders } from '@/test/render';

const originalFetch = globalThis.fetch;
beforeEach(() => {
  mockFetch({ 'GET /api/v1/services': { status: 200, body: { data: [] } } });
});
afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe('rotas', () => {
  it('renderiza a página inicial com o título principal e as seções', () => {
    renderWithProviders(<AppRoutes />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Tecnologia e desempenho para acompanhar você.' }),
    ).toBeInTheDocument();
    for (const id of ['sobre', 'servicos', 'diferenciais', 'como-funciona', 'contato']) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }
    expect(screen.getByRole('heading', { name: 'Por que escolher a MegaByte?' })).toBeInTheDocument();
  });

  it('renderiza a página de um serviço', () => {
    renderWithProviders(<AppRoutes />, { route: '/servicos/montagem-de-computadores' });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Montagem de computadores');
    const cta = screen.getAllByRole('link', { name: /Solicitar orçamento/ })[0];
    expect(cta).toHaveAttribute('href', expect.stringContaining('montar%20um%20computador'));
  });

  it('mostra a página 404 para endereços desconhecidos', () => {
    renderWithProviders(<AppRoutes />, { route: '/nao-existe' });
    expect(screen.getByRole('heading', { level: 1, name: 'Página não encontrada.' })).toBeInTheDocument();
  });

  it('mostra a política de privacidade', () => {
    renderWithProviders(<AppRoutes />, { route: '/privacidade' });
    expect(screen.getByRole('heading', { level: 1, name: 'Política de privacidade.' })).toBeInTheDocument();
  });
});

describe('tema', () => {
  it('alterna entre claro e escuro e salva a preferência', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AppRoutes />);
    const header = screen.getByRole('banner');
    const toggle = within(header).getByRole('button', { name: 'Ativar modo escuro' });

    await user.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(await within(header).findByRole('button', { name: 'Ativar modo claro' })).toBeInTheDocument();

    await user.click(within(header).getByRole('button', { name: 'Ativar modo claro' }));
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });
});
