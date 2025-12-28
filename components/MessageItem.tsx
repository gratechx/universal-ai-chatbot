import React, { useEffect, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import type { Message } from '../types';
import { Role } from '../types';
import { CopyIcon, Volume1Icon, Volume2Icon } from './icons/Icons';

interface MessageItemProps {
  message: Message;
  speakingMessageId: string | null;
  setSpeakingMessageId: (id: string | null) => void;
}

const CodeBlock: React.FC<{ language: string | undefined; children: React.ReactNode }> = ({ language, children }) => {
  const [isCopied, setIsCopied] = React.useState(false);
  
  const handleCopy = () => {
    if (typeof children === 'string') {
      navigator.clipboard.writeText(children);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="bg-slate-800 rounded-lg my-4 relative group">
      <div className="flex justify-between items-center text-xs text-slate-400 px-4 py-2 border-b border-slate-700">
        <span>{language || 'code'}</span>
        <button onClick={handleCopy} className="flex items-center gap-1.5 hover:text-white transition-colors">
            {isCopied ? <><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>تم النسخ!</> : <><CopyIcon className="w-4 h-4" />نسخ الكود</>}
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        <pre><code className={`!bg-transparent hljs ${language}`}>{children}</code></pre>
      </div>
    </div>
  );
};

const containsArabic = (text: string) => /[\u0600-\u06FF]/.test(text);

export const MessageItem: React.FC<MessageItemProps> = ({ message, speakingMessageId, setSpeakingMessageId }) => {
  const isUser = message.role === Role.User;
  const isThisMessageSpeaking = speakingMessageId === message.id;

  const isSpeechSupported = useMemo(() => typeof window !== 'undefined' && 'speechSynthesis' in window, []);

  useEffect(() => {
    if (isThisMessageSpeaking) {
      const utterance = new SpeechSynthesisUtterance(message.content);
      utterance.lang = containsArabic(message.content) ? 'ar-SA' : 'en-US';
      utterance.onend = () => {
        setSpeakingMessageId(null);
      };
      utterance.onerror = (e) => {
        console.error("Speech synthesis error", e);
        setSpeakingMessageId(null);
      };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
  }, [speakingMessageId, message.id, message.content, setSpeakingMessageId]);
  
  const handleToggleSpeak = () => {
    if (isThisMessageSpeaking) {
        window.speechSynthesis.cancel();
        setSpeakingMessageId(null);
    } else {
        setSpeakingMessageId(message.id);
    }
  };

  if (isUser) {
    return (
      <div className="flex items-start gap-4 justify-end">
        <div className="order-1 flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
          A
        </div>
        <div className="max-w-[70%] bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white p-4 rounded-3xl rounded-br-md shadow-md">
           <ReactMarkdown className="prose prose-invert max-w-none prose-p:my-0 prose-pre:my-0">{message.content}</ReactMarkdown>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
        G
      </div>
      <div className="max-w-[70%] bg-white dark:bg-slate-700 p-4 rounded-3xl rounded-bl-lg shadow-sm border border-slate-200 dark:border-slate-600 relative group">
          <ReactMarkdown
            className="prose dark:prose-invert max-w-none prose-p:my-2 prose-headings:my-4 prose-ol:my-2 prose-ul:my-2"
            rehypePlugins={[rehypeHighlight]}
            components={{
              code({ node, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || '');
                return match ? (
                  <CodeBlock language={match[1]}>
                    {String(children).replace(/\n$/, '')}
                  </CodeBlock>
                ) : (
                  <code className="text-indigo-500 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/50 px-1.5 py-0.5 rounded-md" {...props}>
                    {children}
                  </code>
                );
              },
            }}
          >
            {message.content}
          </ReactMarkdown>
          {isSpeechSupported && message.content && (
            <button
                onClick={handleToggleSpeak}
                aria-label={isThisMessageSpeaking ? "Stop reading" : "Read message aloud"}
                className="absolute bottom-2 right-3 p-1 rounded-full bg-slate-100/70 dark:bg-slate-600/50 text-slate-500 dark:text-slate-300 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 hover:bg-slate-200 dark:hover:bg-slate-500"
            >
                {isThisMessageSpeaking ? <Volume2Icon className="w-4 h-4" /> : <Volume1Icon className="w-4 h-4" />}
            </button>
          )}
      </div>
    </div>
  );
};
