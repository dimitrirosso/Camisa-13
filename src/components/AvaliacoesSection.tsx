import React from 'react';
import { ArrowUpRight, Quote, Star } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export const AvaliacoesSection: React.FC = () => {
  const { googleReviews } = SITE_CONFIG;

  return (
    <section id="avaliacoes" className="py-20 lg:py-24 bg-[#14171C] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Heading + Google Rating Proof */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <p className="text-sm font-medium text-[#1769FF] mb-2">
              Avaliações no Google
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white text-balance">
              QUEM JOGA, RECOMENDA.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 rounded-lg border border-white/10 bg-[#171A1E] px-6 py-4">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-4xl font-extrabold text-white tabular-nums">
                {googleReviews.rating}
              </span>
              <span className="text-sm text-[#A3ABB8] tabular-nums">
                /{googleReviews.ratingOutOf} estrelas
              </span>
            </div>

            <div className="hidden sm:block h-8 w-px bg-white/10" aria-hidden="true" />

            <div>
              <div className="flex items-center gap-1 text-[#1769FF]" aria-label="Avaliação 4,5 de 5 estrelas">
                {[0, 1, 2, 3].map((idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#1769FF]" aria-hidden="true" />
                ))}
                <Star className="h-4 w-4 fill-[#1769FF]/45 text-[#1769FF]" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs text-[#C4CBD6] tabular-nums">
                Aproximadamente {googleReviews.approximateCount} avaliações no Google
              </p>
            </div>
          </div>
        </div>

        {/* 3 Real Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {googleReviews.reviews.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#171A1E] p-6"
            >
              <div>
                <Quote className="h-6 w-6 text-[#1769FF]/70 mb-4" aria-hidden="true" />
                <p className="text-base leading-relaxed text-white">
                  “{review.quote}”
                </p>
              </div>

              <footer className="mt-6 pt-4 border-t border-white/10 text-xs text-[#A3ABB8]">
                {review.source}
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Google Reviews CTA */}
        <div className="mt-10 flex justify-start">
          <a
            href={googleReviews.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/20 bg-[#171A1E] px-6 py-3 font-display text-base font-bold uppercase tracking-wide text-white transition-colors hover:border-[#1769FF] hover:bg-[#24282D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
          >
            VER AVALIAÇÕES NO GOOGLE
            <ArrowUpRight className="h-4 w-4 text-[#1769FF]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
