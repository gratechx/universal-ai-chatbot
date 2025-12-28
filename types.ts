
export enum Role {
  User = 'user',
  Assistant = 'assistant',
  System = 'system',
}

export enum Theme {
  Light = 'light',
  Dark = 'dark',
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
}

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
  model?: string;
}

export interface Conversation {
  id: string;
  creatorId: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  isPinned: boolean;
  messages: Message[];
  modelUsed: string;
}
