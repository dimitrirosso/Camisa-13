import React from 'react';
import { NAV_LINKS, SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Camisa13Logo } from './Camisa13Logo';

export const Footer: React.FC = () => {
  const { brand, contact } = SITE_CONFIG;
  const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.general);

  return (
    <footer className="bg-[#101214] border-t border-white/10 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <a href="#inicio" aria-label="Camisa 13 - Voltar ao topo">
              <Camisa13Logo />
            </a>
            <p className="mt-3 text-sm text-[#A3ABB8]">
              {brand.segment} · {contact.fullAddress}
            </p>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#C4CBD6] hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8D96A5]">
          <p>
            © {new Date().getFullYear()} {brand.name}. Todos os direitos reservados.
          </p>
          <p>
            Reservas pelo WhatsApp:{' '}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C4CBD6] hover:text-white transition-colors tabular-nums"
            >
              {contact.whatsappDisplay}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
