import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { GiftConfig } from '../../types/gift';

interface VouchersStepProps {
  config: GiftConfig;
  claimedIds: string[];
  onToggleVoucher: (id: string) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function VouchersStep({
  config,
  claimedIds,
  onToggleVoucher,
  onNext,
  onPrev,
}: VouchersStepProps) {
  const claimedCount = config.vouchers.filter((v) => claimedIds.includes(v.id)).length;

  return (
    <section className="animate-step-enter mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-14">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-3">
          <p className="text-xs text-[#E3B08E]">
            <span>الخطوة ٠٦</span>
            <span aria-hidden="true" className="mx-2 text-[#B6A79E]/60">
              ·
            </span>
            <span>وعودي إلك بـ {config.targetYear}</span>
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] font-bold text-[#F6EFE6]">
            وعود طالعة من قلبي إلك
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#B6A79E] sm:text-base">
            اضغطي على كل وعد بدك أأكدلك إياه ونضل ماشيين عليه طول العمر سوا.
          </p>
        </div>

        <span className="text-sm text-[#D8CCC2] tabular-nums">
          ثبّتِ {claimedCount} من {config.vouchers.length}
        </span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {config.vouchers.map((voucher, idx) => {
          const isClaimed = claimedIds.includes(voucher.id);
          return (
            <div
              key={voucher.id}
              className={`flex flex-col justify-between rounded-2xl border p-7 transition-colors duration-200 ${
                isClaimed
                  ? 'border-[#E3B08E]/55 bg-[#221A1D]'
                  : 'border-[#E8DCD0]/14 bg-[#1A1517] hover:border-[#E3B08E]/35'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#B6A79E]">
                  <span className="tabular-nums">وعد {String(idx + 1).padStart(2, '0')}</span>
                  <span>{voucher.validFor}</span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-bold text-[#F6EFE6]">
                  {voucher.title}
                </h3>
                <p className="mt-1 text-sm text-[#E3B08E]">{voucher.subtitle}</p>
                <p className="mt-3 text-sm leading-[1.85] text-[#D8CCC2]">
                  {voucher.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-dashed border-[#E8DCD0]/15 pt-5">
                <span className="text-xs text-[#B6A79E]">
                  {isClaimed ? 'وعد ثابت للأبد' : 'من قلبي إلك'}
                </span>

                <button
                  type="button"
                  onClick={() => onToggleVoucher(voucher.id)}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                    isClaimed
                      ? 'bg-[#E3B08E] text-[#110E10]'
                      : 'border border-[#E3B08E]/40 text-[#E3B08E] hover:bg-[#E3B08E]/10'
                  }`}
                >
                  {isClaimed ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>تم التثبيت</span>
                    </>
                  ) : (
                    <span>ثبّتي الوعد</span>
                  )}
                </button>
              </div>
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
          <span>العودة للذكريات</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#E3B08E] px-6 py-2.5 text-sm font-bold text-[#110E10] transition-colors hover:bg-[#EDC2A4]"
        >
          <span>افتحي المفاجأة الأخيرة</span>
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
