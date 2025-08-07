
import React from 'react';
import { RefreshIcon, DocumentIcon, CloseIcon } from './icons/Icons';
import { DeployGuide } from './DeployGuide';

const documents = [
    { title: "Bhagavad Gita, Ch. 2" },
    { title: "Isha Upanishad" },
    { title: "A simple introduction to Yoga" },
];

interface SidebarProps {
  onReset: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onReset, isOpen, onClose }) => {
  const sidebarClasses = isOpen 
    ? 'translate-x-0' 
    : '-translate-x-full';

  return (
    <>
      {/* Overlay for mobile */}
      <div 
        className={`fixed inset-0 bg-black/60 z-30 md:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      ></div>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 w-72 h-full bg-slate-800 p-4 border-r border-slate-700 z-40
                         md:relative md:translate-x-0 transition-transform duration-300 ease-in-out ${sidebarClasses}`}>
        <div className="flex justify-between items-center mb-4 md:hidden">
            <h2 className="text-lg font-semibold text-slate-300">Menu</h2>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
                <CloseIcon className="w-6 h-6" />
            </button>
        </div>

        <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto">
                <h2 className="text-lg font-semibold text-slate-300 mb-4 hidden md:block">Primary Knowledge</h2>
                 <ul className="space-y-2">
                    {documents.map(doc => (
                        <li key={doc.title} className="flex items-center text-slate-400">
                            <DocumentIcon className="w-5 h-5 mr-3 text-amber-500 flex-shrink-0"/>
                            <span className="text-sm">{doc.title}</span>
                        </li>
                    ))}
                </ul>
                <DeployGuide />
            </div>
            <div className="mt-4 flex-shrink-0">
                <button 
                onClick={onReset}
                className="w-full flex items-center justify-center bg-amber-600/80 hover:bg-amber-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                >
                <RefreshIcon className="w-5 h-5 mr-2" />
                Reset Chat
                </button>
                <p className="text-xs text-slate-500 mt-2 text-center">
                    This will clear the current conversation.
                </p>
            </div>
        </div>
      </aside>
    </>
  );
};
