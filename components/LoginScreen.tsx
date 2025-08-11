import React, { useState, useEffect, useRef } from 'react';
import { BotIcon } from './icons/BotIcon';
import { SendIcon } from './icons/SendIcon';

interface LoginScreenProps {
  onLogin: (name: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin(name.trim());
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-slate-900 font-sans p-4">
      <div className="w-full max-w-sm text-center animate-fade-in-up">
        <div className="bg-sky-500 p-3 rounded-full inline-block mb-6 shadow-lg">
          <BotIcon className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome to Nayituriki Emmanuel Bot
        </h1>
        <p className="text-slate-400 mb-8">Please enter your name to begin.</p>
        <form onSubmit={handleSubmit} className="w-full">
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="w-full bg-slate-800 border border-slate-700 rounded-full py-3 pl-4 pr-14 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all duration-300"
              aria-label="Your Name"
            />
            <button
              type="submit"
              disabled={!name.trim()}
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-sky-500 text-white rounded-full p-2.5 hover:bg-sky-600 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300 focus:outline-none"
              aria-label="Start chatting"
            >
              <SendIcon className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
