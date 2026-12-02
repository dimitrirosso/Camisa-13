import React, { useState } from 'react';
import { ArrowUpRight, Camera, Instagram } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { isInstagramConfigured } from '../utils/whatsapp';

const INSTAGRAM_PREVIEW_SLOTS = [
  {
    id: 'ig-slot-1',
    title: 'Partidas da semana',
    detail: 'Registro dos jogos de Society, Futsal e Vôlei.',
  },
  {
    id: 'ig-slot-2',
    title: 'Lances do Grava Jogo',
    detail: 'Destaques compartilhados pelos times após as partidas.',
  },
  {
    id: 'ig-slot-3',
    title: 'Resenha & Churrasco',
    detail: 'Momentos de confraternização fora das quadras.',
  },
];

export const InstagramSection: React.FC = () => {
  const { instagram } = SITE_CONFIG;
  const configured = isInstagramConfigured(instagram.url);
  const [showPendingInfo, setShowPendingInfo] = useState(false);

  return (
    <section id="instagram" className="py-20 lg:py-24 bg-[#101214] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy & CTA */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#1769FF] mb-3">
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>{instagram.handle || 'Instagram Oficial'}</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white text-balance">
              ACOMPANHE O CAMISA 13.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#C4CBD6]">
              Fique por dentro das novidades, acompanhe nosso espaço e veja os melhores momentos.
            </p>

            <div className="mt-8">
              {configured ? (
                <a
                  href={instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-md bg-[#1769FF] px-6 py-3 font-display text-lg font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#2E7BFF] whitespace-nowrap"
                >
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                  ACESSAR INSTAGRAM
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowPendingInfo((prev) => !prev)}
                    aria-expanded={showPendingInfo}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-md bg-[#1769FF] px-6 py-3 font-display text-lg font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#2E7BFF] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                    ACESSAR INSTAGRAM OFICIAL
                  </button>

                  {showPendingInfo && (
                    <p
                      role="status"
                      className="mt-3 text-xs leading-relaxed text-[#A3ABB8] max-w-sm"
                    >
                      {instagram.statusNote}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Feed Slots Ready for Future Real Photos/Posts */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {INSTAGRAM_PREVIEW_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col justify-between aspect-[4/5] rounded-lg border border-white/10 bg-[#171A1E] p-5"
              >
                <div className="flex items-center justify-between text-xs text-[#8D96A5]">
                  <span>Instagram</span>
                  <Camera className="h-4 w-4 text-[#1769FF]" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                    {slot.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A3ABB8]">
                    {slot.detail}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-[#8D96A5]">
                    Espaço reservado para publicações oficiais
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
