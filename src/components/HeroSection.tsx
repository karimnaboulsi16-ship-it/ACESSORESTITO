import React from 'react';
import { Lock, Check, ArrowRight } from 'lucide-react';
import type { ExclusiveItem } from '../utils/vipLogic';
import { trackMetaEvent } from '../utils/metaTracking';

interface HeroSectionProps {
  heroItem: ExclusiveItem;
  isAgeVerified: boolean;
  onOpenPreview: (item: ExclusiveItem) => void;
  onJoinClick: () => void;
}

const PREVIEW_PHOTOS = [
  {
    src: '/assets/aistudio/magrinha-puta-dando-pra-tr-s-homens-20-blurred-blurred_439e3da8.jpg',
    alt: 'Prévia bloqueada 1',
  },
  {
    src: '/assets/aistudio/images__4_-blurred-blurred_1c127abb.jpg',
    alt: 'Prévia bloqueada 2',
  },
  {
    src: '/assets/aistudio/images__6_-blurred-blurred_93550412.jpg',
    alt: 'Prévia bloqueada 3',
  },
  {
    src: '/assets/aistudio/images__5_-blurred-blurred_bbebd2f2.jpg',
    alt: 'Prévia bloqueada 4',
  },
];

const VIP_INCLUDED_ITEMS = [
  'Ligação de vídeo',
  '+1000 fotos',
  '+1000 vídeos',
  'Pedidos personalizados',
  'Realiza fetiche',
  'Sem censura',
  'Triplo',
  'Bi',
  'Lésbica',
];

export const HeroSection: React.FC<HeroSectionProps> = ({ heroItem }) => {
  return (
    <section id="topo" className="relative pt-10 pb-14 md:pt-14 md:pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <div
          id="previa"
          className="scroll-mt-20 flex flex-col items-center gap-8 text-center"
        >
          {/* Centered Headline */}
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-center">
            <h1
              className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white text-center"
              style={{ textWrap: 'balance' }}
            >
              ACHEI AS MELHORES DELA
            </h1>
            <p className="mt-3 text-base font-medium text-rose-100/90 md:text-lg">
              Acesso imediato e renovação diária
            </p>
          </div>

          {/* 4 Locked Preview Photos */}
          <div className="w-full max-w-3xl">
            <div className="grid aspect-[16/9] w-full grid-cols-2 grid-rows-2 gap-1.5 overflow-hidden rounded-xl border border-rose-200/20 bg-[#2b0308] p-1.5 shadow-2xl">
              {PREVIEW_PHOTOS.map((photo) => (
                <div
                  key={photo.src}
                  className="relative h-full w-full overflow-hidden rounded-lg bg-[#220205]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#190104]/45"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#f5d598]/55 bg-[#2b0308]/85 text-[#f5d598] shadow-lg">
                      <Lock className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section Below Photos: Included Items + Green Checkout CTA */}
          <div className="w-full max-w-2xl rounded-xl border border-rose-200/15 bg-[#360308]/90 px-6 py-7 shadow-xl md:px-10">
            <ul className="grid grid-cols-1 gap-x-8 text-left sm:grid-cols-2">
              {VIP_INCLUDED_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border-b border-rose-200/15 py-2.5 text-base font-medium text-white"
                >
                  <Check
                    className="h-5 w-5 shrink-0 text-[#4ade80]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href="https://www.crownbot.com.br/c/acessorestrito"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackMetaEvent('InitiateCheckout', {
                    contentName: heroItem.title,
                  })
                }
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#15803d] px-6 py-4 text-sm font-bold tracking-wide text-white shadow-lg transition-colors duration-150 hover:bg-[#16a34a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:text-base whitespace-nowrap"
              >
                <span>QUERO ACESSAR AGORA</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
