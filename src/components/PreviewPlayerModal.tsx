import React, { useEffect, useState } from 'react';
import { X, Play, Pause, ShieldCheck, ArrowRight } from 'lucide-react';
import type { ExclusiveItem } from '../utils/vipLogic';

interface PreviewPlayerModalProps {
  item: ExclusiveItem | null;
  isAgeVerified: boolean;
  onConfirmAge: () => void;
  onClose: () => void;
  onUnlockFullAccess: () => void;
}

export const PreviewPlayerModal: React.FC<PreviewPlayerModalProps> = ({
  item,
  isAgeVerified,
  onConfirmAge,
  onClose,
  onUnlockFullAccess,
}) => {
  const [ageCheckbox, setAgeCheckbox] = useState(false);
  const [ageError, setAgeError] = useState('');
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(18);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setAgeCheckbox(false);
    setAgeError('');
    setIsPlaying(true);
    setProgress(18);
    setImgError(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  useEffect(() => {
    if (!item || !isAgeVerified || !isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 300);
    return () => window.clearInterval(timer);
  }, [item, isAgeVerified, isPlaying]);

  if (!item) return null;

  const handleAgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ageCheckbox) {
      setAgeError('Confirme que você tem 18 anos ou mais para liberar a prévia.');
      return;
    }
    setAgeError('');
    onConfirmAge();
  };

  const activeHighlightIndex = Math.min(
    item.previewHighlights.length - 1,
    Math.floor((progress / 100) * item.previewHighlights.length)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#180104]/85 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-rose-200/20 bg-[#3a040a] shadow-2xl">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-rose-200/15 px-6 py-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#f5d598]">
              {isAgeVerified ? `Prévia Liberada · ${item.duration}` : 'Verificação Obrigatória · +18'}
            </p>
            <h2
              id="preview-modal-title"
              className="truncate font-display text-lg font-bold text-white md:text-xl"
            >
              {item.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de prévia"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-rose-200/20 text-rose-100 transition-colors hover:bg-rose-950 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d598]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {!isAgeVerified ? (
          <form onSubmit={handleAgeSubmit} className="p-6 md:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#f5d598]/40 bg-[#56060f] text-[#f5d598]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Acesso restrito a maiores de 18 anos
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-rose-100/85">
                  Esta prévia integra o acervo privado do Clube Privê 18+. Confirme sua maioridade
                  para assistir imediatamente aos trechos selecionados de{' '}
                  <strong className="text-white">{item.title}</strong>.
                </p>
              </div>
            </div>

            <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-lg border border-rose-200/20 bg-[#2c0307] p-4">
              <input
                type="checkbox"
                checked={ageCheckbox}
                onChange={(e) => {
                  setAgeCheckbox(e.target.checked);
                  if (e.target.checked) setAgeError('');
                }}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#f5d598]"
              />
              <span className="text-sm text-rose-50">
                Declaro ter 18 anos ou mais e concordo em visualizar a prévia exclusiva desta
                comunidade privada.
              </span>
            </label>

            {ageError ? (
              <p role="alert" className="mt-3 text-xs font-medium text-[#ffd0c7]">
                {ageError}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-rose-200/25 px-4 py-2.5 text-sm font-medium text-rose-100 transition-colors hover:bg-rose-950 cursor-pointer"
              >
                Voltar
              </button>
              <button
                type="submit"
                className="rounded-md bg-[#f5d598] px-5 py-2.5 text-sm font-bold text-[#2b0308] transition-colors hover:bg-[#fbe6bd] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Confirmar idade e assistir prévia
              </button>
            </div>
          </form>
        ) : (
          <div className="p-6">
            {/* Simulated Preview Frame */}
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-rose-200/15 bg-[#220205]">
              {!imgError ? (
                <img
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className={`h-full w-full object-cover transition-transform duration-700 ${
                    isPlaying ? 'scale-105' : 'scale-100'
                  }`}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#840b18] to-[#2c0307]" />
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#190104]/90 via-transparent to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-md bg-[#f5d598] px-3.5 py-2 text-xs font-bold text-[#2b0308] transition-colors hover:bg-[#fbe6bd] cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pausar prévia</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Reproduzir prévia</span>
                      </>
                    )}
                  </button>

                  <span className="text-xs font-medium text-rose-100 tabular-nums">
                    Trecho {activeHighlightIndex + 1} de {item.previewHighlights.length} ·{' '}
                    {progress}%
                  </span>
                </div>

                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-rose-200/20">
                  <div
                    className="h-full bg-[#f5d598] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-4 border-t border-rose-200/15 pt-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-[#f5d598]">
                  Agora na prévia: {item.previewHighlights[activeHighlightIndex]}
                </p>
                <p className="mt-1 text-sm text-rose-100/85">
                  Assine a comunidade VIP para assistir à versão integral sem cortes.
                </p>
              </div>

              <button
                type="button"
                onClick={onUnlockFullAccess}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#f5d598] px-5 py-3 text-sm font-bold text-[#2b0308] transition-colors hover:bg-[#fbe6bd] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Desbloquear Acesso Completo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
