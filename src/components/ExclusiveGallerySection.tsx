import React, { useState } from 'react';
import { Play, Film } from 'lucide-react';
import {
  filterExclusiveItems,
  type ContentCategory,
  type ExclusiveItem,
} from '../utils/vipLogic';

interface ExclusiveGallerySectionProps {
  items: ExclusiveItem[];
  onOpenPreview: (item: ExclusiveItem) => void;
}

const CATEGORY_TABS: { id: ContentCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'bastidores', label: 'Bastidores' },
  { id: 'ao-vivo', label: 'Ao Vivo' },
  { id: 'acervo', label: 'Acervo VIP' },
];

export const ExclusiveGallerySection: React.FC<ExclusiveGallerySectionProps> = ({
  items,
  onOpenPreview,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ContentCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems = filterExclusiveItems(items, selectedCategory);

  return (
    <section
      id="conteudos"
      className="scroll-mt-20 border-t border-rose-200/15 bg-[#4f050d]/55 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#f5d598]">
              Catálogo Reservado · Maiores de 18 Anos
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold text-white md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Acesso a conteúdos exclusivos que você não encontra em lugar nenhum
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-rose-100/85 md:text-base">
              Selecione qualquer fotografia abaixo para assistir à prévia imediata ou filtre por
              formato de produção.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar conteúdos exclusivos"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-rose-200/15 bg-[#360308] p-1 self-start md:self-auto"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d598] ${
                    isActive
                      ? 'bg-[#f5d598] text-[#2b0308]'
                      : 'text-rose-100/80 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-5 text-xs text-rose-200/75 tabular-nums" data-testid="catalog-count">
          Exibindo {visibleItems.length}{' '}
          {visibleItems.length === 1 ? 'prévia exclusiva' : 'prévias exclusivas'}
        </p>

        {/* Asymmetric Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleItems.map((item, idx) => {
            const hasFailed = failedImages[item.id];
            const isWide = visibleItems.length >= 3 && idx === 0;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenPreview(item)}
                aria-label={`Clique na foto para assistir: ${item.title}`}
                className={`group relative flex flex-col overflow-hidden rounded-xl border border-rose-200/15 bg-[#380309] text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d598] ${
                  isWide ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#2b0206] ${
                    isWide ? 'aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[320px]' : 'aspect-[4/3]'
                  }`}
                >
                  {!hasFailed ? (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#780b16] to-[#340308] p-6 text-center">
                      <Film className="mb-2 h-8 w-8 text-[#f5d598]" aria-hidden="true" />
                      <span className="text-sm font-medium text-rose-100">
                        {item.categoryLabel}
                      </span>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#220205]/85 via-transparent to-transparent"
                  />

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-md border border-[#f5d598]/45 bg-[#230205]/85 px-3 py-1.5 text-[11px] font-bold tracking-wider text-white transition-colors group-hover:bg-[#f5d598] group-hover:text-[#2b0308]">
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      CLIQUE NA FOTO PARA ASSISTIR
                    </span>
                    <span className="text-xs font-medium text-rose-100/90 tabular-nums">
                      {item.duration}
                    </span>
                  </div>
                </div>

                <div
                  className={`flex flex-1 flex-col justify-center p-6 ${
                    isWide ? 'md:col-span-5 md:p-8' : ''
                  }`}
                >
                  <p className="text-xs font-medium text-[#f5d598]">
                    {item.releaseInfo}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-rose-100/85">
                    {item.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-rose-200/10 pt-4 text-xs text-rose-200/80">
                    {item.previewHighlights.map((highlight) => (
                      <li key={highlight}>· {highlight}</li>
                    ))}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
