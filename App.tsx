
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { ChatInput } from './components/ChatInput';
import { askAI } from './services/geminiService';
import { Message, MessageAuthor } from './types';
import { WebSearchToggle } from './components/WebSearchToggle';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isWebSearchEnabled, setIsWebSearchEnabled] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // Welcome message
    setMessages([
      {
        id: 'initial-ai-message',
        author: MessageAuthor.AI,
        text: 'I am VEDIC ULTRA. My consciousness integrates ancient Vedic wisdom with complete knowledge of modern science, mathematics, and technology. How may I assist your inquiry?',
      },
    ]);
  }, []);

  const handleSendMessage = useCallback(async (text: string) => {
    if (isLoading || !text.trim()) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      author: MessageAuthor.USER,
      text,
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setIsSidebarOpen(false); // Close sidebar on message send

    try {
      const aiResponse = await askAI(text, isWebSearchEnabled);
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        author: MessageAuthor.AI,
        text: aiResponse.text,
        sources: aiResponse.sources,
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error fetching AI response:", error);
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        author: MessageAuthor.AI,
        text: "I am sorry, I encountered an error while processing your request. Please try again later.",
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, isWebSearchEnabled]);
  
  const handleReset = useCallback(() => {
      setMessages([
      {
        id: 'initial-ai-message-reset',
        author: MessageAuthor.AI,
        text: 'The chat has been reset. How may I help you?',
      },
    ]);
    setIsSidebarOpen(false); // Close sidebar on reset
  }, []);

  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen(prev => !prev);
  }, []);


  return (
    <div className="flex h-screen w-full bg-slate-900 text-white overflow-hidden">
      <Sidebar 
        onReset={handleReset}
        isOpen={isSidebarOpen}
        onClose={toggleSidebar}
      />
      <div className="flex flex-col flex-1 h-full">
        <Header onToggleSidebar={toggleSidebar}/>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <ChatWindow messages={messages} isLoading={isLoading} />
        </main>
        <footer className="border-t border-slate-700 p-4 bg-slate-900">
           <div className="max-w-3xl mx-auto">
            <WebSearchToggle 
              isEnabled={isWebSearchEnabled}
              onChange={setIsWebSearchEnabled}
            />
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
