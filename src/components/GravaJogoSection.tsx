import React, { useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Link2,
  RotateCcw,
  Share2,
  Video,
} from 'lucide-react';
import { GRAVA_JOGO_MEDIA } from '../config/mediaConfig';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl, isInstagramConfigured } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

const FEATURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  cameras: Video,
  'link-access': Link2,
  replay: RotateCcw,
  share: Share2,
};

export const GravaJogoSection: React.FC = () => {
  const { gravaJogo } = SITE_CONFIG;
  const [showPortalNote, setShowPortalNote] = useState(false);

  const ctaHref = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.gravaJogo);
  const hasPortalUrl = isInstagramConfigured(gravaJogo.portalUrl);

  return (
    <section
      id="grava-jogo"
      className="relative py-24 lg:py-28 bg-[#14171C] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Atmospheric Accent behind the visual showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-[#1769FF]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#1769FF] mb-3">
              {gravaJogo.eyebrow} · Grava Jogo
            </p>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold uppercase tracking-tight leading-[0.98] text-white text-balance">
              {gravaJogo.title}
            </h2>

            <p className="mt-4 font-display text-2xl sm:text-3xl font-bold uppercase tracking-wider text-[#1769FF]">
              {gravaJogo.subtitle}
            </p>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#D0D6E0] max-w-xl">
              {gravaJogo.description}
            </p>

            {/* 4 Key Differentiator Highlights */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {gravaJogo.features.map((feat) => {
                const Icon = FEATURE_ICONS[feat.id] || Video;
                return (
                  <div
                    key={feat.id}
                    className="flex items-start gap-3.5 rounded-lg border border-white/10 bg-[#101214]/75 p-4"
                  >
                    <Icon className="h-5 w-5 text-[#1769FF] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {feat.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A3ABB8]">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Flagship CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md bg-[#1769FF] px-7 py-3.5 font-display text-lg font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#2E7BFF] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {gravaJogo.ctaLabel}
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>

              {hasPortalUrl ? (
                <a
                  href={gravaJogo.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md border border-white/20 bg-[#171A1E] px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:border-[#1769FF] hover:bg-[#24282D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
                >
                  {gravaJogo.portalCtaLabel}
                  <ExternalLink className="h-4 w-4 text-[#1769FF]" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowPortalNote((prev) => !prev)}
                  aria-expanded={showPortalNote}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md border border-white/20 bg-[#171A1E] px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:border-[#1769FF] hover:bg-[#24282D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
                >
                  {gravaJogo.portalCtaLabel}
                  <ExternalLink className="h-4 w-4 text-[#1769FF]" aria-hidden="true" />
                </button>
              )}
            </div>

            {showPortalNote && !hasPortalUrl && (
              <p
                role="status"
                className="mt-3 text-xs leading-relaxed text-[#A3ABB8] max-w-md"
              >
                {gravaJogo.portalPendingNote}
              </p>
            )}
          </div>

          {/* Right Editorial Visual & Grava Jogo Link Redirect Card */}
          <div className="lg:col-span-6">
            <div className="rounded-lg border border-white/15 bg-[#101214] overflow-hidden shadow-2xl shadow-black/50">
              {/* Photography Stage */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101214]">
                <SafeImage
                  src={GRAVA_JOGO_MEDIA.src}
                  alt={GRAVA_JOGO_MEDIA.alt}
                  fallbackTitle="Grava Jogo Camisa 13"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/25 to-transparent"
                />

                {/* Subtle Camera Framing */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-4">
                  <div className="absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#1769FF]/80" />
                  <div className="absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#1769FF]/80" />
                  <div className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#1769FF]/80" />
                  <div className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#1769FF]/80" />
                </div>

                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 text-xs text-[#D0D6E0]">
                  <span>Grava Jogo · Câmeras em quadra</span>
                  <span>Imagem ilustrativa</span>
                </div>
              </div>

              {/* Clean External Link Redirect Footer */}
              <div className="border-t border-white/10 bg-[#171A1E] p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#1769FF]">
                      <Link2 className="h-4 w-4" aria-hidden="true" />
                      <span>Acesso Externo</span>
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-white">
                      ACESSE SUA PARTIDA NO GRAVA JOGO
                    </h3>
                    <p className="mt-1 text-sm text-[#A3ABB8]">
                      Os vídeos são acessados diretamente pelo link do Grava Jogo após a sua partida.
                    </p>
                  </div>

                  {hasPortalUrl ? (
                    <a
                      href={gravaJogo.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#24282D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1769FF] whitespace-nowrap shrink-0"
                    >
                      <span>Abrir link</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowPortalNote(true)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#24282D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1769FF] whitespace-nowrap shrink-0"
                    >
                      <span>Link Grava Jogo</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
