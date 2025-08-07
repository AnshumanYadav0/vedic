
import React from 'react';
import { GlobeIcon } from './icons/Icons';

interface WebSearchToggleProps {
  isEnabled: boolean;
  onChange: (enabled: boolean) => void;
}

export const WebSearchToggle: React.FC<WebSearchToggleProps> = ({ isEnabled, onChange }) => {
  const toggleClass = isEnabled ? 'bg-amber-600' : 'bg-slate-600';
  const sliderClass = isEnabled ? 'translate-x-5' : 'translate-x-0';

  return (
    <div className="flex items-center justify-end mb-2">
      <label htmlFor="web-search-toggle" className="flex items-center cursor-pointer">
        <GlobeIcon className="w-5 h-5 mr-2 text-slate-400" />
        <span className="mr-3 text-sm font-medium text-slate-300">Web Search</span>
        <div className="relative">
          <input 
            type="checkbox" 
            id="web-search-toggle" 
            className="sr-only" 
            checked={isEnabled}
            onChange={(e) => onChange(e.target.checked)}
          />
          <div className={`block w-10 h-6 rounded-full transition-colors ${toggleClass}`}></div>
          <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${sliderClass}`}></div>
        </div>
      </label>
    </div>
  );
};
