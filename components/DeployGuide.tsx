import React from 'react';
import { VercelIcon, NetlifyIcon, GitHubIcon, KeyIcon } from './icons/Icons';

export const DeployGuide: React.FC = () => {
    return (
        <div className="mt-6 pt-4 border-t border-slate-700">
            <h2 className="text-lg font-semibold text-slate-300 mb-4">Make it Public</h2>
            <p className="text-sm text-slate-400 mb-3">You can deploy this application to share it with the world. Here are some recommended platforms:</p>
            <ul className="space-y-2 mb-4">
                <li>
                    <a href="https://vercel.com/new" target="_blank" rel="noopener noreferrer" className="flex items-center text-slate-400 hover:text-white transition-colors">
                        <VercelIcon className="w-5 h-5 mr-3 flex-shrink-0" />
                        <span>Vercel</span>
                    </a>
                </li>
                <li>
                     <a href="https://app.netlify.com/start" target="_blank" rel="noopener noreferrer" className="flex items-center text-slate-400 hover:text-white transition-colors">
                        <NetlifyIcon className="w-5 h-5 mr-3 flex-shrink-0" />
                        <span>Netlify</span>
                    </a>
                </li>
                 <li>
                     <a href="https://pages.github.com/" target="_blank" rel="noopener noreferrer" className="flex items-center text-slate-400 hover:text-white transition-colors">
                        <GitHubIcon className="w-5 h-5 mr-3 flex-shrink-0" />
                        <span>GitHub Pages</span>
                    </a>
                </li>
            </ul>
             <div className="text-sm bg-slate-700/50 p-3 rounded-lg">
                <div className="flex items-start">
                    <KeyIcon className="w-5 h-5 mr-3 mt-0.5 text-amber-400 flex-shrink-0" />
                    <div>
                        <h4 className="font-semibold text-slate-200">Important: API Key</h4>
                        <p className="text-slate-400 mt-1">
                            Never show your API key in public code. Use your hosting provider's "Environment Variables" feature to securely store it as <code className="bg-slate-900 px-1 py-0.5 rounded text-amber-300 text-xs">API_KEY</code>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
