export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  /** Local-only flag for transient errors that should not be sent back to the API. */
  isError?: boolean;
}
