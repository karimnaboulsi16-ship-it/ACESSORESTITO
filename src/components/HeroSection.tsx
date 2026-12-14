import React from 'react';
import { Play } from 'lucide-react';
import type { ExclusiveItem } from '../utils/vipLogic';
import { trackMetaEvent } from '../utils/metaTracking';

interface HeroSectionProps {
  heroItem: ExclusiveItem;
  isAgeVerified: boolean;
  onOpenPreview: (item: ExclusiveItem) => void;
  onJoinClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroItem,
  onOpenPreview,
}) => {
  return (
    <section id="topo" className="relative pt-10 pb-14 md:pt-14 md:pb-16">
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

          {/* Centered Video Card Underneath with 4 Attached Previews */}
          <div className="w-full max-w-3xl">
            <a
              href="https://pay.sharkautomacoes.com/a2401f85"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackMetaEvent('InitiateCheckout', { contentName: heroItem.title })
              }
              aria-label="Clique aqui para assistir e acessar a página VIP em nova aba"
              className="group relative block aspect-[16/9] w-full overflow-hidden rounded-xl border border-rose-200/20 bg-[#2b0308] text-left shadow-2xl transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d598]"
            >
              {/* 2x2 Grid of Attached Previews */}
              <div
                aria-hidden="true"
                className="grid h-full w-full grid-cols-2 grid-rows-2 gap-0.5 bg-[#2b0308]"
              >
                <img
                  src="/assets/aistudio/magrinha-puta-dando-pra-tr-s-homens-20-blurred-blurred_439e3da8.jpg"
                  alt="Prévia exclusiva 1"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <img
                  src="/assets/aistudio/images__4_-blurred-blurred_1c127abb.jpg"
                  alt="Prévia exclusiva 2"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <img
                  src="/assets/aistudio/images__6_-blurred-blurred_93550412.jpg"
                  alt="Prévia exclusiva 3"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <img
                  src="/assets/aistudio/images__5_-blurred-blurred_bbebd2f2.jpg"
                  alt="Prévia exclusiva 4"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              {/* Contrast Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#190104]/95 via-[#220205]/45 to-[#190104]/30"
              />

              {/* Centered Play Indicator */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <span className="inline-flex items-center gap-2.5 rounded-md bg-[#f5d598] px-5 py-3 text-xs font-bold tracking-wider text-[#2b0308] shadow-md transition-colors group-hover:bg-[#fbe6bd]">
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>CLIQUE AQUI PARA ASSISTIR</span>
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-left">
                <p className="text-xs font-medium text-[#f5d598]">
                  {heroItem.releaseInfo}
                </p>
              </div>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
