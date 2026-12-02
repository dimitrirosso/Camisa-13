/**
 * Gerenciador centralizado de mídia do Camisa 13.
 *
 * IMPORTANTE:
 * As imagens atuais são ilustrativas das modalidades esportivas e áreas de lazer.
 * Para substituir pelas fotografias reais do complexo, basta atualizar os caminhos
 * abaixo (ex: "/fotos/quadra-society.jpg") e definir `isIllustrative: false`.
 */

export type GalleryCategory =
  | 'Quadras'
  | 'Futebol'
  | 'Vôlei'
  | 'Futsal'
  | 'Churrasco e confraternizações';

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  isIllustrative: boolean;
  featuredSpan?: 'wide' | 'tall' | 'standard';
}

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_society_night_1796249214025.jpg',
  alt: 'Imagem ilustrativa de partida noturna de futebol society sob refletores',
  isIllustrative: true,
};

export const MODALITY_MEDIA = {
  society: {
    src: '/src/assets/images/modalidade_society_1796249214257.jpg',
    alt: 'Imagem ilustrativa de jogadores em partida de futebol society',
    isIllustrative: true,
  },
  futsal: {
    src: '/src/assets/images/modalidade_futsal_1796249214077.jpg',
    alt: 'Imagem ilustrativa de partida de futsal em quadra coberta',
    isIllustrative: true,
  },
  volei: {
    src: '/src/assets/images/modalidade_volei_1796249216116.jpg',
    alt: 'Imagem ilustrativa de jogo de vôlei em quadra esportiva',
    isIllustrative: true,
  },
};

export const GRAVA_JOGO_MEDIA = {
  src: '/src/assets/images/grava_jogo_celebration_1796249215364.jpg',
  alt: 'Imagem ilustrativa de jogadores comemorando gol após lance registrado',
  isIllustrative: true,
};

export const LEISURE_MEDIA = {
  churrascoLounge: {
    src: '/src/assets/images/estrutura_churrasco_lounge_1796249215414.jpg',
    alt: 'Imagem ilustrativa de espaço gourmet com churrasqueira, bar e mesa de sinuca',
    isIllustrative: true,
  },
};

export const GALLERY_ITEMS: MediaAsset[] = [
  {
    id: 'gal-quadra-society',
    src: HERO_MEDIA.src,
    alt: 'Imagem ilustrativa de partida noturna em quadra de futebol society',
    title: 'Futebol Society Noturno',
    caption: 'Imagem ilustrativa · Estrutura com 1 quadra Society para jogos entre amigos',
    category: 'Quadras',
    isIllustrative: true,
    featuredSpan: 'wide',
  },
  {
    id: 'gal-futebol-lance',
    src: MODALITY_MEDIA.society.src,
    alt: 'Imagem ilustrativa de disputa de bola no futebol society',
    title: 'Intensidade em Campo',
    caption: 'Imagem ilustrativa · Partidas de Futebol Society com opção de gravação por link',
    category: 'Futebol',
    isIllustrative: true,
    featuredSpan: 'standard',
  },
  {
    id: 'gal-futsal-quadra',
    src: MODALITY_MEDIA.futsal.src,
    alt: 'Imagem ilustrativa de partida rápida em quadra convencional de futsal',
    title: 'Futsal na Quadra Convencional',
    caption: 'Imagem ilustrativa · Quadra convencional preparada para jogos dinâmicos de futsal',
    category: 'Futsal',
    isIllustrative: true,
    featuredSpan: 'standard',
  },
  {
    id: 'gal-volei-rede',
    src: MODALITY_MEDIA.volei.src,
    alt: 'Imagem ilustrativa de ataque na rede em partida de vôlei',
    title: 'Vôlei entre Amigos',
    caption: 'Imagem ilustrativa · Integração e esporte na nossa quadra convencional',
    category: 'Vôlei',
    isIllustrative: true,
    featuredSpan: 'standard',
  },
  {
    id: 'gal-churrasco-lazer',
    src: LEISURE_MEDIA.churrascoLounge.src,
    alt: 'Imagem ilustrativa de área de churrasco, bar e sinuca para confraternização',
    title: 'Churrasco, Bar & Sinuca',
    caption: 'Imagem ilustrativa · Ambiente para reunir amigos e familiares após a partida',
    category: 'Churrasco e confraternizações',
    isIllustrative: true,
    featuredSpan: 'wide',
  },
  {
    id: 'gal-comemoracao-grava-jogo',
    src: GRAVA_JOGO_MEDIA.src,
    alt: 'Imagem ilustrativa de jogadores comemorando lance gravado',
    title: 'Lances Registrados no Grava Jogo',
    caption: 'Imagem ilustrativa · Reviva cada gol e comemoração pelo link da sua partida',
    category: 'Futebol',
    isIllustrative: true,
    featuredSpan: 'standard',
  },
];
