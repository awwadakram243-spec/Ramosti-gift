import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeft, Heart, Lock } from 'lucide-react';

interface PasscodeGateProps {
  recipientName: string;
  senderName: string;
  expectedPasscode: string;
  onUnlock: () => void;
}

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

function normalizeDateCode(value: string): string {
  let result = value.trim();
  ARABIC_DIGITS.forEach((digit, idx) => {
    result = result.replaceAll(digit, String(idx));
  });
  return result.replace(/[^0-9]/g, '');
}

export function PasscodeGate({
  recipientName,
  senderName,
  expectedPasscode,
  onUnlock,
}: PasscodeGateProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const entered = normalizeDateCode(input);
    const expected = normalizeDateCode(expectedPasscode);

    if (entered.length > 0 && entered === expected) {
      setError(false);
      onUnlock();
      return;
    }

    setError(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="animate-step-enter w-full max-w-md rounded-2xl border border-[#E8DCD0]/14 bg-[#1A1517] px-7 py-10 text-center shadow-2xl sm:px-10 sm:py-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#E3B08E]/35 bg-[#241C1F] text-[#E3B08E]">
          <Lock className="h-6 w-6" strokeWidth={1.6} />
        </div>

        <p className="text-xs text-[#E3B08E]">
          <span>هدية خاصة</span>
          <span aria-hidden="true" className="mx-2 text-[#B6A79E]/60">
            ·
          </span>
          <span>إلى {recipientName}</span>
        </p>

        <h1 className="mt-3 font-serif text-3xl font-bold leading-snug text-[#F6EFE6]">
          قبل ما تدخلي يا {recipientName}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[#B6A79E]">
          اكتبي كلمة السر: تاريخ تعارفنا
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label htmlFor="passcode-input" className="sr-only">
              تاريخ تعارفنا
            </label>
            <input
              id="passcode-input"
              type="text"
              dir="ltr"
              autoComplete="off"
              inputMode="numeric"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (error) setError(false);
              }}
              placeholder="DD-MM-YYYY"
              className={`w-full rounded-lg border bg-[#110E10] px-4 py-3.5 text-center font-sans text-lg tracking-widest text-[#F6EFE6] placeholder-[#B6A79E]/45 tabular-nums transition-colors focus:outline-none ${
                error
                  ? 'border-[#E06C75]/70 focus:border-[#E06C75]'
                  : 'border-[#E8DCD0]/18 focus:border-[#E3B08E]'
              }`}
            />
          </div>

          {error ? (
            <p className="text-xs text-[#E88D96]" role="alert">
              التاريخ مش صحيح، جرّبي تكتبي تاريخ تعارفنا بصيغة يوم-شهر-سنة
            </p>
          ) : null}

          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#E3B08E] px-6 py-3 text-base font-bold text-[#110E10] transition-colors hover:bg-[#EDC2A4]"
          >
            <span>افتحي هديتك</span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-8 flex items-center justify-center gap-2 border-t border-[#E8DCD0]/10 pt-5 text-xs text-[#B6A79E]">
          <Heart className="h-3.5 w-3.5 text-[#B54D60]" strokeWidth={1.8} />
          <span>معمولة بكل حب من {senderName}</span>
        </div>
      </div>
    </main>
  );
}
