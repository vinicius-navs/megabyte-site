import { useEffect, useState } from 'react';

/**
 * Indica se algum elemento que casa com `selector` está visível na tela.
 * `key` refaz a busca quando a página muda (ex.: o pathname da rota); até o
 * observador responder na página nova, o resultado é `false`.
 */
export function useAnyInView(selector: string, key?: unknown, rootMargin = '0px'): boolean {
  const [state, setState] = useState<{ key: unknown; inView: boolean }>({ key, inView: false });

  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setState({ key, inView: visible.size > 0 });
      },
      { rootMargin },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [selector, key, rootMargin]);

  return state.key === key && state.inView;
}
