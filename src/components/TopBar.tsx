import { SlidersHorizontal } from 'lucide-react';
import { GIFT_STEPS } from '../data/defaultGift';
import type { GiftStepId } from '../types/gift';

interface TopBarProps {
  currentStep: GiftStepId;
  onSelectStep: (step: GiftStepId) => void;
  onOpenCustomizer: () => void;
  targetYear: number;
}

const NAV_STEPS: GiftStepId[] = ['welcome', 'letter', 'favorites', 'memories', 'vouchers'];

export function TopBar({
  currentStep,
  onSelectStep,
  onOpenCustomizer,
  targetYear,
}: TopBarProps) {
  const currentIndex = GIFT_STEPS.findIndex((s) => s.id === currentStep);
  const progressPercent = ((currentIndex + 1) / GIFT_STEPS.length) * 100;

  return (
    <header className="sticky top-0 z-30 border-b border-[#E8DCD0]/10 bg-[#110E10]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single wordmark */}
        <button
          type="button"
          onClick={() => onSelectStep('welcome')}
          className="shrink-0 whitespace-nowrap font-serif text-xl font-bold tracking-normal text-[#F6EFE6] transition-colors hover:text-[#E3B08E]"
        >
          ليلة {targetYear}
        </button>

        {/* Zone 2: 5 clean single-line text nav links */}
        <nav
          aria-label="أقسام الهدية"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_STEPS.map((stepId) => {
            const def = GIFT_STEPS.find((s) => s.id === stepId);
            if (!def) return null;
            const isActive =
              currentStep === stepId ||
              (stepId === 'favorites' && currentStep === 'reasons') ||
              (stepId === 'vouchers' && currentStep === 'finale');
            return (
              <button
                key={stepId}
                type="button"
                onClick={() => onSelectStep(stepId)}
                className={`shrink-0 whitespace-nowrap border-b pb-0.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'border-[#E3B08E] text-[#F6EFE6]'
                    : 'border-transparent text-[#B6A79E] hover:text-[#F6EFE6]'
                }`}
              >
                {def.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary subtle action */}
        <button
          type="button"
          onClick={onOpenCustomizer}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E8DCD0]/20 bg-[#1A1517] px-3.5 py-2 text-xs font-medium text-[#F6EFE6] transition-colors hover:border-[#E3B08E]/50 hover:text-[#E3B08E]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>تخصيص</span>
        </button>
      </div>

      {/* Whisper-thin hairline journey progress */}
      <div className="h-[1px] w-full bg-[#E8DCD0]/5" aria-hidden="true">
        <div
          className="h-full bg-[#E3B08E]/75 transition-[width] duration-500 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
}
