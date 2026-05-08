import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { MessageBubble } from './components/MessageBubble';
import { TypingIndicator } from './components/TypingIndicator';
import { ChatInput } from './components/ChatInput';
import { sendChat } from './lib/api';
import type { ChatMessage } from './types';

const WELCOME: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    '嗨!我是 Arthur 運動的 AI 客服顧問,我可以幫你解答運動用品的問題,或推薦適合你的商品。請問有什麼可以幫你的?',
};

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isSending]);

  const handleSend = useCallback(
    async (text: string) => {
      const userMsg: ChatMessage = { id: uid(), role: 'user', content: text };
      const next = [...messages, userMsg];
      setMessages(next);
      setIsSending(true);

      try {
        const reply = await sendChat(next);
        setMessages((prev) => [...prev, { id: uid(), role: 'assistant', content: reply }]);
      } catch (err) {
        const detail = err instanceof Error ? err.message : '發生未知錯誤';
        setMessages((prev) => [
          ...prev,
          {
            id: uid(),
            role: 'assistant',
            content: `抱歉,我這邊出了點狀況:${detail}\n你可以稍等一下再試一次。`,
            isError: true,
          },
        ]);
      } finally {
        setIsSending(false);
      }
    },
    [messages],
  );

  return (
    <div className="flex h-full flex-col bg-slate-100">
      <Header />
      <main
        ref={scrollRef}
        className="flex-1 overflow-y-auto scrollbar-thin"
        aria-live="polite"
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-3 py-5 sm:px-6 sm:py-6">
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
          {isSending && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>
      </main>
      <ChatInput onSend={handleSend} disabled={isSending} />
    </div>
  );
}
