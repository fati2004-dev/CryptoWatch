// src/types.ts
export type Message = {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: number;
};