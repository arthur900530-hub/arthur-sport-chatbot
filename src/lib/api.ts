import type { ChatMessage } from '../types';

interface ChatResponse {
  reply?: string;
  error?: string;
}

export async function sendChat(history: ChatMessage[]): Promise<string> {
  const payload = {
    messages: history
      .filter((m) => !m.isError)
      .map((m) => ({ role: m.role, content: m.content })),
  };

  let response: Response;
  try {
    response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error('連線失敗,請檢查網路後重試。');
  }

  let data: ChatResponse = {};
  try {
    data = (await response.json()) as ChatResponse;
  } catch {
    throw new Error(`伺服器回應異常 (${response.status})。`);
  }

  if (!response.ok || !data.reply) {
    throw new Error(data.error ?? `伺服器錯誤 (${response.status})。`);
  }

  return data.reply;
}
