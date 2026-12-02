import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const WhatsAppButton: React.FC = () => {
  const href = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.floating);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Reservar quadra ou falar pelo WhatsApp do Camisa 13"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 sm:h-14 sm:w-auto sm:px-5 items-center justify-center gap-2.5 rounded-full bg-[#1769FF] text-white shadow-lg shadow-black/40 transition-transform duration-150 hover:scale-105 hover:bg-[#2E7BFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline font-display text-base font-bold uppercase tracking-wide whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
};
