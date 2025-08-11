
import React from 'react';
import { BotIcon } from './icons/BotIcon';

interface HeaderProps {
  userName: string;
}

const Header: React.FC<HeaderProps> = ({ userName }) => {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm shadow-md flex-shrink-0 z-10">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-sky-500 p-2 rounded-full">
              <BotIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Nayituriki Emmanuel</h1>
              <p className="text-xs text-green-400 flex items-center">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Online
              </p>
            </div>
          </div>
          <div className="text-right">
             <p className="text-sm text-slate-300">Welcome, <span className="font-semibold text-white">{userName}</span></p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;