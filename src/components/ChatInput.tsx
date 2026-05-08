import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

interface Props {
  onSend: (text: string) => void;
  disabled: boolean;
}

const MAX_LEN = 1000;

export function ChatInput({ onSend, disabled }: Props) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  function submit() {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  }

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <div className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-3xl px-3 py-3 sm:px-6 sm:py-4">
        <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition-colors focus-within:border-brand-accent focus-within:ring-2 focus-within:ring-brand-accent/20">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value.slice(0, MAX_LEN))}
            onKeyDown={handleKeyDown}
            placeholder="輸入你的問題..."
            rows={1}
            disabled={disabled}
            aria-label="輸入訊息"
            className="flex-1 resize-none bg-transparent py-1.5 text-[15px] leading-relaxed text-slate-900 outline-none placeholder:text-slate-400 disabled:opacity-60 scrollbar-thin"
          />
          <button
            type="button"
            onClick={submit}
            disabled={!canSend}
            aria-label="送出訊息"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-accent text-white shadow transition-all duration-150 hover:bg-brand-accentSoft active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 -translate-x-px"
              aria-hidden="true"
            >
              <path d="M5 12l14 0" />
              <path d="M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
        <p className="mt-1.5 px-1 text-[11px] text-slate-400">
          Enter 送出 · Shift + Enter 換行
        </p>
      </div>
    </div>
  );
}
