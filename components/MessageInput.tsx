import React, { useState, useRef } from 'react';
import { SendIcon } from './icons/SendIcon';
import { PaperclipIcon } from './icons/PaperclipIcon';
import { XCircleIcon } from './icons/XCircleIcon';

interface MessageInputProps {
  onSendMessage: (message: string, image?: File | null) => void;
  isLoading: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, isLoading }) => {
  const [text, setText] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAttachClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((text.trim() || imageFile) && !isLoading) {
      onSendMessage(text, imageFile);
      setText('');
      handleRemoveImage();
    }
  };

  return (
    <div className="relative">
      {imagePreview && (
        <div className="p-2 bg-slate-800 rounded-t-md border-b border-slate-700/50">
            <div className="relative inline-block">
                <img src={imagePreview} alt="Selected preview" className="h-20 w-auto object-cover rounded-md" />
                <button 
                    onClick={handleRemoveImage} 
                    className="absolute -top-2 -right-2 bg-slate-800 rounded-full text-slate-400 hover:text-white"
                    aria-label="Remove image"
                >
                   <XCircleIcon className="w-6 h-6" />
                </button>
            </div>
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex items-center space-x-2 bg-slate-800 p-1 rounded-full border border-slate-700 focus-within:ring-2 focus-within:ring-sky-500 transition-all duration-300">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageChange}
          className="hidden"
          accept="image/*"
          disabled={isLoading}
        />
        <button
          type="button"
          onClick={handleAttachClick}
          disabled={isLoading}
          className="p-2 text-slate-400 hover:text-sky-500 disabled:text-slate-600 disabled:cursor-not-allowed transition-colors duration-300 rounded-full"
          aria-label="Attach image"
        >
          <PaperclipIcon className="w-6 h-6" />
        </button>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 bg-transparent border-none py-2 px-2 text-white placeholder-slate-500 focus:outline-none"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || (!text.trim() && !imageFile)}
          className="bg-sky-500 text-white rounded-full p-3 hover:bg-sky-600 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300 focus:outline-none"
          aria-label="Send message"
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
