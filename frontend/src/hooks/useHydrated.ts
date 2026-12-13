import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** false no HTML pré-renderizado e durante a hidratação; true depois (e na navegação do cliente). */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
