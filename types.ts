import React from 'react';

export enum Sender {
  USER = 'user',
  BOT = 'bot',
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  imageUrl?: string;
}

export interface Persona {
  name: string;
  icon: React.FC<{ className?: string }>;
  systemInstruction: string;
  welcomeMessage: string;
}

export type Personas = {
  [key: string]: Persona;
};
