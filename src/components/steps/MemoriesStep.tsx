import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { GiftConfig } from '../../types/gift';

interface MemoriesStepProps {
  config: GiftConfig;
  onNext: () => void;
  onPrev: () => void;
}

export function MemoriesStep({ config, onNext, onPrev }: MemoriesStepProps) {
  return (
    <section className="animate-step-enter mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-14">
      <div className="mb-12 space-y-3">
          <p className="text-xs text-[#E3B08E]">
            <span>الخطوة ٠٥</span>
            <span aria-hidden="true" className="mx-2 text-[#B6A79E]/60">
              ·
            </span>
            <span>السنة معكِ</span>
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] font-bold text-[#F6EFE6]">
            سنة جد ختامها مسك
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#B6A79E] sm:text-base">
            من يوم ما عرفتك وكل شي صار أحلى وأدفى.
          </p>
      </div>

      <div className="relative space-y-0 border-r border-[#E8DCD0]/16 pr-7 sm:pr-10">
        {config.memories.map((memory, idx) => (
          <div
            key={memory.id}
            className={`relative pb-10 ${idx === config.memories.length - 1 ? 'pb-2' : ''}`}
          >
            {/* Subtle timeline point */}
            <span
              aria-hidden="true"
              className="absolute -right-[33px] top-2 h-2.5 w-2.5 rounded-full border border-[#E3B08E] bg-[#110E10] sm:-right-[45px]"
            />

            <div className="space-y-2 rounded-2xl border border-[#E8DCD0]/12 bg-[#1A1517] p-6 sm:p-7">
              <p className="text-xs text-[#E3B08E]">{memory.period}</p>
              <h3 className="font-serif text-2xl font-bold text-[#F6EFE6]">
                {memory.title}
              </h3>
              <p className="max-w-2xl text-sm leading-[1.9] text-[#D8CCC2] sm:text-base">
                {memory.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8DCD0]/10 pt-6">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E8DCD0]/15 px-4 py-2.5 text-sm text-[#B6A79E] transition-colors hover:border-[#E8DCD0]/35 hover:text-[#F6EFE6]"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة للأسباب</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#E3B08E] px-6 py-2.5 text-sm font-bold text-[#110E10] transition-colors hover:bg-[#EDC2A4]"
        >
          <span>الخطوة التالية: وعودي إلك</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
