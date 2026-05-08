import type { Request, Response } from 'express';
import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPT } from './systemPrompt';

type ChatRole = 'user' | 'assistant';
interface ChatMessage {
  role: ChatRole;
  content: string;
}

const MODEL = 'claude-sonnet-4-5';
const MAX_TOKENS = 1024;
const MAX_HISTORY = 30;

function isChatMessage(m: unknown): m is ChatMessage {
  if (!m || typeof m !== 'object') return false;
  const r = (m as { role?: unknown }).role;
  const c = (m as { content?: unknown }).content;
  return (r === 'user' || r === 'assistant') && typeof c === 'string' && c.length > 0;
}

export async function handleChat(req: Request, res: Response): Promise<void> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: '伺服器尚未設定 ANTHROPIC_API_KEY,請聯絡管理員。' });
    return;
  }

  const body = req.body as { messages?: unknown };
  if (!Array.isArray(body?.messages) || body.messages.length === 0) {
    res.status(400).json({ error: 'messages must be a non-empty array' });
    return;
  }

  const messages = body.messages.filter(isChatMessage).slice(-MAX_HISTORY);
  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    res.status(400).json({ error: 'Last message must be from user' });
    return;
  }

  const client = new Anthropic({ apiKey });
  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      system: SYSTEM_PROMPT,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const text = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === 'text')
      .map((b) => b.text)
      .join('\n')
      .trim();

    if (!text) {
      res.status(502).json({ error: 'AI 沒有回覆內容,請稍後再試。' });
      return;
    }

    res.status(200).json({ reply: text });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('[api/chat] Anthropic error:', message);
    const status =
      err instanceof Anthropic.APIError && typeof err.status === 'number' ? err.status : 502;
    res.status(status >= 400 && status < 600 ? status : 502).json({
      error: '抱歉,AI 服務暫時無法回應,請稍後再試。',
    });
  }
}
