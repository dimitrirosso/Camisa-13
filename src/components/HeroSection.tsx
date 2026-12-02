import React from 'react';
import { ArrowDownRight, ArrowUpRight, Flame, Trophy, Users, Zap } from 'lucide-react';
import { HERO_MEDIA } from '../config/mediaConfig';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

const HERO_INDICATORS = [
  { id: 'society', label: 'Society', detail: '1 Quadra Society', icon: Trophy },
  { id: 'volei', label: 'Vôlei', detail: 'Quadra Convencional', icon: Users },
  { id: 'futsal', label: 'Futsal', detail: 'Quadra Convencional', icon: Zap },
  { id: 'churrasco', label: 'Churrasco', detail: 'Lazer & Bar', icon: Flame },
];

export const HeroSection: React.FC = () => {
  const reserveNowUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.general);

  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] flex flex-col justify-between pt-24 pb-24 sm:pb-12 sm:pt-28 lg:pt-32 overflow-hidden bg-[#101214]"
    >
      {/* Background Stadium Photography + Measured Dark Scrim */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={HERO_MEDIA.src}
          alt={HERO_MEDIA.alt}
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101214] via-[#101214]/85 to-[#101214]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#101214] via-transparent to-[#101214]/70"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 my-auto py-10 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#A3ABB8] tracking-wide mb-4">
            {SITE_CONFIG.brand.segment} · Morada do Vale II, Gravataí - RS
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.95] text-white text-balance">
            SEU JOGO.
            <br />
            SUA EXPERIÊNCIA.
            <br />
            <span className="text-[#1769FF]">SEU MOMENTO.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#E2E6EC]">
            Society, vôlei e futsal em um só lugar. Venha jogar, reunir os amigos e viver grandes momentos no Camisa 13.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={reserveNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#1769FF] px-7 py-3.5 font-display text-lg font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#2E7BFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              RESERVAR AGORA
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>

            <a
              href="#estrutura"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/25 bg-[#101214]/70 backdrop-blur-sm px-7 py-3.5 font-display text-lg font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:border-white/60 hover:bg-[#24282D]/80 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
            >
              CONHEÇA NOSSA ESTRUTURA
              <ArrowDownRight className="h-5 w-5 text-[#1769FF]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Architectural Indicator Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/10 bg-[#171A1E]/85 backdrop-blur-md rounded-lg divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {HERO_INDICATORS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex items-center gap-3 px-4 py-3.5 sm:px-5 sm:py-4"
              >
                <Icon className="h-5 w-5 text-[#1769FF] shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="font-display text-xl font-bold uppercase tracking-wide text-white leading-tight">
                    {item.label}
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#A3ABB8] leading-snug">
                    {item.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
