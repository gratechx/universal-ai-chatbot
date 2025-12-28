import React from 'react';

interface WelcomeScreenProps {
  onPromptClick: (prompt: string) => void;
}

const SuggestionCard: React.FC<{ icon: string; text: string; onClick: () => void }> = ({ icon, text, onClick }) => (
    <button
        onClick={onClick}
        className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all duration-200 text-left w-full sm:w-auto flex-1 min-w-[200px]"
    >
        <p className="text-2xl mb-2">{icon}</p>
        <p className="font-semibold text-slate-700 dark:text-slate-200">{text}</p>
    </button>
);


export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onPromptClick }) => {
  const suggestions = [
      { icon: "💡", text: "اشرح مفهوم الـ recursion في البرمجة" },
      { icon: "✍️", text: "اكتب دالة Python لفرز قائمة" },
      { icon: "🚀", text: "ما هي أفضل الممارسات لتصميم واجهة برمجة تطبيقات RESTful؟" },
      { icon: "📊", text: "كيف يمكنني تحسين أداء استعلام SQL هذا؟" },
  ];
  
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <pre className="text-indigo-500 dark:text-indigo-400 text-sm sm:text-base font-mono mb-6 animate-pulse leading-tight">
{`
 ═══════════════════════════════
      ██████╗ ██████╗  █████╗ 
     ██╔════╝ ██╔══██╗██╔══██╗
     ██║  ███╗██████╔╝███████║
     ██║   ██║██╔══██╗██╔══██║
     ╚██████╔╝██║  ██║██║  ██║
      ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝
      
████████╗███████╗ ██████╗██╗  ██╗
╚══██╔══╝██╔════╝██╔════╝██║  ██║
   ██║   █████╗  ██║     ███████║
   ██║   ██╔══╝  ██║     ██╔══██║
   ██║   ███████╗╚██████╗██║  ██║
   ╚═╝   ╚══════╝ ╚═════╝╚═╝  ╚═╝
 ═══════════════════════════════
    مدعوم بالذكاء الاصطناعي
       Powered by AI
 ═══════════════════════════════
`}
      </pre>
      <h1 className="text-4xl font-extrabold text-slate-800 dark:text-slate-100 mb-2">
        مرحباً! أنا قريتك، مساعدك التقني
      </h1>
      <p className="text-lg text-slate-500 dark:text-slate-400 mb-12">
        من Gratech - بقيادة سليمان الشمري
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-3xl">
          {suggestions.map(s => (
              <SuggestionCard key={s.text} icon={s.icon} text={s.text} onClick={() => onPromptClick(s.text)} />
          ))}
      </div>
    </div>
  );
};
