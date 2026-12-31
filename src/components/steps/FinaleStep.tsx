import { Check, Heart, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { GiftConfig } from '../../types/gift';
import { ReplySpace } from '../ReplySpace';

interface FinaleStepProps {
  config: GiftConfig;
  claimedIds: string[];
  onCelebrate: () => void;
  onRestart: () => void;
  onOpenCustomizer: () => void;
}

export function FinaleStep({
  config,
  claimedIds,
  onCelebrate,
  onRestart,
  onOpenCustomizer,
}: FinaleStepProps) {
  const claimedVouchers = config.vouchers.filter((v) => claimedIds.includes(v.id));

  return (
    <section className="animate-step-enter mx-auto max-w-4xl px-5 py-14 text-center sm:px-8 lg:py-20">
      <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#E3B08E]/35 bg-[#1A1517] text-[#E3B08E]">
        <Heart className="h-7 w-7 fill-[#B54D60]/40 text-[#E3B08E]" strokeWidth={1.6} />
      </div>

      <p className="text-sm text-[#E3B08E]">
        <span>الخطوة الأخيرة</span>
        <span aria-hidden="true" className="mx-2 text-[#B6A79E]/60">
          ·
        </span>
        <span>بداية {config.targetYear}</span>
      </p>

      <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.2] font-bold text-[#F6EFE6]">
        {config.finaleTitle}
      </h2>

      <p className="mx-auto mt-6 max-w-xl font-serif text-xl leading-[1.95] text-[#D8CCC2] sm:text-2xl">
        {config.finaleMessage}
      </p>

      <p className="mt-6 text-sm text-[#B6A79E]">
        كل الحب لكِ يا {config.recipientName} — من {config.senderName}
      </p>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={onCelebrate}
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#E3B08E] px-8 py-3 text-base font-bold text-[#110E10] transition-colors hover:bg-[#EDC2A4]"
        >
          <span>اضغطي للاحتفال</span>
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E8DCD0]/20 px-5 py-3 text-sm text-[#F6EFE6] transition-colors hover:border-[#E3B08E]/50 hover:text-[#E3B08E]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>إعادة الرحلة من البداية</span>
        </button>
      </div>

      {claimedVouchers.length > 0 ? (
        <div className="mx-auto mt-14 max-w-xl rounded-2xl border border-[#E8DCD0]/14 bg-[#1A1517] p-7 text-right">
          <p className="text-xs text-[#E3B08E]">الوعود التي ثبّتِها لبداية {config.targetYear}</p>
          <ul className="mt-4 divide-y divide-[#E8DCD0]/10">
            {claimedVouchers.map((voucher) => (
              <li
                key={voucher.id}
                className="flex items-center justify-between gap-4 py-3 text-sm text-[#F6EFE6]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#E3B08E]" />
                  <span>{voucher.title}</span>
                </span>
                <span className="text-xs text-[#B6A79E]">{voucher.subtitle}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <ReplySpace
        recipientName={config.recipientName}
        senderName={config.senderName}
        targetYear={config.targetYear}
      />

      <div className="mt-14 border-t border-[#E8DCD0]/10 pt-7">
        <button
          type="button"
          onClick={onOpenCustomizer}
          className="inline-flex items-center gap-2 text-xs text-[#B6A79E] transition-colors hover:text-[#E3B08E]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>تعديل محتوى الهدية أو نسخ رابط خاص لإرساله لها</span>
        </button>
      </div>
    </section>
  );
}
