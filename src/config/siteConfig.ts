/**
 * Configurações comerciais e institucionais do Camisa 13.
 * Centraliza dados de contato, links sociais, modalidades, avaliações e textos.
 */

export interface ModalityItem {
  id: 'society' | 'futsal' | 'volei';
  name: string;
  courtNote: string;
  description: string;
  image: string;
  imageAlt: string;
  isIllustrative: boolean;
  whatsappMessage: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  source: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'Camisa 13',
    segment: 'Complexo Esportivo e Entretenimento',
    cityState: 'Gravataí, Rio Grande do Sul',
  },
  contact: {
    whatsappRaw: '5551996150013',
    whatsappDisplay: '(51) 99615-0013',
    addressLine1: 'R. Otávio Rocha, 3092',
    neighborhood: 'Morada do Vale II',
    cityState: 'Gravataí - RS',
    cep: '94120-010',
    fullAddress: 'R. Otávio Rocha, 3092 - Morada do Vale II, Gravataí - RS, 94120-010',
  },
  instagram: {
    /**
     * Preencha com a URL oficial do perfil quando disponível, por exemplo:
     * url: 'https://www.instagram.com/seu_perfil_oficial/'
     */
    url: '',
    /**
     * Preencha com o @ oficial quando disponível, por exemplo: '@camisa13gravatai'
     */
    handle: '',
    statusNote: 'Link oficial em atualização. Em breve você poderá acessar o perfil diretamente por aqui.',
  },
  googleReviews: {
    rating: '4,5',
    ratingOutOf: '5',
    approximateCount: '760',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Camisa+13+R.+Ot%C3%A1vio+Rocha,+3092+-+Morada+do+Vale+II,+Gravata%C3%AD+-+RS,+94120-010',
    reviews: [
      {
        id: 'rev-1',
        quote: 'Um espaço amplo, com quadras de esportes muito legais.',
        source: 'Avaliação no Google',
      },
      {
        id: 'rev-2',
        quote: 'Ambiente agradável, bar com variedade de bebidas, salgados e doces.',
        source: 'Avaliação no Google',
      },
      {
        id: 'rev-3',
        quote: 'Os preços são bons e tem estacionamento do lado de fora.',
        source: 'Avaliação no Google',
      },
    ] as ReviewItem[],
  },
  whatsappMessages: {
    general:
      'Olá! Conheci o Camisa 13 pelo site e gostaria de saber mais sobre reservas de quadras.',
    headerReserve:
      'Olá! Gostaria de verificar os horários disponíveis e reservar uma quadra no Camisa 13.',
    gravaJogo:
      'Olá! Quero reservar uma quadra no Camisa 13 e saber mais sobre o sistema Grava Jogo para registrar minha partida.',
    leisure:
      'Olá! Gostaria de consultar disponibilidade de quadra e espaço para churrasco e confraternização no Camisa 13.',
    finalCta:
      'Olá! Reuni meu time e quero reservar um horário no Camisa 13.',
    floating:
      'Olá! Conheci o Camisa 13 pelo site e gostaria de falar com o atendimento.',
  },
  structureSummary: {
    courts: [
      {
        id: 'quadra-society',
        title: '1 Quadra Society',
        detail: 'Espaço dedicado para partidas de Futebol Society.',
      },
      {
        id: 'quadra-convencional',
        title: '1 Quadra Convencional',
        detail: 'Estrutura preparada para jogos de Futsal e Vôlei.',
      },
    ],
  },
  gravaJogo: {
    eyebrow: 'Diferencial Exclusivo',
    title: 'SEU JOGO NÃO TERMINA QUANDO O APITO SOA.',
    subtitle: 'JOGUE. GRAVE. REVIVA.',
    description:
      'No Camisa 13, sua partida pode ficar registrada! Com nosso sistema de gravação, você tem acesso aos registros do jogo por meio de um link. Reviva os melhores lances, relembre aquela jogada incrível e compartilhe os momentos com seus amigos.',
    ctaLabel: 'QUERO REGISTRAR MINHA PARTIDA',
    portalCtaLabel: 'ACESSAR GRAVA JOGO',
    /**
     * Preencha com o link oficial do Camisa 13 no Grava Jogo quando disponível, por exemplo:
     * portalUrl: 'https://...'
     */
    portalUrl: '',
    portalPendingNote:
      'Link oficial do Grava Jogo em atualização. Solicite o link da sua partida diretamente pelo WhatsApp.',
    features: [
      {
        id: 'cameras',
        title: 'Câmeras de gravação',
        description: 'Cobertura posicionada na quadra para registrar os principais momentos da partida.',
      },
      {
        id: 'link-access',
        title: 'Acesso por link',
        description: 'Receba e acesse os registros do seu jogo diretamente pelo link do Grava Jogo.',
      },
      {
        id: 'replay',
        title: 'Reviva os lances',
        description: 'Relembre gols, defesas e jogadas decisivas depois que a partida terminar.',
      },
      {
        id: 'share',
        title: 'Compartilhe com o time',
        description: 'Envie os melhores momentos nos grupos e guarde as resenhas com seus amigos.',
      },
    ],
  },
  leisureSpaces: [
    {
      id: 'churrasco',
      title: 'Espaço para churrasco',
      description: 'Área preparada para assar aquela carne com a turma logo após o apito final.',
    },
    {
      id: 'bar',
      title: 'Bar com bebidas, salgados e doces',
      description: 'Variedade de bebidas geladas, salgados e doces para recarregar as energias.',
    },
    {
      id: 'sinuca',
      title: 'Mesas de sinuca',
      description: 'A resenha continua fora das quadras com partidas descontraídas de sinuca.',
    },
    {
      id: 'confraternizacao',
      title: 'Ambiente para amigos e familiares',
      description: 'Espaço acolhedor para confraternizações e estacionamento nas proximidades.',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Modalidades', href: '#modalidades' },
  { label: 'Estrutura', href: '#estrutura' },
  { label: 'Grava Jogo', href: '#grava-jogo' },
  { label: 'Contato', href: '#contato' },
];
