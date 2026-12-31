import { useEffect, useState } from 'react';
import { Heart, Lock } from 'lucide-react';

interface CountdownLockProps {
  recipientName: string;
  senderName: string;
  targetYear: number;
  onUnlocked: () => void;
}

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function computeRemaining(targetYear: number): Remaining {
  const targetMs = new Date(targetYear, 0, 1, 0, 0, 0, 0).getTime();
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

export function CountdownLock({
  recipientName,
  senderName,
  targetYear,
  onUnlocked,
}: CountdownLockProps) {
  const [remaining, setRemaining] = useState<Remaining>(() =>
    computeRemaining(targetYear)
  );

  useEffect(() => {
    const check = () => {
      const next = computeRemaining(targetYear);
      setRemaining(next);
      if (next.done) {
        onUnlocked();
      }
    };

    check();
    const timer = window.setInterval(check, 500);
    return () => window.clearInterval(timer);
  }, [targetYear, onUnlocked]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="animate-step-enter w-full max-w-2xl rounded-2xl border border-[#E8DCD0]/14 bg-[#1A1517] px-7 py-12 text-center shadow-2xl sm:px-12 sm:py-16">
        <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#E3B08E]/35 bg-[#241C1F] text-[#E3B08E]">
          <Lock className="h-6 w-6" strokeWidth={1.6} />
        </div>

        <p className="text-xs text-[#E3B08E]">
          <span>مقفول حتى منتصف الليل</span>
          <span aria-hidden="true" className="mx-2 text-[#B6A79E]/60">
            ·
          </span>
          <span dir="ltr">01-01-{targetYear}</span>
        </p>

        <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,3.1rem)] font-bold leading-snug text-[#F6EFE6]">
          استنّي الساعة ١٢ يا {recipientName}
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-[1.9] text-[#D8CCC2] sm:text-base">
          هديتك جاهزة ومخبّية إلك، وما رح تفتح غير لما يدقّ عدّاد السنة الجديدة بالضبط.
        </p>

        <div
          dir="ltr"
          className="mx-auto mt-10 grid max-w-lg grid-cols-4 gap-3 border-y border-[#E8DCD0]/12 py-7 sm:gap-5"
          aria-live="polite"
        >
          <div>
            <div className="font-serif text-[clamp(2rem,5vw,3.25rem)] font-bold leading-none text-[#F6EFE6] tabular-nums">
              {pad(remaining.days)}
            </div>
            <div className="mt-2 text-xs text-[#B6A79E]">يوم</div>
          </div>

          <div>
            <div className="font-serif text-[clamp(2rem,5vw,3.25rem)] font-bold leading-none text-[#F6EFE6] tabular-nums">
              {pad(remaining.hours)}
            </div>
            <div className="mt-2 text-xs text-[#B6A79E]">ساعة</div>
          </div>

          <div>
            <div className="font-serif text-[clamp(2rem,5vw,3.25rem)] font-bold leading-none text-[#F6EFE6] tabular-nums">
              {pad(remaining.minutes)}
            </div>
            <div className="mt-2 text-xs text-[#B6A79E]">دقيقة</div>
          </div>

          <div>
            <div className="font-serif text-[clamp(2rem,5vw,3.25rem)] font-bold leading-none text-[#E3B08E] tabular-nums">
              {pad(remaining.seconds)}
            </div>
            <div className="mt-2 text-xs text-[#B6A79E]">ثانية</div>
          </div>
        </div>

        <p className="mt-7 text-xs text-[#B6A79E]">
          أول ما يصير الوقت 12:00 ليلاً، رح يفتح الباب لحاله
        </p>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#B6A79E]">
          <Heart className="h-3.5 w-3.5 text-[#B54D60]" strokeWidth={1.8} />
          <span>معمولة بكل حب من {senderName}</span>
        </div>
      </div>
    </main>
  );
}
