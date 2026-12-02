import React from 'react';
import { ArrowUpRight, Beer, Car, Flame, Layers, Users } from 'lucide-react';
import { LEISURE_MEDIA } from '../config/mediaConfig';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

const LEISURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  churrasco: Flame,
  bar: Beer,
  sinuca: Layers,
  confraternizacao: Users,
};

export const EstruturaSection: React.FC = () => {
  const leisureWhatsAppUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.leisure);

  return (
    <section id="estrutura" className="py-20 lg:py-24 bg-[#101214] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-12">
          <p className="text-sm font-medium text-[#1769FF] mb-2">
            Estrutura e Lazer
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white text-balance">
            AQUI A EXPERIÊNCIA CONTINUA FORA DAS QUADRAS.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#C4CBD6]">
            Depois da partida, aproveite nosso espaço para relaxar, comemorar e curtir bons momentos com quem faz parte do seu time.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Featured Leisure Visual Card */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#171A1E]">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 min-h-[280px] overflow-hidden bg-[#24282D]">
              <SafeImage
                src={LEISURE_MEDIA.churrascoLounge.src}
                alt={LEISURE_MEDIA.churrascoLounge.alt}
                fallbackTitle="Espaço para Churrasco, Bar e Sinuca"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171A1E] via-[#171A1E]/35 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-xs text-[#C4CBD6] mb-1.5">
                  Pós-jogo completo · Imagem ilustrativa
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                  CHURRASCO, BAR, SINUCA E CONFRATERNIZAÇÃO
                </h3>
                <p className="mt-2 text-sm text-[#D0D6E0] max-w-lg">
                  Espaço pensado para reunir colegas de trabalho, amigos e familiares antes ou depois do jogo.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/10 bg-[#171A1E] px-6 py-4">
              <div className="flex items-center gap-2.5 text-sm text-[#C4CBD6]">
                <Car className="h-4 w-4 text-[#1769FF] shrink-0" aria-hidden="true" />
                <span>Estacionamento nas proximidades</span>
              </div>

              <a
                href={leisureWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#1769FF] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2E7BFF] whitespace-nowrap shrink-0"
              >
                <span>Consultar horário e espaço</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 4 Leisure Feature Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {SITE_CONFIG.leisureSpaces.map((space, index) => {
              const Icon = LEISURE_ICONS[space.id] || Flame;
              return (
                <div
                  key={space.id}
                  className="flex items-start gap-4 rounded-lg border border-white/10 bg-[#171A1E] p-5 transition-colors hover:border-white/25"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#24282D] text-[#1769FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono tabular-nums text-[#8D96A5] mb-0.5">
                      0{index + 1}
                    </div>
                    <h3 className="text-base font-semibold text-white">
                      {space.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#A3ABB8]">
                      {space.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sports Court Clarity Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {SITE_CONFIG.structureSummary.courts.map((court) => (
            <div
              key={court.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#171A1E]/60 px-6 py-4"
            >
              <span className="font-display text-xl font-bold uppercase tracking-wide text-white">
                {court.title}
              </span>
              <span className="text-sm text-[#A3ABB8]">
                {court.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
