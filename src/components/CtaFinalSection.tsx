import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const CtaFinalSection: React.FC = () => {
  const finalCtaUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.finalCta);

  return (
    <section className="py-20 lg:py-24 bg-[#101214] border-t border-white/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-medium text-[#1769FF] mb-3">
          Reservas pelo WhatsApp
        </p>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white text-balance">
          CHAME SEU TIME. A GENTE CUIDA DO RESTO.
        </h2>

        <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#C4CBD6]">
          Reserve sua quadra, reúna os amigos e venha viver sua próxima grande partida no Camisa 13.
        </p>

        <div className="mt-9 flex justify-center">
          <a
            href={finalCtaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-md bg-[#1769FF] px-8 py-4 font-display text-xl font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#2E7BFF] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            RESERVAR AGORA PELO WHATSAPP
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
