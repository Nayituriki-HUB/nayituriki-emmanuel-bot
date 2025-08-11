
import React from 'react';

interface IconProps {
  className?: string;
}

export const BotIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 7.5l.415-.207a.75.75 0 011.085.67V10.5m0 0h6m-6 0a.75.75 0 001.085.67l.415-.207M4.5 9.75v1.5a.75.75 0 00.75.75h3a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75zM15 9.75v1.5a.75.75 0 00.75.75h3a.75.75 0 00.75-.75v-1.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 21a8.25 8.25 0 008.25-8.25V9a8.25 8.25 0 00-16.5 0v3.75A8.25 8.25 0 0012 21z"
    />
  </svg>
);
