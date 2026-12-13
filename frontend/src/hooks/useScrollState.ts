import { useEffect, useState } from 'react';

type ScrollState = { scrolled: boolean; hidden: boolean; pastFold: boolean };

/**
 * Estado de rolagem para o cabeçalho: com fundo após rolar, oculto ao descer
 * e visível ao subir. Usa requestAnimationFrame para não pesar a rolagem.
 */
export function useScrollState({ hideAfter = 520, foldAt = 700 } = {}): ScrollState {
  const [state, setState] = useState<ScrollState>({ scrolled: false, hidden: false, pastFold: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      setState((prev) => {
        const next: ScrollState = {
          scrolled: y > 8,
          pastFold: y > foldAt,
          hidden: y > hideAfter ? (Math.abs(delta) > 4 ? delta > 0 : prev.hidden) : false,
        };
        return next.scrolled === prev.scrolled &&
          next.hidden === prev.hidden &&
          next.pastFold === prev.pastFold
          ? prev
          : next;
      });
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [hideAfter, foldAt]);

  return state;
}
