import { Logo } from './Logo';

export function Header() {
  return (
    <header className="bg-brand-surface text-white shadow-lg">
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4 sm:px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-transform duration-200 hover:scale-105">
          <Logo size={26} />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold leading-tight sm:text-lg">
            Arthur 運動 <span className="font-normal text-white/60">·</span>{' '}
            <span className="text-brand-accent">AI 客服顧問</span>
          </h1>
          <p className="text-xs text-white/60 sm:text-sm">籃球 × 健身 · 隨時為你解答</p>
        </div>
        <div className="ml-auto hidden items-center gap-2 sm:flex">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
          </span>
          <span className="text-xs text-white/70">線上</span>
        </div>
      </div>
    </header>
  );
}
