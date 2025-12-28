import React, { useState, useRef, useEffect } from 'react';
import type { Conversation } from '../types';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import { TypingIndicator } from './TypingIndicator';
import { WelcomeScreen } from './WelcomeScreen';
import { MenuIcon } from './icons/Icons';

interface ChatAreaProps {
  conversation: Conversation;
  isLoading: boolean;
  onSendMessage: (content: string) => void;
  onToggleSidebar: () => void;
  speakingMessageId: string | null;
  setSpeakingMessageId: (id: string | null) => void;
}

export const ChatArea: React.FC<ChatAreaProps> = ({ conversation, isLoading, onSendMessage, onToggleSidebar, speakingMessageId, setSpeakingMessageId }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversation.messages, isLoading]);

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-100 dark:bg-slate-800">
      <header className="flex-shrink-0 flex items-center justify-between h-16 px-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 z-10">
        <div className="flex items-center gap-4">
          <button onClick={onToggleSidebar} className="md:hidden -ml-2 p-2">
            <MenuIcon className="h-6 w-6"/>
          </button>
          <div>
            <h2 className="text-lg font-bold">{conversation.title}</h2>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <div className={`w-2 h-2 rounded-full ${isLoading ? 'bg-amber-400 animate-pulse' : 'bg-green-500'}`}></div>
              <span>{isLoading ? 'يفكر...' : `${conversation.messages.length} رسائل`}</span>
              <span className="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full font-medium">{conversation.modelUsed}</span>
            </div>
          </div>
        </div>
        {/* Right actions can be added here */}
      </header>

      <div className="flex-1 overflow-y-auto p-6">
        {conversation.messages.length === 0 || (conversation.messages.length === 1 && conversation.messages[0].role === 'assistant' && conversation.title === 'محادثة جديدة') ? (
            <WelcomeScreen onPromptClick={onSendMessage}/>
        ) : (
            <MessageList 
              messages={conversation.messages} 
              speakingMessageId={speakingMessageId}
              setSpeakingMessageId={setSpeakingMessageId}
            />
        )}
        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      <div className="flex-shrink-0 p-4 sm:p-6 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
        <ChatInput onSendMessage={onSendMessage} isLoading={isLoading} />
        <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-3">
          قد يرتكب الذكاء الاصطناعي أخطاء. تحقق من المعلومات الهامة.
        </p>
      </div>
    </div>
  );
};