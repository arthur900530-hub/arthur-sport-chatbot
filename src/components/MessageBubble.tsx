import type { ChatMessage } from '../types';
import { Logo } from './Logo';

interface Props {
  message: ChatMessage;
}

export function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex animate-fade-up justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-br-md bg-brand-surface px-4 py-2.5 text-white shadow-sm sm:max-w-[70%]">
          <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed">
            {message.content}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex animate-fade-up items-start gap-2.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-surface ring-2 ring-brand-accent/30">
        <Logo size={22} />
      </div>
      <div
        className={`max-w-[80%] rounded-2xl rounded-tl-md px-4 py-2.5 shadow-sm sm:max-w-[70%] ${
          message.isError
            ? 'border border-red-200 bg-red-50 text-red-900'
            : 'bg-slate-100 text-slate-900'
        }`}
      >
        <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed">
          {message.content}
        </p>
      </div>
    </div>
  );
}
