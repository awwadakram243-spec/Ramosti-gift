import { useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, Music2 } from 'lucide-react';
import { HERO_IMAGE_URL } from '../../data/defaultGift';
import type { GiftConfig } from '../../types/gift';
import { SafeImage } from '../SafeImage';

interface WelcomeStepProps {
  config: GiftConfig;
  onStart: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getTimeRemaining(targetYear: number): TimeRemaining {
  const target = new Date(`${targetYear}-01-01T00:00:00`).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    arrived: false,
  };
}

export function WelcomeStep({ config, onStart }: WelcomeStepProps) {
  const [countdown, setCountdown] = useState<TimeRemaining>(() =>
    getTimeRemaining(config.targetYear)
  );

  useEffect(() => {
    setCountdown(getTimeRemaining(config.targetYear));
    const timer = window.setInterval(() => {
      setCountdown(getTimeRemaining(config.targetYear));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.targetYear]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="animate-step-enter mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:py-14">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Copy Column */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-7 lg:py-4">
          <div className="space-y-6">
            <p className="text-sm text-[#E3B08E]">
              <span>هدية رأس السنة</span>
              <span aria-hidden="true" className="mx-2 text-[#B6A79E]/60">
                ·
              </span>
              <span>إلى {config.recipientName}</span>
            </p>

            <h1 className="font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] leading-[1.2] font-bold text-[#F6EFE6]">
              {config.heroTitle}
            </h1>

            <p className="max-w-xl text-base leading-[1.85] text-[#D8CCC2] sm:text-lg">
              {config.heroSubtitle}
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-3 whitespace-nowrap rounded-lg bg-[#E3B08E] px-7 py-3 text-base font-bold text-[#110E10] transition-colors duration-200 hover:bg-[#EDC2A4]"
              >
                <span>افتحي هديتك</span>
                <ArrowLeft className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-[#B6A79E]">
              <span>من {config.senderName}</span>
              <span aria-hidden="true" className="mx-2 opacity-50">
                ·
              </span>
              <span>٧ محطات صغيرة معمولة خصيصاً لكِ</span>
            </p>
          </div>
        </div>

        {/* Real Couple Portrait Column */}
        <div className="mx-auto w-full max-w-sm space-y-3 lg:col-span-5 lg:max-w-[400px]">
          <div className="overflow-hidden rounded-2xl border border-[#E8DCD0]/14 bg-[#1A1517] shadow-2xl">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <SafeImage
                src={HERO_IMAGE_URL}
                alt={`${config.senderName} و${config.recipientName} مع بعض`}
                fallbackTitle={`${config.senderName} و${config.recipientName}`}
                className="h-full w-full object-cover object-[50%_38%]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#110E10]/85 via-[#110E10]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between text-xs text-[#F6EFE6]/90">
                <span>{config.senderName} و{config.recipientName}</span>
                <span>بداية {config.targetYear}</span>
              </div>
            </div>
          </div>

          {/* Song link directly beneath couple photo */}
          <a
            href={config.songUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-xl border border-[#E8DCD0]/14 bg-[#1A1517] px-4 py-3.5 transition-colors duration-200 hover:border-[#E3B08E]/50 hover:bg-[#221A1D]"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E3B08E]/35 bg-[#261D20] text-[#E3B08E]">
                <Music2 className="h-4 w-4" strokeWidth={1.8} />
              </div>
              <div className="min-w-0 text-right">
                <p className="truncate font-serif text-base font-bold text-[#F6EFE6]">
                  {config.songTitle}
                  <span aria-hidden="true" className="mx-1.5 font-sans text-xs font-normal text-[#B6A79E]">
                    ·
                  </span>
                  <span className="font-sans text-xs font-normal text-[#B6A79E]">
                    {config.songArtist}
                  </span>
                </p>
                <p className="truncate text-xs text-[#E3B08E]/90">
                  «{config.songLyric}»
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium text-[#E3B08E]">
              <span>اسمعيها</span>
              <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>

      {/* Full-width quiet countdown strip below split hero */}
      <div className="mt-10 border-t border-[#E8DCD0]/12 pt-7">
        {countdown.arrived ? (
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-serif text-2xl text-[#E3B08E]">
              أهلاً بسنة {config.targetYear} معكِ
            </p>
            <p className="text-sm text-[#B6A79E]">
              أتمنى تكون أول لحظة فيها هي الأجمل على قلبك.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <div className="border-b border-[#E8DCD0]/10 pb-3 sm:border-b-0 sm:pb-0">
              <div className="font-serif text-3xl font-bold text-[#F6EFE6] tabular-nums">
                {pad(countdown.days)}
              </div>
              <div className="mt-1 text-xs text-[#B6A79E]">أيام متبقية على {config.targetYear}</div>
            </div>
            <div className="border-b border-[#E8DCD0]/10 pb-3 sm:border-b-0 sm:pb-0">
              <div className="font-serif text-3xl font-bold text-[#F6EFE6] tabular-nums">
                {pad(countdown.hours)}
              </div>
              <div className="mt-1 text-xs text-[#B6A79E]">ساعة</div>
            </div>
            <div>
              <div className="font-serif text-3xl font-bold text-[#F6EFE6] tabular-nums">
                {pad(countdown.minutes)}
              </div>
              <div className="mt-1 text-xs text-[#B6A79E]">دقيقة</div>
            </div>
            <div>
              <div className="font-serif text-3xl font-bold text-[#E3B08E] tabular-nums">
                {pad(countdown.seconds)}
              </div>
              <div className="mt-1 text-xs text-[#B6A79E]">ثانية</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
