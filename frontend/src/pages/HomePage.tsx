import { useSearchParams } from 'react-router';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Differentials } from '@/components/sections/Differentials';
import { FinalCta } from '@/components/sections/FinalCta';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Services } from '@/components/sections/Services';
import { FALLBACK_SERVICE_OPTIONS } from '@/config/services';
import { useHydrated } from '@/hooks/useHydrated';

export function HomePage() {
  const [params] = useSearchParams();
  const hydrated = useHydrated();
  const requested = params.get('servico') ?? '';
  // Pré-seleciona o serviço no formulário quando vem de uma página de serviço (/?servico=slug#contato).
  // Só após a hidratação, para o HTML pré-renderizado (sem parâmetros) continuar idêntico.
  const initialService =
    hydrated && FALLBACK_SERVICE_OPTIONS.some((option) => option.slug === requested) ? requested : '';

  return (
    <>
      <Hero />
      <About />
      <Services />
      <Differentials />
      <HowItWorks />
      <Contact initialService={initialService} />
      <FinalCta />
    </>
  );
}
