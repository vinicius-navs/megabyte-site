import { Outlet } from 'react-router';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { ScrollManager } from '@/components/layout/ScrollManager';
import { Seo } from '@/components/layout/Seo';

export function MainLayout() {
  return (
    <div id="topo" className="flex min-h-dvh flex-col">
      <a
        href="#conteudo"
        className="fixed top-3 left-3 z-[70] -translate-y-24 rounded-[3px] bg-ink px-4 py-3 text-sm font-medium text-ink-fg transition-transform focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Seo />
      <ScrollManager />
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
