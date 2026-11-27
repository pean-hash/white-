import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

interface SubscribeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SubscribeModal({ isOpen, onClose }: SubscribeModalProps) {
  const [email, setEmail] = useState('');
  const [topics, setTopics] = useState<string[]>(['節氣食譜', '品種採集']);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleTopic = (topic: string) => {
    setTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setErrorMsg('請輸入有效的電子郵件信箱。');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setEmail('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/50 backdrop-blur-xs"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-md bg-[#FBF9F5] border border-[#D6CEBE] rounded-xl p-6 sm:p-8 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E7E2D8]">
          <div>
            <div className="text-xs text-[#57534E] mb-1">
              季節通訊 · 每月出刊
            </div>
            <h2
              id="subscribe-modal-title"
              className="font-serif text-2xl font-bold text-[#1C1917]"
            >
              訂閱蘿蔔博物誌季刊
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="關閉視窗"
            className="p-2 text-[#57534E] hover:text-[#1C1917] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto w-11 h-11 rounded-full bg-[#14532D]/10 text-[#14532D] flex items-center justify-center mb-4">
              <Check className="w-5 h-5" strokeWidth={2} />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1C1917] mb-2">
              已完成訂閱登記
            </h3>
            <p className="text-sm text-[#57534E] leading-relaxed mb-6">
              我們會在下一個節氣來臨前，將最新田野紀錄寄送至{' '}
              <span className="font-mono text-[#1C1917]">{email}</span>。
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-6 py-2.5 text-sm font-medium text-[#FBF9F5] bg-[#14532D] rounded-md hover:bg-[#166534] transition-colors cursor-pointer"
            >
              返回網誌閱讀
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
            <p className="text-sm text-[#57534E] leading-relaxed">
              隨節氣寄送台灣小農蘿蔔採收速報、高湯比例筆記與傳統漬物工藝報導，絕無商業廣告。
            </p>

            <div>
              <label
                htmlFor="subscriber-email"
                className="block text-xs font-medium text-[#1C1917] mb-2"
              >
                電子郵件地址
              </label>
              <input
                id="subscriber-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="reader@example.com"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6CEBE] rounded-md text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#14532D]"
              />
              {errorMsg && (
                <p className="mt-1.5 text-xs text-[#9A3412]">{errorMsg}</p>
              )}
            </div>

            <div>
              <span className="block text-xs font-medium text-[#1C1917] mb-2">
                感興趣的單元（可複選）
              </span>
              <div className="flex flex-wrap gap-2">
                {['節氣食譜', '品種採集', '產地書簡'].map((item) => {
                  const active = topics.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleTopic(item)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#14532D] text-[#FBF9F5] border-[#14532D]'
                          : 'bg-[#F3EFE7] text-[#44403C] border-[#E7E2D8] hover:border-[#A8A29E]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-4 py-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-medium text-[#FBF9F5] bg-[#14532D] rounded-md hover:bg-[#166534] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                確認訂閱
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
