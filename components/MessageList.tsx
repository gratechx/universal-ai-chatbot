import React from 'react';
import type { Message } from '../types';
import { MessageItem } from './MessageItem';

interface MessageListProps {
  messages: Message[];
  speakingMessageId: string | null;
  setSpeakingMessageId: (id: string | null) => void;
}

export const MessageList: React.FC<MessageListProps> = ({ messages, speakingMessageId, setSpeakingMessageId }) => {
  return (
    <div className="space-y-6">
      {messages.map(message => (
        <MessageItem 
          key={message.id} 
          message={message}
          speakingMessageId={speakingMessageId}
          setSpeakingMessageId={setSpeakingMessageId}
        />
      ))}
    </div>
  );
};