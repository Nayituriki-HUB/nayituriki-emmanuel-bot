import React from 'react';
import type { Personas } from '../types';

interface PersonaSelectorProps {
  personas: Personas;
  activeKey: string;
  onSelect: (key: string) => void;
}

const PersonaSelector: React.FC<PersonaSelectorProps> = ({ personas, activeKey, onSelect }) => {
  return (
    <div className="bg-slate-800/50 p-2 border-b border-t border-slate-700/50">
      <div className="flex items-center justify-center space-x-1 sm:space-x-2 md:space-x-4 overflow-x-auto">
        {Object.entries(personas).map(([key, persona]) => {
          const isActive = key === activeKey;
          const Icon = persona.icon;
          return (
            <button
              key={key}
              onClick={() => onSelect(key)}
              className={`flex-shrink-0 flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                isActive 
                  ? 'bg-sky-600 text-white shadow-md' 
                  : 'text-slate-300 hover:bg-slate-700/50'
              }`}
              aria-pressed={isActive}
              title={persona.name}
            >
              <Icon className="w-5 h-5" />
              <span className="hidden sm:inline">{persona.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PersonaSelector;
