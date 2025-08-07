import React, { useState, KeyboardEvent } from 'react';
import { SendIcon, LoaderIcon } from './icons/Icons';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (text.trim() && !isLoading) {
      onSendMessage(text);
      setText('');
    }
  };

  const handleKeyPress = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex items-center space-x-4 bg-slate-800 p-2 rounded-lg">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Ask me anything..."
        rows={1}
        className="flex-1 bg-transparent text-slate-200 placeholder-slate-500 focus:ring-0 focus:outline-none resize-none max-h-32"
        disabled={isLoading}
      />
      <button
        onClick={handleSubmit}
        disabled={isLoading || !text.trim()}
        className="bg-amber-600 text-white rounded-md p-2 disabled:bg-slate-600 disabled:cursor-not-allowed hover:bg-amber-500 transition-colors duration-200"
      >
        {isLoading ? (
          <LoaderIcon className="w-5 h-5 animate-spin" />
        ) : (
          <SendIcon className="w-5 h-5" />
        )}
      </button>
    </div>
  );
};