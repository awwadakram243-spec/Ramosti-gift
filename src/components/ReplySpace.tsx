import { useEffect, useState } from 'react';
import { Check, Copy, Send, Trash2 } from 'lucide-react';

interface ReplySpaceProps {
  recipientName: string;
  senderName: string;
  targetYear: number;
}

const REPLY_STORAGE_KEY = 'ny_gift_reply_note_v1';

export function ReplySpace({
  recipientName,
  senderName,
  targetYear,
}: ReplySpaceProps) {
  const [message, setMessage] = useState<string>(() => {
    try {
      return window.localStorage.getItem(REPLY_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(REPLY_STORAGE_KEY, message);
    } catch {
      // Ignore storage errors if quota exceeded
    }
  }, [message]);

  const trimmed = message.trim();
  const charCount = message.length;
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;

  const handleCopy = async () => {
    if (!trimmed) return;
    setCopyError(false);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(message);
      } else {
        const temp = document.createElement('textarea');
        temp.value = message;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopyError(true);
    }
  };

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      window.setTimeout(() => setConfirmClear(false), 3500);
      return;
    }
    setMessage('');
    setConfirmClear(false);
    setCopied(false);
  };

  const whatsappHref = trimmed
    ? `https://wa.me/?text=${encodeURIComponent(trimmed)}`
    : '#';

  return (
    <div className="mx-auto mt-14 max-w-2xl rounded-2xl border border-[#E8DCD0]/14 bg-[#1A1517] p-7 text-right sm:p-9">
      <div className="mb-5 space-y-2">
        <p className="text-xs text-[#E3B08E]">
          <span>مساحتك أنتِ يا {recipientName}</span>
          <span aria-hidden="true" className="mx-2 text-[#B6A79E]/60">
            ·
          </span>
          <span>بداية {targetYear}</span>
        </p>
        <h3 className="font-serif text-2xl font-bold text-[#F6EFE6] sm:text-3xl">
          اكتبيلي اللي في قلبك
        </h3>
        <p className="text-sm leading-relaxed text-[#B6A79E]">
          هالمساحة مفتوحة إلك بالكامل — اكتبي قد ما بدك بدون أي حد للحروف، وكلامك بينحفظ لحاله هون.
        </p>
      </div>

      <label htmlFor="ramoosti-reply" className="sr-only">
        رسالتك إلى {senderName}
      </label>
      <textarea
        id="ramoosti-reply"
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          if (confirmClear) setConfirmClear(false);
        }}
        placeholder={`اكتبي هون اللي في بالك يا ${recipientName}...`}
        rows={7}
        className="min-h-[190px] w-full resize-y rounded-xl border border-[#E8DCD0]/16 bg-[#110E10] px-5 py-4 font-serif text-xl leading-[1.9] text-[#F6EFE6] placeholder-[#B6A79E]/50 transition-colors focus:border-[#E3B08E] focus:outline-none"
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B6A79E]">
        <span className="tabular-nums">
          {wordCount} كلمة
          <span aria-hidden="true" className="mx-2 opacity-50">
            ·
          </span>
          {charCount} حرف
        </span>
        <span>{trimmed ? 'محفوظة تلقائياً على جهازك' : 'اكتبي على راحتك بدون أي حد'}</span>
      </div>

      {copyError ? (
        <p className="mt-3 text-xs text-[#E88D96]">
          تعذّر النسخ التلقائي، تقدرين تحدّدي النص وتنسخيه يدوي.
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E8DCD0]/10 pt-5">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!trimmed}
          onClick={(e) => {
            if (!trimmed) e.preventDefault();
          }}
          className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-bold transition-colors ${
            trimmed
              ? 'bg-[#E3B08E] text-[#110E10] hover:bg-[#EDC2A4]'
              : 'cursor-not-allowed bg-[#E3B08E]/25 text-[#110E10]/60'
          }`}
        >
          <Send className="h-4 w-4" />
          <span>ابعتيها لـ {senderName} على واتساب</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          disabled={!trimmed}
          className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2.5 text-xs font-medium transition-colors ${
            trimmed
              ? 'border-[#E8DCD0]/20 text-[#F6EFE6] hover:border-[#E3B08E]/50 hover:text-[#E3B08E]'
              : 'cursor-not-allowed border-[#E8DCD0]/10 text-[#B6A79E]/50'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#E3B08E]" />
              <span>تم النسخ</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>نسخ الكلام</span>
            </>
          )}
        </button>

        {trimmed ? (
          <button
            type="button"
            onClick={handleClear}
            className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2.5 text-xs transition-colors ${
              confirmClear
                ? 'border-[#E06C75]/60 text-[#E88D96]'
                : 'border-[#E8DCD0]/14 text-[#B6A79E] hover:border-[#E06C75]/40 hover:text-[#E88D96]'
            }`}
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>{confirmClear ? 'أكّدي المسح' : 'مسح'}</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
