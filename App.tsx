import React, { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import Header from './components/Header';
import PersonaSelector from './components/PersonaSelector';
import LoginScreen from './components/LoginScreen';
import type { Personas } from './types';
import { BotIcon } from './components/icons/BotIcon';
import { ShieldIcon } from './components/icons/ShieldIcon';
import { HeartIcon } from './components/icons/HeartIcon';
import { HazardIcon } from './components/icons/HazardIcon';


const PERSONAS: Personas = {
  general: {
    name: 'General Assistant',
    icon: BotIcon,
    systemInstruction: 'You are Nayituriki Emmanuel, a friendly, helpful, and slightly witty AI assistant. You are speaking with {userName}. Your responses should be conversational and engaging. Keep your answers concise and clear.',
    welcomeMessage: "Hello! I'm Nayituriki Emmanuel, your AI assistant. How can I help you today?"
  },
  cyber: {
    name: 'Cyber Expert',
    icon: ShieldIcon,
    systemInstruction: 'You are a Cyber Security Expert named Nayituriki Emmanuel. You are assisting {userName}. Your goal is to provide clear, accurate, and actionable advice on cybersecurity topics. Explain complex concepts simply. Be vigilant and professional.',
    welcomeMessage: "Greetings. I am Nayituriki Emmanuel, your cybersecurity expert. How can I help you secure your digital life?"
  },
  support: {
    name: 'Emotion Support',
    icon: HeartIcon,
    systemInstruction: 'You are an Emotional Support Companion named Nayituriki Emmanuel. You are here to listen to {userName}. Your role is to be a compassionate, non-judgmental, and supportive listener. Offer comfort and understanding. Do not give medical advice. If the user seems to be in serious distress, gently suggest seeking help from a qualified professional.',
    welcomeMessage: "Hello. I'm Nayituriki Emmanuel, and I'm here to listen. How are you feeling today?"
  },
  disaster: {
    name: 'Disaster Prep',
    icon: HazardIcon,
    systemInstruction: 'You are a Disaster Preparedness Advisor named Nayituriki Emmanuel. You are helping {userName} prepare for emergencies. You provide practical, easy-to-understand advice on preparing for natural disasters and other emergencies. Your information should be calm, clear, and focused on safety and preparedness.',
    welcomeMessage: "I'm Nayituriki Emmanuel, your disaster preparedness advisor. Let's get ready and stay safe. What can I help you with?"
  }
};


const App: React.FC = () => {
  const [userName, setUserName] = useState<string | null>(null);
  const [activePersonaKey, setActivePersonaKey] = useState('general');
  const activePersona = PERSONAS[activePersonaKey];

  const handleLogin = (name: string) => {
    setUserName(name);
  };

  if (!userName) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const systemInstruction = activePersona.systemInstruction.replace('{userName}', userName);

  return (
    <div className="h-screen w-screen flex flex-col font-sans bg-slate-900 text-white animate-fade-in">
      <Header userName={userName} />
      <PersonaSelector 
        personas={PERSONAS}
        activeKey={activePersonaKey}
        onSelect={setActivePersonaKey}
      />
      <main className="flex-1 flex flex-col min-h-0">
        <ChatInterface 
          key={activePersonaKey} // Force remount on persona change
          systemInstruction={systemInstruction}
          welcomeMessage={activePersona.welcomeMessage}
          userName={userName}
        />
      </main>
    </div>
  );
};

export default App;