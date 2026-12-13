import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/**
 * Navegação entre páginas: volta ao topo ao trocar de rota e rola até a seção
 * quando a URL tem âncora (ex.: /#servicos), inclusive vindo de outra página.
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFirst = firstRender.current;
    firstRender.current = false;

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // aguarda o layout da nova página antes de rolar
      const frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (!target) return;
        target.scrollIntoView({ behavior: reduce || isFirst ? 'auto' : 'smooth', block: 'start' });
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (!isFirst) window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, key]);

  return null;
}
