import React from 'react';
import type { Conversation, User } from '../types';
import { Theme } from '../types';
import { PlusIcon, GratechLogoIcon, MoonIcon, SunIcon, MenuIcon, XIcon } from './icons/Icons';

interface SidebarProps {
  conversations: Conversation[];
  currentConversationId: string | null;
  onConversationSelect: (id: string) => void;
  onNewConversation: () => void;
  user: User;
  theme: Theme;
  toggleTheme: () => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const ConversationItem: React.FC<{ conv: Conversation, isSelected: boolean, onSelect: () => void }> = ({ conv, isSelected, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className={`p-3 rounded-lg cursor-pointer transition-colors duration-200 group ${isSelected ? 'bg-indigo-600/15' : 'hover:bg-indigo-600/10'}`}
    >
      <div className="flex justify-between items-center">
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-semibold truncate ${isSelected ? 'text-indigo-500 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-200'}`}>
            {conv.title}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {conv.messages.length} رسائل
          </p>
        </div>
        {conv.isPinned && <span className="text-slate-400 text-xs">📌</span>}
      </div>
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({
  conversations,
  currentConversationId,
  onConversationSelect,
  onNewConversation,
  user,
  theme,
  toggleTheme,
  isOpen,
  setIsOpen
}) => {
  return (
    <>
      <div className={`fixed top-4 left-4 z-40 md:hidden transition-opacity ${isOpen ? 'opacity-0' : 'opacity-100'}`}>
         <button onClick={() => setIsOpen(true)} className="p-2 rounded-md bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
             <MenuIcon className="h-6 w-6" />
         </button>
      </div>

      <aside className={`absolute md:relative z-30 flex-shrink-0 w-72 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-r border-slate-200 dark:border-slate-800 flex flex-col h-full transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <GratechLogoIcon className="w-9 h-9" />
            <h1 className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">Gratech</h1>
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden p-1">
            <XIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="p-4">
          <button
            onClick={onNewConversation}
            className="w-full flex items-center justify-center gap-2 h-11 px-4 rounded-xl font-semibold text-white bg-indigo-500 hover:bg-indigo-600 transition-all duration-200 transform hover:-translate-y-0.5 shadow-[0_4px_12px_rgba(99,102,241,0.3)]"
          >
            <PlusIcon className="w-5 h-5" />
            محادثة جديدة
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
          {conversations.map(conv => (
            <ConversationItem
              key={conv.id}
              conv={conv}
              isSelected={conv.id === currentConversationId}
              onSelect={() => {
                onConversationSelect(conv.id);
                if (window.innerWidth < 768) {
                  setIsOpen(false);
                }
              }}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white font-bold">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-xs uppercase font-bold text-indigo-500">Pro</p>
              </div>
            </div>
            <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              {theme === Theme.Light ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
