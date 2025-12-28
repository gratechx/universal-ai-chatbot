import React from 'react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-start gap-4">
       <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg animate-pulse">
        G
      </div>
      <div className="max-w-[70%] bg-white dark:bg-slate-700 p-4 rounded-3xl rounded-bl-lg shadow-sm border border-slate-200 dark:border-slate-600">
        <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce"></span>
            <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
            <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
        </div>
      </div>
    </div>
  );
};
