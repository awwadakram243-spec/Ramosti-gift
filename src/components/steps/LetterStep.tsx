import { ArrowLeft, ArrowRight, Heart, MailOpen } from 'lucide-react';
import type { GiftConfig } from '../../types/gift';

interface LetterStepProps {
  config: GiftConfig;
  isOpened: boolean;
  onOpenLetter: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function LetterStep({
  config,
  isOpened,
  onOpenLetter,
  onNext,
  onPrev,
}: LetterStepProps) {
  const paragraphs = config.letterBody
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section className="animate-step-enter mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-16">
      <div className="mb-10 text-center">
        <p className="text-xs text-[#E3B08E]">
          <span>الخطوة ٠٢</span>
          <span aria-hidden="true" className="mx-2 text-[#B6A79E]/60">
            ·
          </span>
          <span>رسالة من القلب</span>
        </p>
        <h2 className="mt-3 font-serif text-[clamp(2rem,3.5vw,3rem)] font-bold text-[#F6EFE6]">
          كلمات قبل ما تبدأ السنة الجديدة
        </h2>
      </div>

      {!isOpened ? (
        <div className="mx-auto max-w-xl">
          <button
            type="button"
            onClick={onOpenLetter}
            className="group relative flex w-full flex-col items-center justify-center rounded-2xl border border-[#E8DCD0]/18 bg-[#1A1517] px-8 py-16 text-center transition-colors duration-200 hover:border-[#E3B08E]/55"
          >
            {/* Subtle envelope fold lines */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-30"
              aria-hidden="true"
            >
              <svg viewBox="0 0 400 100" className="h-full w-full" preserveAspectRatio="none">
                <path
                  d="M0 0 L200 88 L400 0"
                  fill="none"
                  stroke="#E3B08E"
                  strokeWidth="1"
                />
              </svg>
            </div>

            <div className="animate-subtle-float mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#B54D60]/90 text-[#F6EFE6] shadow-lg transition-transform duration-200 group-hover:scale-105">
              <Heart className="h-8 w-8 fill-[#F6EFE6]/20" strokeWidth={1.6} />
            </div>

            <p className="font-serif text-2xl font-bold text-[#F6EFE6]">
              مظروف مختوم إلى {config.recipientName}
            </p>
            <p className="mt-2.5 text-sm text-[#B6A79E]">
              اضغطي هون لفتح الظرف وقراءة الرسالة
            </p>
          </button>
        </div>
      ) : (
        <article className="animate-envelope-open mx-auto max-w-2xl rounded-2xl border border-[#E8DCD0]/16 bg-[#1A1517] px-7 py-10 sm:px-12 sm:py-14">
          <div className="mb-8 flex items-center justify-between border-b border-[#E8DCD0]/12 pb-5 text-xs text-[#B6A79E]">
            <span>إلى {config.recipientName}</span>
            <span className="inline-flex items-center gap-1.5 text-[#E3B08E]">
              <MailOpen className="h-3.5 w-3.5" />
              <span>بداية {config.targetYear}</span>
            </span>
          </div>

          <p className="font-serif text-2xl font-bold text-[#E3B08E]">
            {config.letterSalutation}
          </p>

          <div className="mt-6 space-y-5 font-serif text-xl leading-[2.05] text-[#F6EFE6]/95">
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-10 border-t border-[#E8DCD0]/12 pt-6">
            <p className="text-sm text-[#B6A79E]">{config.letterClosing}</p>
            <p className="mt-1 font-serif text-2xl font-bold text-[#F6EFE6]">
              {config.senderName}
            </p>
          </div>
        </article>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8DCD0]/10 pt-6">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E8DCD0]/15 px-4 py-2.5 text-sm text-[#B6A79E] transition-colors hover:border-[#E8DCD0]/35 hover:text-[#F6EFE6]"
        >
          <ArrowRight className="h-4 w-4" />
          <span>الخطوة السابقة</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#E3B08E] px-6 py-2.5 text-sm font-bold text-[#110E10] transition-colors hover:bg-[#EDC2A4]"
        >
          <span>{isOpened ? 'كمّلي وشوفي الكلام إلك' : 'تخطّي للخطوة التالية'}</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
