import React, { useEffect, useState } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { PreviewPlayerModal } from './components/PreviewPlayerModal';
import { FooterSection } from './components/FooterSection';
import { HERO_PREVIEW_ITEM } from './data/vipCatalog';
import type { ExclusiveItem } from './utils/vipLogic';
import { trackMetaEvent } from './utils/metaTracking';

const AGE_STORAGE_KEY = 'clube_prive_age_verified_18';

export default function App() {
  const [activePreviewItem, setActivePreviewItem] = useState<ExclusiveItem | null>(null);

  const [isAgeVerified, setIsAgeVerified] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return true;
      return window.localStorage.getItem(AGE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    trackMetaEvent('ViewContent', { contentName: 'Comunidade VIP 18+' });
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(AGE_STORAGE_KEY, String(isAgeVerified));
    } catch {
      // ignore storage failure
    }
  }, [isAgeVerified]);

  const handleConfirmAge = () => {
    setIsAgeVerified(true);
  };

  const handleClosePreview = () => {
    setActivePreviewItem(null);
  };

  return (
    <div className="min-h-screen text-[#fff7f3]">
      <HeaderNav onEnterVipClick={handleClosePreview} />

      <main>
        <HeroSection
          heroItem={HERO_PREVIEW_ITEM}
          isAgeVerified={isAgeVerified}
          onOpenPreview={(item) => setActivePreviewItem(item)}
          onJoinClick={handleClosePreview}
        />
      </main>

      <FooterSection />

      <PreviewPlayerModal
        item={activePreviewItem}
        isAgeVerified={isAgeVerified}
        onConfirmAge={handleConfirmAge}
        onClose={handleClosePreview}
        onUnlockFullAccess={handleClosePreview}
      />
    </div>
  );
}
