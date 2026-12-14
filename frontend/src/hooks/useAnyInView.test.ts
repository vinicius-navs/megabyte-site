import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useAnyInView } from './useAnyInView';

type Callback = (entries: Array<{ target: Element; isIntersecting: boolean }>) => void;

/** IntersectionObserver de mentira: guarda o callback para o teste disparar. */
function installObserver() {
  const instances: Array<{ callback: Callback; observed: Element[]; disconnect: () => void }> = [];
  class FakeObserver {
    observed: Element[] = [];
    disconnect = vi.fn();
    constructor(public callback: Callback) {
      instances.push(this);
    }
    observe(element: Element) {
      this.observed.push(element);
    }
  }
  vi.stubGlobal('IntersectionObserver', FakeObserver);
  return instances;
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

describe('useAnyInView', () => {
  it('fica verdadeiro enquanto algum elemento marcado está na tela', () => {
    document.body.innerHTML = '<section data-x></section><footer data-x></footer>';
    const [section, footer] = document.querySelectorAll('[data-x]');
    const instances = installObserver();

    const { result, unmount } = renderHook(() => useAnyInView('[data-x]'));
    expect(result.current).toBe(false);
    expect(instances[0]!.observed).toEqual([section, footer]);

    act(() => instances[0]!.callback([{ target: section!, isIntersecting: true }]));
    expect(result.current).toBe(true);

    // A seção sai, mas o rodapé entra: continua visível.
    act(() =>
      instances[0]!.callback([
        { target: section!, isIntersecting: false },
        { target: footer!, isIntersecting: true },
      ]),
    );
    expect(result.current).toBe(true);

    act(() => instances[0]!.callback([{ target: footer!, isIntersecting: false }]));
    expect(result.current).toBe(false);

    unmount();
    expect(instances[0]!.disconnect).toHaveBeenCalled();
  });

  it('volta a falso ao trocar de página até a nova página responder', () => {
    document.body.innerHTML = '<footer data-x></footer>';
    const footer = document.querySelector('[data-x]')!;
    const instances = installObserver();

    const { result, rerender } = renderHook(({ page }) => useAnyInView('[data-x]', page), {
      initialProps: { page: '/' },
    });
    act(() => instances[0]!.callback([{ target: footer, isIntersecting: true }]));
    expect(result.current).toBe(true);

    rerender({ page: '/privacidade' });
    expect(result.current).toBe(false);
    expect(instances[0]!.disconnect).toHaveBeenCalled();
    expect(instances).toHaveLength(2);
  });

  it('fica falso quando não há elementos ou não há IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    document.body.innerHTML = '<footer data-x></footer>';
    expect(renderHook(() => useAnyInView('[data-x]')).result.current).toBe(false);

    installObserver();
    document.body.innerHTML = '';
    expect(renderHook(() => useAnyInView('[data-x]')).result.current).toBe(false);
  });
});
