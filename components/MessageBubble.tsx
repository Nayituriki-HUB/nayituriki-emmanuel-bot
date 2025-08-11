
import React from 'react';
import type { Message } from '../types';
import { Sender } from '../types';
import { UserIcon } from './icons/UserIcon';
import { BotIcon } from './icons/BotIcon';

interface MessageBubbleProps {
  message: Message;
  userName?: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, userName }) => {
  const isUser = message.sender === Sender.USER;

  const bubbleClasses = isUser
    ? 'bg-sky-600 rounded-br-none'
    : 'bg-slate-700 rounded-bl-none';

  const wrapperClasses = isUser ? 'justify-end' : 'justify-start';
  
  if (!message.text && !isUser && !message.imageUrl) {
    return null; // Don't render empty bot messages that are just placeholders
  }

  return (
    <div className={`flex items-end gap-2 ${wrapperClasses}`}>
      {!isUser && (
        <div className="flex-shrink-0 bg-slate-800 w-8 h-8 rounded-full flex items-center justify-center">
          <BotIcon className="w-5 h-5 text-sky-400" />
        </div>
      )}
      <div
        className={`text-white rounded-lg max-w-sm md:max-w-md lg:max-w-lg animate-fade-in-up overflow-hidden ${bubbleClasses}`}
      >
        {message.imageUrl && (
          <img src={message.imageUrl} alt="User upload" className="max-w-full h-auto" />
        )}
        {message.text && (
          <p className="text-sm break-words p-3">{message.text}</p>
        )}
      </div>
       {isUser && (
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white ${userName ? 'bg-sky-600' : 'bg-slate-800'}`}>
          <UserIcon className="w-5 h-5" name={userName} />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;