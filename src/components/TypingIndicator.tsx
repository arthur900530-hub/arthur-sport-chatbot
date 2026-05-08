import { Logo } from './Logo';

export function TypingIndicator() {
  return (
    <div className="flex animate-fade-up items-start gap-2.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-surface ring-2 ring-brand-accent/30">
        <Logo size={22} />
      </div>
      <div
        className="rounded-2xl rounded-tl-md bg-slate-100 px-4 py-3 shadow-sm"
        role="status"
        aria-live="polite"
        aria-label="AI 思考中"
      >
        <div className="flex items-center gap-1.5">
          <span className="text-sm text-slate-500">思考中</span>
          <span className="ml-1 flex gap-1">
            <span
              className="h-1.5 w-1.5 animate-bounce-dot rounded-full bg-brand-accent"
              style={{ animationDelay: '0s' }}
            />
            <span
              className="h-1.5 w-1.5 animate-bounce-dot rounded-full bg-brand-accent"
              style={{ animationDelay: '0.15s' }}
            />
            <span
              className="h-1.5 w-1.5 animate-bounce-dot rounded-full bg-brand-accent"
              style={{ animationDelay: '0.3s' }}
            />
          </span>
        </div>
      </div>
    </div>
  );
}
