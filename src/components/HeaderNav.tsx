import React from 'react';

interface HeaderNavProps {
  onEnterVipClick: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-rose-200/15 bg-[#5a060f]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
        <a
          href="#topo"
          className="font-display text-lg font-bold tracking-tight text-[#fff7f3] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d598]"
        >
          Clube Privê 18+
        </a>
      </div>
    </header>
  );
};
