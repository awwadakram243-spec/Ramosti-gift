import { useEffect, useState } from 'react';
import { Check, Link2, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { DEFAULT_GIFT_CONFIG } from '../data/defaultGift';
import type { GiftConfig } from '../types/gift';
import { buildShareableGiftUrl } from '../utils/shareGift';

interface CustomizerDrawerProps {
  isOpen: boolean;
  config: GiftConfig;
  onClose: () => void;
  onSave: (next: GiftConfig) => void;
  onReset: () => void;
}

type EditorTab = 'basics' | 'letter' | 'favorites' | 'reasons' | 'memories' | 'vouchers';

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'basics', label: 'الأسماء' },
  { id: 'letter', label: 'الرسالة' },
  { id: 'favorites', label: 'كلام إلك' },
  { id: 'reasons', label: 'الأسباب' },
  { id: 'memories', label: 'الذكريات' },
  { id: 'vouchers', label: 'الوعود' },
];

const inputClass =
  'w-full rounded-lg border border-[#E8DCD0]/16 bg-[#110E10] px-3.5 py-2.5 text-sm text-[#F6EFE6] placeholder-[#B6A79E]/60 transition-colors focus:border-[#E3B08E] focus:outline-none';

const labelClass = 'mb-1.5 block text-xs font-medium text-[#D8CCC2]';

export function CustomizerDrawer({
  isOpen,
  config,
  onClose,
  onSave,
  onReset,
}: CustomizerDrawerProps) {
  const [draft, setDraft] = useState<GiftConfig>(config);
  const [activeTab, setActiveTab] = useState<EditorTab>('basics');
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(config);
      setCopied(false);
      setCopyError(false);
      setSavedNotice(false);
    }
  }, [isOpen, config]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(draft);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleCopyLink = async () => {
    onSave(draft);
    setCopyError(false);
    try {
      const url = buildShareableGiftUrl(draft);
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const temp = document.createElement('textarea');
        temp.value = url;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2800);
    } catch {
      setCopyError(true);
    }
  };

  const handleReset = () => {
    setDraft(DEFAULT_GIFT_CONFIG);
    onReset();
    setSavedNotice(false);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex justify-start bg-[#0A0809]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="تخصيص الهدية"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-xl flex-col border-l border-[#E8DCD0]/14 bg-[#171215] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E8DCD0]/12 px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#F6EFE6]">تخصيص الهدية</h2>
            <p className="mt-0.5 text-xs text-[#B6A79E]">
              عدّل الأسماء والأشياء التي تحبها، ثم انسخ الرابط لإرساله لها.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8DCD0]/14 text-[#B6A79E] transition-colors hover:border-[#E3B08E]/40 hover:text-[#F6EFE6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-[#E8DCD0]/10 px-6 py-3">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#E3B08E] text-[#110E10]'
                    : 'text-[#B6A79E] hover:bg-[#231C1F] hover:text-[#F6EFE6]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Editor Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {activeTab === 'basics' ? (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="rec-name">اسمها / اللقب</label>
                  <input
                    id="rec-name"
                    type="text"
                    className={inputClass}
                    value={draft.recipientName}
                    onChange={(e) => setDraft({ ...draft, recipientName: e.target.value })}
                    placeholder="مثال: سارة"
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="sen-name">اسمك</label>
                  <input
                    id="sen-name"
                    type="text"
                    className={inputClass}
                    value={draft.senderName}
                    onChange={(e) => setDraft({ ...draft, senderName: e.target.value })}
                    placeholder="مثال: أحمد"
                  />
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="target-year">سنة الاحتفال</label>
                <input
                  id="target-year"
                  type="number"
                  className={inputClass}
                  value={draft.targetYear}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      targetYear: Number(e.target.value) || 2027,
                    })
                  }
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="hero-title">عنوان البداية</label>
                <input
                  id="hero-title"
                  type="text"
                  className={inputClass}
                  value={draft.heroTitle}
                  onChange={(e) => setDraft({ ...draft, heroTitle: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="hero-sub">الوصف القصير في البداية</label>
                <textarea
                  id="hero-sub"
                  rows={3}
                  className={inputClass}
                  value={draft.heroSubtitle}
                  onChange={(e) => setDraft({ ...draft, heroSubtitle: e.target.value })}
                />
              </div>

              <div className="border-t border-[#E8DCD0]/10 pt-4">
                <label className={labelClass} htmlFor="finale-title">عنوان الخاتمة</label>
                <input
                  id="finale-title"
                  type="text"
                  className={inputClass}
                  value={draft.finaleTitle}
                  onChange={(e) => setDraft({ ...draft, finaleTitle: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="finale-msg">رسالة الخاتمة</label>
                <textarea
                  id="finale-msg"
                  rows={3}
                  className={inputClass}
                  value={draft.finaleMessage}
                  onChange={(e) => setDraft({ ...draft, finaleMessage: e.target.value })}
                />
              </div>

              <div className="space-y-3 border-t border-[#E8DCD0]/10 pt-4">
                <p className="text-xs font-medium text-[#E3B08E]">الأغنية تحت صورتكم</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="song-title">اسم الأغنية</label>
                    <input
                      id="song-title"
                      type="text"
                      className={inputClass}
                      value={draft.songTitle}
                      onChange={(e) => setDraft({ ...draft, songTitle: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="song-artist">المغني</label>
                    <input
                      id="song-artist"
                      type="text"
                      className={inputClass}
                      value={draft.songArtist}
                      onChange={(e) => setDraft({ ...draft, songArtist: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass} htmlFor="song-lyric">المقطع المميز</label>
                  <input
                    id="song-lyric"
                    type="text"
                    className={inputClass}
                    value={draft.songLyric}
                    onChange={(e) => setDraft({ ...draft, songLyric: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="song-url">رابط الأغنية</label>
                  <input
                    id="song-url"
                    type="url"
                    className={inputClass}
                    value={draft.songUrl}
                    onChange={(e) => setDraft({ ...draft, songUrl: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=..."
                  />
                </div>
              </div>

              <div className="space-y-3 border-t border-[#E8DCD0]/10 pt-4">
                <label className={labelClass} htmlFor="access-passcode">كلمة سر الدخول (تاريخ تعارفكم)</label>
                <input
                  id="access-passcode"
                  type="text"
                  dir="ltr"
                  className={inputClass}
                  value={draft.accessPasscode}
                  onChange={(e) => setDraft({ ...draft, accessPasscode: e.target.value })}
                  placeholder="28-12-2026"
                />
              </div>
            </div>
          ) : null}

          {activeTab === 'letter' ? (
            <div className="space-y-4">
              <div>
                <label className={labelClass} htmlFor="letter-sal">بداية الرسالة</label>
                <input
                  id="letter-sal"
                  type="text"
                  className={inputClass}
                  value={draft.letterSalutation}
                  onChange={(e) => setDraft({ ...draft, letterSalutation: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="letter-body">نص الرسالة (افصل الفقرات بسطر جديد)</label>
                <textarea
                  id="letter-body"
                  rows={10}
                  className={inputClass}
                  value={draft.letterBody}
                  onChange={(e) => setDraft({ ...draft, letterBody: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="letter-close">ختام الرسالة</label>
                <input
                  id="letter-close"
                  type="text"
                  className={inputClass}
                  value={draft.letterClosing}
                  onChange={(e) => setDraft({ ...draft, letterClosing: e.target.value })}
                />
              </div>
            </div>
          ) : null}

          {activeTab === 'favorites' ? (
            <div className="space-y-5">
              {draft.favorites.map((item, idx) => (
                <div
                  key={item.id}
                  className="space-y-3 rounded-xl border border-[#E8DCD0]/12 bg-[#1D171A] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#E3B08E]">
                      المفاجأة {String(idx + 1).padStart(2, '0')}
                    </span>
                    {draft.favorites.length > 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            favorites: draft.favorites.filter((f) => f.id !== item.id),
                          })
                        }
                        aria-label="حذف"
                        className="text-[#B6A79E] hover:text-[#E06C75]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>

                  <input
                    type="text"
                    className={inputClass}
                    value={item.title}
                    onChange={(e) => {
                      const next = [...draft.favorites];
                      next[idx] = { ...item, title: e.target.value };
                      setDraft({ ...draft, favorites: next });
                    }}
                    placeholder="عنوان البطاقة"
                  />

                  <input
                    type="text"
                    className={inputClass}
                    value={item.clue}
                    onChange={(e) => {
                      const next = [...draft.favorites];
                      next[idx] = { ...item, clue: e.target.value };
                      setDraft({ ...draft, favorites: next });
                    }}
                    placeholder="التلميح قبل فتح البطاقة"
                  />

                  <textarea
                    rows={2}
                    className={inputClass}
                    value={item.note}
                    onChange={(e) => {
                      const next = [...draft.favorites];
                      next[idx] = { ...item, note: e.target.value };
                      setDraft({ ...draft, favorites: next });
                    }}
                    placeholder="الكلمة التي تظهر بعد الكشف"
                  />
                </div>
              ))}

              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    favorites: [
                      ...draft.favorites,
                      {
                        id: `fav-${Date.now()}`,
                        title: 'كلمة جديدة إلك',
                        clue: 'رسالة صغيرة مخبّية إلك',
                        note: 'اكتب هون كلامك الحلو.',
                        detailLabel: 'من قلبي',
                        imageKey: 'roses',
                      },
                    ],
                  })
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#E3B08E]/40 py-3 text-xs font-medium text-[#E3B08E] hover:bg-[#E3B08E]/5"
              >
                <Plus className="h-4 w-4" />
                <span>إضافة بطاقة كلام جديدة</span>
              </button>
            </div>
          ) : null}

          {activeTab === 'reasons' ? (
            <div className="space-y-4">
              {draft.reasons.map((r, idx) => (
                <div
                  key={r.id}
                  className="space-y-2.5 rounded-xl border border-[#E8DCD0]/12 bg-[#1D171A] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#E3B08E]">
                      السبب {String(idx + 1).padStart(2, '0')}
                    </span>
                    {draft.reasons.length > 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            reasons: draft.reasons.filter((item) => item.id !== r.id),
                          })
                        }
                        aria-label="حذف"
                        className="text-[#B6A79E] hover:text-[#E06C75]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={r.text}
                    onChange={(e) => {
                      const next = [...draft.reasons];
                      next[idx] = { ...r, text: e.target.value };
                      setDraft({ ...draft, reasons: next });
                    }}
                  />
                  <input
                    type="text"
                    className={inputClass}
                    value={r.whisper}
                    onChange={(e) => {
                      const next = [...draft.reasons];
                      next[idx] = { ...r, whisper: e.target.value };
                      setDraft({ ...draft, reasons: next });
                    }}
                    placeholder="ملاحظة قصيرة أسفل السبب"
                  />
                </div>
              ))}

              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    reasons: [
                      ...draft.reasons,
                      {
                        id: `r-${Date.now()}`,
                        text: 'لأن وجودك جنبي بخلّي كل شي أسهل وأحلى.',
                        whisper: 'تفصيل من القلب',
                      },
                    ],
                  })
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#E3B08E]/40 py-3 text-xs font-medium text-[#E3B08E] hover:bg-[#E3B08E]/5"
              >
                <Plus className="h-4 w-4" />
                <span>إضافة سبب جديد</span>
              </button>
            </div>
          ) : null}

          {activeTab === 'memories' ? (
            <div className="space-y-4">
              {draft.memories.map((m, idx) => (
                <div
                  key={m.id}
                  className="space-y-2.5 rounded-xl border border-[#E8DCD0]/12 bg-[#1D171A] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#E3B08E]">
                      الذكرى {String(idx + 1).padStart(2, '0')}
                    </span>
                    {draft.memories.length > 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            memories: draft.memories.filter((item) => item.id !== m.id),
                          })
                        }
                        aria-label="حذف"
                        className="text-[#B6A79E] hover:text-[#E06C75]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>
                  <input
                    type="text"
                    className={inputClass}
                    value={m.period}
                    onChange={(e) => {
                      const next = [...draft.memories];
                      next[idx] = { ...m, period: e.target.value };
                      setDraft({ ...draft, memories: next });
                    }}
                    placeholder="الفترة / الشهر"
                  />
                  <input
                    type="text"
                    className={inputClass}
                    value={m.title}
                    onChange={(e) => {
                      const next = [...draft.memories];
                      next[idx] = { ...m, title: e.target.value };
                      setDraft({ ...draft, memories: next });
                    }}
                    placeholder="عنوان الذكرى"
                  />
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={m.description}
                    onChange={(e) => {
                      const next = [...draft.memories];
                      next[idx] = { ...m, description: e.target.value };
                      setDraft({ ...draft, memories: next });
                    }}
                    placeholder="وصف اللحظة"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    memories: [
                      ...draft.memories,
                      {
                        id: `m-${Date.now()}`,
                        period: 'ذكرى حلوة',
                        title: 'لحظة جديدة معكِ',
                        description: 'اكتب هون تفاصيل اليوم أو الموقف الحلو.',
                      },
                    ],
                  })
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#E3B08E]/40 py-3 text-xs font-medium text-[#E3B08E] hover:bg-[#E3B08E]/5"
              >
                <Plus className="h-4 w-4" />
                <span>إضافة ذكرى</span>
              </button>
            </div>
          ) : null}

          {activeTab === 'vouchers' ? (
            <div className="space-y-4">
              {draft.vouchers.map((v, idx) => (
                <div
                  key={v.id}
                  className="space-y-2.5 rounded-xl border border-[#E8DCD0]/12 bg-[#1D171A] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#E3B08E]">
                      الوعد {String(idx + 1).padStart(2, '0')}
                    </span>
                    {draft.vouchers.length > 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            vouchers: draft.vouchers.filter((item) => item.id !== v.id),
                          })
                        }
                        aria-label="حذف"
                        className="text-[#B6A79E] hover:text-[#E06C75]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>
                  <input
                    type="text"
                    className={inputClass}
                    value={v.title}
                    onChange={(e) => {
                      const next = [...draft.vouchers];
                      next[idx] = { ...v, title: e.target.value };
                      setDraft({ ...draft, vouchers: next });
                    }}
                    placeholder="عنوان البطاقة"
                  />
                  <input
                    type="text"
                    className={inputClass}
                    value={v.subtitle}
                    onChange={(e) => {
                      const next = [...draft.vouchers];
                      next[idx] = { ...v, subtitle: e.target.value };
                      setDraft({ ...draft, vouchers: next });
                    }}
                    placeholder="عنوان فرعي قصير"
                  />
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={v.description}
                    onChange={(e) => {
                      const next = [...draft.vouchers];
                      next[idx] = { ...v, description: e.target.value };
                      setDraft({ ...draft, vouchers: next });
                    }}
                    placeholder="التفاصيل"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    vouchers: [
                      ...draft.vouchers,
                      {
                        id: `v-${Date.now()}`,
                        title: 'موعد خاص جديد',
                        subtitle: 'على كيفك واختيارك',
                        description: 'اكتب تفاصيل الوعد أو الهدية التي ستقدمها.',
                        validFor: 'متاحة في أي وقت',
                      },
                    ],
                  })
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#E3B08E]/40 py-3 text-xs font-medium text-[#E3B08E] hover:bg-[#E3B08E]/5"
              >
                <Plus className="h-4 w-4" />
                <span>إضافة بطاقة وعد</span>
              </button>
            </div>
          ) : null}
        </div>

        {/* Drawer Footer */}
        <div className="space-y-3 border-t border-[#E8DCD0]/12 bg-[#141012] px-6 py-4">
          {copyError ? (
            <p className="text-xs text-[#E06C75]">
              تعذّر نسخ الرابط تلقائياً، جرّب الحفظ أو النسخ من المتصفح.
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#E3B08E] px-4 py-2 text-sm font-bold text-[#110E10] transition-colors hover:bg-[#EDC2A4]"
            >
              {savedNotice ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>تم الحفظ</span>
                </>
              ) : (
                <span>حفظ التعديلات</span>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E3B08E]/40 px-4 py-2 text-xs font-medium text-[#E3B08E] transition-colors hover:bg-[#E3B08E]/10"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>تم نسخ الرابط</span>
                </>
              ) : (
                <>
                  <Link2 className="h-4 w-4" />
                  <span>نسخ رابط الهدية</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              title="استعادة المحتوى الافتراضي"
              aria-label="استعادة المحتوى الافتراضي"
              className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg border border-[#E8DCD0]/15 text-[#B6A79E] transition-colors hover:border-[#E8DCD0]/35 hover:text-[#F6EFE6]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
