import React from 'react';

interface ChatBubbleProps {
  message: string;
  isVisible: boolean;
  position: { x: number, y: number };
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message, isVisible, position }) => {
  if (!isVisible || !message) return null;

  return (
    <div 
      className="absolute z-50 pointer-events-none"
      style={{
        left: position.x + 80, // Offset to right of pet
        top: position.y - 40,  // Offset slightly above
        maxWidth: '250px'
      }}
    >
      <div className="bg-white text-gray-800 p-3 rounded-2xl rounded-bl-none shadow-lg border border-gray-200 animate-fade-in-up">
        <p className="text-sm font-medium leading-relaxed">{message}</p>
      </div>
    </div>
  );
};