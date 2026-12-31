import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import type { GiftConfig } from '../../types/gift';

interface ReasonsStepProps {
  config: GiftConfig;
  revealedCount: number;
  onRevealNext: () => void;
  onRevealAll: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function ReasonsStep({
  config,
  revealedCount,
  onRevealNext,
  onRevealAll,
  onNext,
  onPrev,
}: ReasonsStepProps) {
  const safeCount = Math.min(Math.max(1, revealedCount), config.reasons.length);
  const visibleReasons = config.reasons.slice(0, safeCount);
  const hasMore = safeCount < config.reasons.length;

  return (
    <section className="animate-step-enter mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-14">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-3">
          <p className="text-xs text-[#E3B08E]">
            <span>الخطوة ٠٤</span>
            <span aria-hidden="true" className="mx-2 text-[#B6A79E]/60">
              ·
            </span>
            <span>ليش بحبك؟</span>
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] font-bold text-[#F6EFE6]">
            أسباب صغيرة بتعنيلي الكثير
          </h2>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="text-[#D8CCC2] tabular-nums">
            {safeCount} من {config.reasons.length}
          </span>
          {hasMore ? (
            <button
              type="button"
              onClick={onRevealAll}
              className="shrink-0 whitespace-nowrap border-b border-[#E3B08E]/50 pb-0.5 text-xs font-medium text-[#E3B08E] hover:border-[#E3B08E]"
            >
              إظهار الجميع
            </button>
          ) : null}
        </div>
      </div>

      <div className="divide-y divide-[#E8DCD0]/12 border-y border-[#E8DCD0]/12">
        {visibleReasons.map((reason, idx) => (
          <div
            key={reason.id}
            className="animate-card-reveal flex flex-col gap-3 py-7 sm:flex-row sm:items-baseline sm:gap-8"
          >
            <span className="shrink-0 font-serif text-2xl font-bold text-[#E3B08E] tabular-nums sm:w-14">
              {String(idx + 1).padStart(2, '0')}.
            </span>
            <div className="flex-1 space-y-1.5">
              <p className="font-serif text-2xl leading-[1.65] text-[#F6EFE6] sm:text-[1.65rem]">
                {reason.text}
              </p>
              <p className="text-xs text-[#B6A79E]">{reason.whisper}</p>
            </div>
          </div>
        ))}
      </div>

      {hasMore ? (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onRevealNext}
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg border border-[#E3B08E]/45 bg-[#1A1517] px-7 py-3 text-sm font-bold text-[#E3B08E] transition-colors hover:bg-[#231C1F]"
          >
            <Plus className="h-4 w-4" />
            <span>اكشفي سبباً آخر</span>
          </button>
        </div>
      ) : null}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8DCD0]/10 pt-6">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E8DCD0]/15 px-4 py-2.5 text-sm text-[#B6A79E] transition-colors hover:border-[#E8DCD0]/35 hover:text-[#F6EFE6]"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة للكلام إلك</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#E3B08E] px-6 py-2.5 text-sm font-bold text-[#110E10] transition-colors hover:bg-[#EDC2A4]"
        >
          <span>الخطوة التالية: ذكرياتنا</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
