import { ArrowLeft, ArrowRight, Eye, Heart } from 'lucide-react';
import type { GiftConfig } from '../../types/gift';

interface FavoritesStepProps {
  config: GiftConfig;
  revealedIds: string[];
  onRevealFavorite: (id: string) => void;
  onRevealAll: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function FavoritesStep({
  config,
  revealedIds,
  onRevealFavorite,
  onRevealAll,
  onNext,
  onPrev,
}: FavoritesStepProps) {
  const revealedCount = config.favorites.filter((item) =>
    revealedIds.includes(item.id)
  ).length;
  const allRevealed = revealedCount === config.favorites.length;

  return (
    <section className="animate-step-enter mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-3">
          <p className="text-xs text-[#E3B08E]">
            <span>الخطوة ٠٣</span>
            <span aria-hidden="true" className="mx-2 text-[#B6A79E]/60">
              ·
            </span>
            <span>كلام إلك أنتِ</span>
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] font-bold text-[#F6EFE6]">
            اضغطي على كل بطاقة لتشوفي كلامي إلك
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#B6A79E] sm:text-base">
            كل بطاقة فيها كلمة طالعة من قلبي إلك يا {config.recipientName}.
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="text-[#D8CCC2] tabular-nums">
            تم فتح {revealedCount} من {config.favorites.length}
          </span>
          {!allRevealed ? (
            <button
              type="button"
              onClick={onRevealAll}
              className="shrink-0 whitespace-nowrap border-b border-[#E3B08E]/50 pb-0.5 text-xs font-medium text-[#E3B08E] transition-colors hover:border-[#E3B08E]"
            >
              افتحي الكل
            </button>
          ) : null}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {config.favorites.map((item, idx) => {
          const isRevealed = revealedIds.includes(item.id);
          const spanClass =
            config.favorites.length === 5 && idx >= 3
              ? 'lg:col-span-3'
              : 'lg:col-span-2';
          const num = String(idx + 1).padStart(2, '0');

          return (
            <div
              key={item.id}
              className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${spanClass} ${
                isRevealed
                  ? 'border-[#E3B08E]/35 bg-[#20191C]'
                  : 'border-[#E8DCD0]/14 bg-[#1A1517] hover:border-[#E3B08E]/50'
              }`}
            >
              {!isRevealed ? (
                <button
                  type="button"
                  onClick={() => onRevealFavorite(item.id)}
                  className="group flex h-full min-h-[250px] w-full flex-col justify-between p-7 text-right"
                >
                  <div className="flex w-full items-center justify-between text-xs text-[#B6A79E]">
                    <span className="tabular-nums">{num}</span>
                    <span>{item.detailLabel}</span>
                  </div>

                  <div className="my-7 space-y-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3B08E]/35 text-[#E3B08E] transition-transform duration-200 group-hover:scale-105">
                      <Eye className="h-4 w-4" strokeWidth={1.6} />
                    </div>
                    <h3 className="font-serif text-2xl font-bold leading-snug text-[#F6EFE6]">
                      {item.clue}
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#E3B08E]">
                    <span>اضغطي واقرئي</span>
                    <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
                  </span>
                </button>
              ) : (
                <div className="animate-card-reveal flex h-full min-h-[250px] flex-col justify-between p-7 sm:p-8">
                  <div className="space-y-4">
                    <p className="text-xs text-[#E3B08E]">
                      <span className="tabular-nums">{num}</span>
                      <span aria-hidden="true" className="mx-2 text-[#B6A79E]/60">
                        ·
                      </span>
                      <span>{item.detailLabel}</span>
                    </p>

                    <h3 className="font-serif text-3xl font-bold text-[#F6EFE6]">
                      {item.title}
                    </h3>

                    <div className="h-px w-12 bg-[#E3B08E]/35" aria-hidden="true" />

                    <p className="font-serif text-xl leading-[1.9] text-[#EFE5DC]">
                      {item.note}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center gap-2 border-t border-[#E8DCD0]/10 pt-4 text-xs text-[#B6A79E]">
                    <Heart className="h-3.5 w-3.5 text-[#B54D60]" strokeWidth={2} />
                    <span>من قلبي إلك يا {config.recipientName}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8DCD0]/10 pt-6">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E8DCD0]/15 px-4 py-2.5 text-sm text-[#B6A79E] transition-colors hover:border-[#E8DCD0]/35 hover:text-[#F6EFE6]"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة للرسالة</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#E3B08E] px-6 py-2.5 text-sm font-bold text-[#110E10] transition-colors hover:bg-[#EDC2A4]"
        >
          <span>{allRevealed ? 'الخطوة التالية: ليش أنتِ' : 'متابعة للخطوة التالية'}</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
