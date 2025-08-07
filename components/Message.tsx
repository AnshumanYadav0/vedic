
import React from 'react';
import { MessageAuthor, GroundingChunk } from '../types';
import { UserIcon, LinkIcon } from './icons/Icons';
import ReactMarkdown from 'react-markdown';


interface MessageProps {
  author: MessageAuthor;
  text: string;
  sources?: GroundingChunk[];
}

const isDevanagari = (text: string) => {
    // Basic check for Devanagari Unicode range
    return /[\u0900-\u097F]/.test(text);
};


export const Message: React.FC<MessageProps> = ({ author, text, sources }) => {
  const isUser = author === MessageAuthor.USER;

  const textClassName = isDevanagari(text) ? 'devanagari' : '';

  if (isUser) {
    return (
      <div className="flex items-start space-x-4 justify-end">
        <div className="bg-sky-600 rounded-lg p-3 max-w-3xl">
          <p className={`text-white ${textClassName}`}>{text}</p>
        </div>
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center">
            <UserIcon className="w-6 h-6" />
        </div>
      </div>
    );
  }

  const validSources = sources?.filter(source => source.web?.uri && source.web?.title) ?? [];

  return (
    <div className="flex items-start space-x-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center font-bold text-slate-900">
        AI
      </div>
      <div className="bg-slate-700 rounded-lg p-3 max-w-3xl">
        <div className={`prose prose-invert prose-p:text-slate-200 ${textClassName}`}>
            <ReactMarkdown>{text}</ReactMarkdown>
        </div>
        {validSources.length > 0 && (
          <div className="mt-4 pt-3 border-t border-slate-600">
            <h4 className="text-sm font-semibold text-slate-400 mb-2 flex items-center">Sources</h4>
            <ul className="space-y-1 text-sm">
              {validSources.map((source, index) => (
                <li key={index} className="flex items-start">
                  <LinkIcon className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-slate-500" />
                  <a href={source.web.uri!} target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:text-amber-300 break-all">
                    {source.web.title!}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
