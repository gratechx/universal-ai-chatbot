import React, { useState, useRef, useEffect } from 'react';
import { SendIcon, PaperclipIcon, MicrophoneIcon } from './icons/Icons';

// Fix: Add types for the Web Speech API to resolve TypeScript errors.
// The browser's SpeechRecognition API is not part of the standard TypeScript DOM library.
interface SpeechRecognition {
    continuous: boolean;
    interimResults: boolean;
    lang: string;
    onstart: () => void;
    onend: () => void;
    onerror: (event: { error: string }) => void;
    // Fix: Corrected the type for SpeechRecognition results. The previous type did not correctly model the nested structure, leading to a type error when accessing `transcript`.
    onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
    start: () => void;
    stop: () => void;
}

declare global {
    interface Window {
        SpeechRecognition: { new (): SpeechRecognition };
        webkitSpeechRecognition: { new (): SpeechRecognition };
    }
}

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [content, setContent] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isSpeechRecognitionSupported, setIsSpeechRecognitionSupported] = useState(false);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
        setIsSpeechRecognitionSupported(true);
        const recognition: SpeechRecognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        // The lang property is unset to allow the browser to auto-detect the language.
        // recognition.lang = 'ar-SA';

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error:", event.error);
            setIsListening(false);
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setContent(prev => (prev ? prev.trim() + ' ' : '') + transcript);
        };

        recognitionRef.current = recognition;
    }
  }, []);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [content]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim() && !isLoading) {
      onSendMessage(content.trim());
      setContent('');
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  const handleMicClick = () => {
    if (isLoading || !recognitionRef.current) return;
    if (isListening) {
        recognitionRef.current.stop();
    } else {
        recognitionRef.current.start();
    }
  };

  const isSendDisabled = content.trim() === '' || isLoading;

  const getPlaceholder = () => {
    if (isLoading) return "جاري المعالجة...";
    if (isListening) return "جار الاستماع...";
    return "اكتب رسالتك... (Shift+Enter لسطر جديد)";
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="flex items-end gap-2 rounded-2xl border-2 border-slate-300 dark:border-slate-600 focus-within:border-indigo-500 dark:focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all duration-300 p-2 bg-slate-100 dark:bg-slate-800">
        <button type="button" disabled={isLoading || isListening} className="p-2 text-slate-500 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors rounded-lg flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed">
          <PaperclipIcon className="w-6 h-6" />
        </button>
        {isSpeechRecognitionSupported && (
            <button type="button" onClick={handleMicClick} disabled={isLoading} className={`p-2 transition-colors rounded-lg flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed ${isListening ? 'text-red-500 animate-pulse' : 'text-slate-500 hover:text-indigo-500 dark:hover:text-indigo-400'}`}>
                <MicrophoneIcon className="w-6 h-6" />
            </button>
        )}
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={getPlaceholder()}
          rows={1}
          className="flex-1 bg-transparent border-none outline-none resize-none text-base placeholder:text-slate-400 dark:placeholder:text-slate-500 max-h-40"
          disabled={isLoading || isListening}
        />
        <button
          type="submit"
          disabled={isSendDisabled || isListening}
          className={`w-11 h-11 flex items-center justify-center rounded-xl transition-all duration-200 flex-shrink-0
            ${(isSendDisabled || isListening) ? 'bg-slate-300 dark:bg-slate-600 cursor-not-allowed' : 'bg-indigo-500 hover:bg-indigo-600 text-white transform hover:scale-105'}`}
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
};