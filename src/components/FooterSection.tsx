import React from 'react';

export const FooterSection: React.FC = () => {
  return (
    <footer className="border-t border-rose-200/15 bg-[#320308] py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
        <div>
          <p className="font-display text-base font-bold text-white">Clube Privê 18+</p>
          <p className="mt-1 text-xs text-rose-200/75">
            Comunidade privada exclusiva para maiores de 18 anos · Cobrança discreta e acesso
            protegido.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-rose-200/80">
          <a href="#previa" className="hover:text-white">
            Prévia
          </a>
          <a href="#conteudos" className="hover:text-white">
            Conteúdos
          </a>
          <a href="#beneficios" className="hover:text-white">
            Benefícios
          </a>
          <a href="#planos" className="hover:text-white">
            Planos
          </a>
          <span>© 2026 Clube Privê 18+</span>
        </div>
      </div>
    </footer>
  );
};
