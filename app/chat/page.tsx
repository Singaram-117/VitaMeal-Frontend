'use client';

import { useChat } from 'ai/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit } = useChat();

  return (
    <div className="min-h-screen bg-stone-50 font-sans selection:bg-emerald-900 selection:text-white flex flex-col">
      {/* --- Navigation --- */}
      <nav className="w-full py-4 px-8 flex justify-between items-center max-w-7xl mx-auto border-b border-stone-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-900 rounded-full flex items-center justify-center text-white font-serif font-bold text-xl">
            V
          </div>
          <span className="text-2xl font-serif font-bold text-emerald-950 tracking-tight">
            VitaMeal
          </span>
        </div>
      </nav>

      {/* --- Chat Area --- */}
      <main className="flex-grow flex flex-col items-center w-full max-w-3xl mx-auto p-4 md:p-6">
        <div className="flex-grow w-full overflow-y-auto space-y-6">
          {messages.length > 0
            ? messages.map(m => (
                <div key={m.id} className={`flex gap-3 text-stone-800 text-lg`}>
                  <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center font-bold ${
                    m.role === 'user'
                      ? 'bg-stone-200 text-stone-600'
                      : 'bg-emerald-900 text-white'
                  }`}>
                    {m.role === 'user' ? 'U' : 'V'}
                  </div>
                  <div className="prose prose-stone max-w-none pt-1 leading-relaxed prose-p:mb-4">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                  </div>
                </div>
              ))
            : (
              <div className="flex-grow flex items-center justify-center">
                  <div className="text-center p-6 space-y-4">
                      <div className="inline-block p-4 rounded-full bg-stone-100 mb-2">
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#064e3b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0-2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                          </svg>
                      </div>
                      <h3 className="font-serif text-2xl text-emerald-950">Welcome to VitaMeal</h3>
                      <p className="text-stone-600 leading-relaxed max-w-md">
                          Ask for a recipe, get nutritional information, or tell me about your dietary goals to get started.
                      </p>
                  </div>
              </div>
            )}
        </div>

        {/* --- Input Form --- */}
        <form onSubmit={handleSubmit} className="w-full pt-4">
          <div className="relative">
            <input
              className="w-full p-4 pr-16 text-lg text-stone-800 bg-white border border-stone-300 rounded-full focus:ring-2 focus:ring-emerald-700 focus:outline-none transition-shadow"
              value={input}
              placeholder="Ask about recipes or nutrition..."
              onChange={handleInputChange}
            />
            <button
              type="submit"
              className="absolute top-1/2 right-3 -translate-y-1/2 p-2 rounded-full bg-emerald-900 text-white hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-700 disabled:bg-stone-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 7-7 7 7"/>
                <path d="M12 19V5"/>
              </svg>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
