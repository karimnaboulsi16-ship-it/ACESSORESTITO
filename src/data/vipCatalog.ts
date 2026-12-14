import type { ExclusiveItem, MembershipPlan } from '../utils/vipLogic';

export const HERO_PREVIEW_ITEM: ExclusiveItem = {
  id: 'hero-vip-salon',
  title: 'Salão Privê — Edição Especial de Boas-Vindas',
  category: 'bastidores',
  categoryLabel: 'Bastidores VIP',
  duration: '18 min',
  releaseInfo: 'Exclusivo 18+ · Full HD · Novo',
  description:
    'Prévia reservada para maiores de 18 anos com acesso aos bastidores do Salão Privê, curadoria completa e convidados da semana.',
  imageUrl: '/src/assets/images/hero_vip_lounge_1797261329310.jpg',
  imageAlt: 'Salão VIP iluminado em vermelho veludo com convidados em traje de gala',
  previewHighlights: [
    'Recepção exclusiva e bastidores sem cortes',
    'Curadoria completa das edições mais bem avaliadas',
    'Áudio original em alta definição',
  ],
  isFeatured: true,
};

export const EXCLUSIVE_CATALOG: ExclusiveItem[] = [
  {
    id: 'backstage-studio',
    title: 'Estúdio Privado: Câmera & Luz de Bastidores',
    category: 'bastidores',
    categoryLabel: 'Bastidores',
    duration: '26 min',
    releaseInfo: '18+ · 4K · Episódio 12',
    description:
      'Bastidores completos da gravação noturna com direção artística, iluminação cinematográfica e entrevistas reservadas.',
    imageUrl: '/src/assets/images/preview_backstage_studio_1797261330752.jpg',
    imageAlt: 'Câmera de cinema e equipe em estúdio com cortinas vermelhas de veludo',
    previewHighlights: [
      'Diário de produção completo em 4K',
      'Cenas extras inéditas para membros',
    ],
    isFeatured: true,
  },
  {
    id: 'cocktail-soiree',
    title: 'Noite Rubi: Encontro Fechado de Membros',
    category: 'ao-vivo',
    categoryLabel: 'Ao Vivo',
    duration: '52 min',
    releaseInfo: '18+ · Gravação Ao Vivo · Semana 49',
    description:
      'Registro integral do encontro noturno com degustação reservada, conversas sem filtro e música ao vivo.',
    imageUrl: '/src/assets/images/preview_cocktail_soiree_1797261330756.jpg',
    imageAlt: 'Taças de cristal com drinques rubi à luz de velas no lounge VIP',
    previewHighlights: [
      'Transmissão gravada na íntegra',
      'Acesso ao chat privado de participantes',
    ],
  },
  {
    id: 'private-screening',
    title: 'Sessão Meia-Noite na Sala Vermelha',
    category: 'acervo',
    categoryLabel: 'Acervo VIP',
    duration: '41 min',
    releaseInfo: '18+ · Acervo Completo · Diretor',
    description:
      'Exibição comentada da nossa seleção mais pedida pela comunidade, disponível sob demanda a qualquer horário.',
    imageUrl: '/src/assets/images/preview_private_screening_1797261330563.jpg',
    imageAlt: 'Sala de cinema privada com poltronas de veludo vermelho e cortinas abertas',
    previewHighlights: [
      'Seleção comentada quadro a quadro',
      'Download liberado no plano VIP Black',
    ],
  },
  {
    id: 'late-night-vinyl',
    title: 'After Privado: Sessão Vinil & Lounge',
    category: 'ao-vivo',
    categoryLabel: 'Ao Vivo',
    duration: '64 min',
    releaseInfo: '18+ · Set Exclusivo · Áudio Hi-Fi',
    description:
      'Madrugada especial comandada no vinil com set fechado para membros ativos e convidados especiais.',
    imageUrl: '/src/assets/images/preview_music_session_1797261330239.jpg',
    imageAlt: 'DJ tocando em toca-discos de vinil em lounge privado com cortinas bordô',
    previewHighlights: [
      'Set completo sem interrupções',
      'Tracklist secreta liberada no grupo',
    ],
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'essencial',
    name: 'Passe Clube 18+',
    tagline: 'Ideal para acompanhar todas as estreias semanais',
    monthlyPrice: 49.9,
    annualMonthlyEquivalent: 34.9,
    features: [
      'Acesso imediato ao acervo de prévias e edições semanais',
      'Entrada no canal privado da comunidade para maiores de 18 anos',
      'Transmissões fechadas ao vivo duas vezes por mês',
      'Cancelamento simples a qualquer momento em um clique',
    ],
  },
  {
    id: 'vip-black',
    name: 'VIP Black Total',
    tagline: 'Experiência completa com bastidores sem cortes',
    monthlyPrice: 89.9,
    annualMonthlyEquivalent: 59.9,
    recommended: true,
    features: [
      'Tudo do Passe Clube 18+ com liberação instantânea',
      'Acervo completo de bastidores inéditos em qualidade 4K',
      'Direito a pedidos de pauta e votações exclusivas da semana',
      'Grupo fechado de networking e alertas prioritários no WhatsApp',
    ],
  },
];

export const COMMUNITY_PROOF = [
  {
    metric: '4.800+',
    label: 'Membros ativos verificados 18+',
    context: 'Comunidade ativa desde 2024',
  },
  {
    metric: '140+',
    label: 'Conteúdos exclusivos no acervo',
    context: 'Novos episódios toda quarta e sexta',
  },
  {
    metric: '98,4%',
    label: 'Taxa de renovação mensal',
    context: 'Avaliação média 4,9 de 5 pelos assinantes',
  },
  {
    metric: '100%',
    label: 'Sigilo e cobrança discreta',
    context: 'Nome genérico na fatura e acesso protegido',
  },
];
