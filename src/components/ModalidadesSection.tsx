import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MODALITY_MEDIA } from '../config/mediaConfig';
import { type ModalityItem } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

const MODALITIES: ModalityItem[] = [
  {
    id: 'society',
    name: 'FUTEBOL SOCIETY',
    courtNote: 'Quadra Society',
    description:
      'Reúna seu time, entre em campo e aproveite cada minuto da partida.',
    image: MODALITY_MEDIA.society.src,
    imageAlt: MODALITY_MEDIA.society.alt,
    isIllustrative: MODALITY_MEDIA.society.isIllustrative,
    whatsappMessage:
      'Olá! Gostaria de consultar a disponibilidade de horários para Futebol Society no Camisa 13.',
  },
  {
    id: 'futsal',
    name: 'FUTSAL',
    courtNote: 'Quadra Convencional',
    description:
      'Velocidade, habilidade e competição em uma estrutura preparada para receber você.',
    image: MODALITY_MEDIA.futsal.src,
    imageAlt: MODALITY_MEDIA.futsal.alt,
    isIllustrative: MODALITY_MEDIA.futsal.isIllustrative,
    whatsappMessage:
      'Olá! Gostaria de consultar a disponibilidade de horários para Futsal no Camisa 13.',
  },
  {
    id: 'volei',
    name: 'VÔLEI',
    courtNote: 'Quadra Convencional',
    description:
      'Chame seus amigos e aproveite momentos de esporte, diversão e integração.',
    image: MODALITY_MEDIA.volei.src,
    imageAlt: MODALITY_MEDIA.volei.alt,
    isIllustrative: MODALITY_MEDIA.volei.isIllustrative,
    whatsappMessage:
      'Olá! Gostaria de consultar a disponibilidade de horários para Vôlei no Camisa 13.',
  },
];

export const ModalidadesSection: React.FC = () => {
  return (
    <section id="modalidades" className="py-20 lg:py-24 bg-[#101214] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[#1769FF] mb-2">
              Modalidades Esportivas
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white text-balance">
              ENCONTRE SEU JOGO.
            </h2>
          </div>

          <p className="text-sm text-[#A3ABB8] max-w-md">
            Contamos com 1 quadra Society e 1 quadra convencional preparada para receber partidas de Futsal e Vôlei.
          </p>
        </div>

        {/* 3 Modality Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {MODALITIES.map((item, idx) => {
            const whatsappHref = buildWhatsAppUrl(item.whatsappMessage);
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#171A1E] transition-colors duration-200 hover:border-[#1769FF]/60"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24282D]">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#171A1E] via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#A3ABB8] mb-2">
                      <span className="font-mono tabular-nums text-[#1769FF]">0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.courtNote}</span>
                      {item.isIllustrative && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Imagem ilustrativa</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                      {item.name}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#C4CBD6]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full min-h-[44px] items-center justify-between rounded-md bg-[#24282D] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1769FF] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
                    >
                      <span>Consultar disponibilidade</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
