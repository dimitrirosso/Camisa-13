import { useEffect, useState } from 'react';
import { AvaliacoesSection } from './components/AvaliacoesSection';
import { ContatoSection } from './components/ContatoSection';
import { CtaFinalSection } from './components/CtaFinalSection';
import { EstruturaSection } from './components/EstruturaSection';
import { Footer } from './components/Footer';
import { GravaJogoSection } from './components/GravaJogoSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstagramSection } from './components/InstagramSection';
import { ModalidadesSection } from './components/ModalidadesSection';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  return (
    <div className="min-h-screen bg-[#101214] text-white">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header />

      <main>
        <HeroSection />
        <ModalidadesSection />
        <GravaJogoSection />
        <EstruturaSection />
        <AvaliacoesSection />
        <InstagramSection />
        <ContatoSection />
        <CtaFinalSection />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
