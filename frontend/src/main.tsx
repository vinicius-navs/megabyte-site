import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import { PUBLIC_ROUTES } from './config/seo';
import { ROUTER_BASENAME, stripBase } from './utils/base-path';
import './styles/index.css';

const container = document.getElementById('root');
if (!container) throw new Error('Elemento #root não encontrado.');

const app = (
  <StrictMode>
    <BrowserRouter basename={ROUTER_BASENAME || undefined}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// No build de produção o HTML de cada rota já vem pré-renderizado (scripts/prerender.mjs).
// Só hidrata quando o HTML recebido é o da rota aberta; caso contrário (desenvolvimento,
// ou servidor que devolveu outra página como fallback) renderiza do zero.
const rendered = container.dataset.prerendered;
const path = stripBase(window.location.pathname);
const matches = rendered === path || (rendered === '404' && !PUBLIC_ROUTES.includes(path));

if (container.firstElementChild && matches) hydrateRoot(container, app);
else createRoot(container).render(app);
