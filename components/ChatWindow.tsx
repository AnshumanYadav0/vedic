import React, { useEffect, useRef } from 'react';
import { Message as MessageType } from '../types';
import { Message } from './Message';
import { LoaderIcon } from './icons/Icons';

interface ChatWindowProps {
  messages: MessageType[];
  isLoading: boolean;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div className="h-full space-y-6" ref={scrollRef}>
      {messages.map((msg) => (
        <Message key={msg.id} author={msg.author} text={msg.text} sources={msg.sources} />
      ))}
      {isLoading && (
        <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center font-bold text-slate-900">
                AI
            </div>
            <div className="flex items-center space-x-2 mt-2">
                <LoaderIcon className="w-5 h-5 animate-spin text-slate-400" />
                <span className="text-slate-400 italic">AI is thinking...</span>
            </div>
        </div>
      )}
    </div>
  );
};