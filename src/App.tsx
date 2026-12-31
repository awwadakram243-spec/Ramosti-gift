import { useCallback, useEffect, useState } from 'react';
import { CelebrationCanvas } from './components/CelebrationCanvas';
import { CountdownLock } from './components/CountdownLock';
import { CustomizerDrawer } from './components/CustomizerDrawer';
import { PasscodeGate } from './components/PasscodeGate';
import { TopBar } from './components/TopBar';
import { FavoritesStep } from './components/steps/FavoritesStep';
import { FinaleStep } from './components/steps/FinaleStep';
import { LetterStep } from './components/steps/LetterStep';
import { MemoriesStep } from './components/steps/MemoriesStep';
import { ReasonsStep } from './components/steps/ReasonsStep';
import { VouchersStep } from './components/steps/VouchersStep';
import { WelcomeStep } from './components/steps/WelcomeStep';
import { DEFAULT_GIFT_CONFIG, GIFT_STEPS } from './data/defaultGift';
import type { GiftConfig, GiftStepId } from './types/gift';
import {
  DEFAULT_PROGRESS,
  clearGiftConfig,
  isSessionUnlocked,
  loadInitialGiftConfig,
  loadProgress,
  resetProgress,
  saveGiftConfig,
  saveProgress,
  setSessionUnlocked,
} from './utils/shareGift';
import type { GiftProgress } from './utils/shareGift';

export default function App() {
  const [config, setConfig] = useState<GiftConfig>(() => loadInitialGiftConfig().config);
  const [timeUnlocked, setTimeUnlocked] = useState<boolean>(
    () => Date.now() >= new Date(config.targetYear, 0, 1, 0, 0, 0, 0).getTime()
  );
  const [unlocked, setUnlocked] = useState<boolean>(() => isSessionUnlocked());
  const [currentStep, setCurrentStep] = useState<GiftStepId>('welcome');
  const [progress, setProgress] = useState<GiftProgress>(() => loadProgress());
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(0);

  useEffect(() => {
    setTimeUnlocked(Date.now() >= new Date(config.targetYear, 0, 1, 0, 0, 0, 0).getTime());
  }, [config.targetYear]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    document.title = `ليلة ${config.targetYear} — إلى ${config.recipientName}`;
  }, [config.targetYear, config.recipientName]);

  const handleUnlock = () => {
    setUnlocked(true);
    setSessionUnlocked(true);
    setBurstTrigger((n) => n + 1);
  };

  const goToStep = (next: GiftStepId) => {
    setCurrentStep(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (next === 'finale') {
      setBurstTrigger((n) => n + 1);
    }
  };

  const handleStartGift = () => {
    setBurstTrigger((n) => n + 1);
    goToStep('letter');
  };

  const handleOpenLetter = () => {
    setProgress((prev) => ({ ...prev, letterOpened: true }));
  };

  const handleRevealFavorite = (id: string) => {
    setProgress((prev) => {
      if (prev.revealedFavorites.includes(id)) return prev;
      return { ...prev, revealedFavorites: [...prev.revealedFavorites, id] };
    });
  };

  const handleRevealAllFavorites = () => {
    setProgress((prev) => ({
      ...prev,
      revealedFavorites: config.favorites.map((item) => item.id),
    }));
    setBurstTrigger((n) => n + 1);
  };

  const handleRevealNextReason = () => {
    setProgress((prev) => ({
      ...prev,
      revealedReasons: Math.min(prev.revealedReasons + 1, config.reasons.length),
    }));
  };

  const handleRevealAllReasons = () => {
    setProgress((prev) => ({
      ...prev,
      revealedReasons: config.reasons.length,
    }));
  };

  const handleToggleVoucher = (id: string) => {
    setProgress((prev) => {
      const exists = prev.claimedVouchers.includes(id);
      return {
        ...prev,
        claimedVouchers: exists
          ? prev.claimedVouchers.filter((v) => v !== id)
          : [...prev.claimedVouchers, id],
      };
    });
  };

  const handleCelebrate = () => {
    setBurstTrigger((n) => n + 1);
  };

  const handleRestart = () => {
    resetProgress();
    setProgress(DEFAULT_PROGRESS);
    goToStep('welcome');
  };

  const handleSaveConfig = (next: GiftConfig) => {
    setConfig(next);
    saveGiftConfig(next);
  };

  const handleResetConfig = () => {
    clearGiftConfig();
    setConfig(DEFAULT_GIFT_CONFIG);
  };

  const stepIdx = GIFT_STEPS.findIndex((s) => s.id === currentStep);

  const handleTimeUnlocked = useCallback(() => {
    setTimeUnlocked(true);
    setBurstTrigger((n) => n + 1);
  }, []);

  if (!timeUnlocked) {
    return (
      <div className="min-h-screen text-[#F6EFE6]">
        <CelebrationCanvas burstTrigger={burstTrigger} />
        <CountdownLock
          recipientName={config.recipientName}
          senderName={config.senderName}
          targetYear={config.targetYear}
          onUnlocked={handleTimeUnlocked}
        />
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="min-h-screen text-[#F6EFE6]">
        <CelebrationCanvas burstTrigger={burstTrigger} />
        <PasscodeGate
          recipientName={config.recipientName}
          senderName={config.senderName}
          expectedPasscode={config.accessPasscode}
          onUnlock={handleUnlock}
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col text-[#F6EFE6]">
      <CelebrationCanvas burstTrigger={burstTrigger} />

      <TopBar
        currentStep={currentStep}
        onSelectStep={goToStep}
        onOpenCustomizer={() => setCustomizerOpen(true)}
        targetYear={config.targetYear}
      />

      <main className="flex-1">
        {currentStep === 'welcome' ? (
          <WelcomeStep config={config} onStart={handleStartGift} />
        ) : null}

        {currentStep === 'letter' ? (
          <LetterStep
            config={config}
            isOpened={progress.letterOpened}
            onOpenLetter={handleOpenLetter}
            onNext={() => goToStep('favorites')}
            onPrev={() => goToStep('welcome')}
          />
        ) : null}

        {currentStep === 'favorites' ? (
          <FavoritesStep
            config={config}
            revealedIds={progress.revealedFavorites}
            onRevealFavorite={handleRevealFavorite}
            onRevealAll={handleRevealAllFavorites}
            onNext={() => goToStep('reasons')}
            onPrev={() => goToStep('letter')}
          />
        ) : null}

        {currentStep === 'reasons' ? (
          <ReasonsStep
            config={config}
            revealedCount={progress.revealedReasons}
            onRevealNext={handleRevealNextReason}
            onRevealAll={handleRevealAllReasons}
            onNext={() => goToStep('memories')}
            onPrev={() => goToStep('favorites')}
          />
        ) : null}

        {currentStep === 'memories' ? (
          <MemoriesStep
            config={config}
            onNext={() => goToStep('vouchers')}
            onPrev={() => goToStep('reasons')}
          />
        ) : null}

        {currentStep === 'vouchers' ? (
          <VouchersStep
            config={config}
            claimedIds={progress.claimedVouchers}
            onToggleVoucher={handleToggleVoucher}
            onNext={() => goToStep('finale')}
            onPrev={() => goToStep('memories')}
          />
        ) : null}

        {currentStep === 'finale' ? (
          <FinaleStep
            config={config}
            claimedIds={progress.claimedVouchers}
            onCelebrate={handleCelebrate}
            onRestart={handleRestart}
            onOpenCustomizer={() => setCustomizerOpen(true)}
          />
        ) : null}
      </main>

      {/* Quiet step indicator footer */}
      <footer className="border-t border-[#E8DCD0]/8 py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-xs text-[#B6A79E] sm:px-8">
          <span>
            معمول بكل حب إلى {config.recipientName}
            <span aria-hidden="true" className="mx-2 opacity-50">
              ·
            </span>
            {config.targetYear}
          </span>

          <div className="flex items-center gap-2" aria-label="التقدم في الخطوات">
            {GIFT_STEPS.map((step, i) => (
              <button
                key={step.id}
                type="button"
                onClick={() => goToStep(step.id)}
                title={step.shortLabel}
                aria-label={step.shortLabel}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === stepIdx
                    ? 'w-6 bg-[#E3B08E]'
                    : i < stepIdx
                      ? 'w-1.5 bg-[#E3B08E]/50'
                      : 'w-1.5 bg-[#E8DCD0]/20 hover:bg-[#E8DCD0]/40'
                }`}
              />
            ))}
          </div>
        </div>
      </footer>

      <CustomizerDrawer
        isOpen={customizerOpen}
        config={config}
        onClose={() => setCustomizerOpen(false)}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
      />
    </div>
  );
}
