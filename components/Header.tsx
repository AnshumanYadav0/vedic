
import React from 'react';
import { VedicUltraIcon, MenuIcon } from './icons/Icons';

interface HeaderProps {
    onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  return (
    <header className="flex items-center p-4 border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm sticky top-0 z-20">
       <button onClick={onToggleSidebar} className="md:hidden mr-3 p-1 text-slate-400 hover:text-white">
            <MenuIcon className="w-6 h-6" />
       </button>
       <VedicUltraIcon className="w-8 h-8 text-amber-400" />
      <h1 className="text-xl font-semibold ml-3 text-slate-200">
        VEDIC ULTRA
      </h1>
    </header>
  );
};
