import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Message } from '../types';
import { Sender } from '../types';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import { createChatSession } from '../services/geminiService';
import type { Chat } from '@google/genai';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const encoded = reader.result?.toString().replace(/^data:(.*,)?/, '');
      if (encoded) {
        resolve(encoded);
      } else {
        reject(new Error('Base64 encoding failed'));
      }
    };
    reader.onerror = (error) => reject(error);
  });
};

interface ChatInterfaceProps {
  systemInstruction: string;
  welcomeMessage: string;
  userName: string;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ systemInstruction, welcomeMessage, userName }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial-message',
      text: welcomeMessage,
      sender: Sender.BOT,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatSession = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatSession.current = createChatSession(systemInstruction);
  }, [systemInstruction]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = useCallback(async (text: string, imageFile?: File | null) => {
    if ((!text.trim() && !imageFile) || !chatSession.current) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text,
      sender: Sender.USER,
    };
    
    if (imageFile) {
        userMessage.imageUrl = URL.createObjectURL(imageFile);
    }

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const botMessageId = `bot-${Date.now()}`;
    setMessages(prev => [...prev, { id: botMessageId, text: '', sender: Sender.BOT }]);

    try {
      const payloadParts: ({ text: string; } | { inlineData: { mimeType: string; data: string; }; })[] = [];

      if (imageFile) {
        const base64Image = await fileToBase64(imageFile);
        payloadParts.push({
          inlineData: {
            mimeType: imageFile.type,
            data: base64Image,
          },
        });
      }

      payloadParts.push({ text });

      const stream = await chatSession.current.sendMessageStream({ message: payloadParts });
      
      let fullResponse = '';
      for await (const chunk of stream) {
        fullResponse += chunk.text;
        setMessages(prev =>
          prev.map(msg =>
            msg.id === botMessageId ? { ...msg, text: fullResponse } : msg
          )
        );
      }
    } catch (error) {
      console.error('Error sending message to Gemini:', error);
      setMessages(prev =>
        prev.map(msg =>
          msg.id === botMessageId
            ? { ...msg, text: 'Sorry, I encountered an error. Please try again.' }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
      if (userMessage.imageUrl) {
        URL.revokeObjectURL(userMessage.imageUrl);
      }
    }
  }, [systemInstruction]);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-slate-900">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(message => (
          <MessageBubble key={message.id} message={message} userName={userName} />
        ))}
        {isLoading && messages[messages.length-1]?.sender === Sender.BOT && (
           <div className="flex justify-start">
             <div className="bg-slate-700 rounded-lg rounded-bl-none p-3 max-w-lg animate-pulse">
                <div className="h-2 w-5 bg-slate-500 rounded"></div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 bg-slate-900 border-t border-slate-700/50">
        <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default ChatInterface;