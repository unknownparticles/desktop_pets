import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PetSvg } from './PetSvg';
import { ChatBubble } from './ChatBubble';
import { PetAction, Position, ChatMessage } from '../types';
import { generatePetResponse } from '../services/geminiService';
import { MessageCircle, X } from 'lucide-react';

interface PetProps {
  bounds: { width: number; height: number };
  petColor: string;
  onStateChange: (state: string) => void;
}

export const Pet: React.FC<PetProps> = ({ bounds, petColor, onStateChange }) => {
  // State
  const [position, setPosition] = useState<Position>({ x: 100, y: 100 });
  const [action, setAction] = useState<PetAction>(PetAction.IDLE);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState<Position>({ x: 0, y: 0 });
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [currentThought, setCurrentThought] = useState("");
  const [thoughtVisible, setThoughtVisible] = useState(false);

  // Refs for intervals and logic
  const petRef = useRef<HTMLDivElement>(null);
  const movementInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const behaviorInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const chatHistory = useRef<{role: string, parts: {text: string}[]}[]>([]);

  // Update parent about state for debugging/UI
  useEffect(() => {
    onStateChange(action);
  }, [action, onStateChange]);

  // --- Behavior Logic ---

  const startBehaviorLoop = useCallback(() => {
    if (behaviorInterval.current) clearInterval(behaviorInterval.current);

    behaviorInterval.current = setInterval(() => {
      if (isDragging || chatOpen || action === PetAction.SLEEP) return;

      const randomChoice = Math.random();
      
      if (randomChoice < 0.6) {
        // Walk somewhere
        setAction(PetAction.WALK);
        const targetX = Math.random() * (bounds.width - 100);
        const targetY = Math.random() * (bounds.height - 150); // Keep above taskbar
        const newDirection = targetX > position.x ? 'right' : 'left';
        setDirection(newDirection);

        // Calculate steps
        const dx = targetX - position.x;
        const dy = targetY - position.y;
        const distance = Math.sqrt(dx*dx + dy*dy);
        const duration = distance * 10; // 10ms per pixel approx speed
        
        // Let's just walk for a bit in that direction
        setTimeout(() => setAction(PetAction.IDLE), Math.min(duration, 3000));

      } else if (randomChoice < 0.8) {
        setAction(PetAction.IDLE);
      } else if (randomChoice < 0.9) {
        setAction(PetAction.SLEEP);
        setTimeout(() => setAction(PetAction.IDLE), 5000); // Sleep for 5s
      } else {
        // Random thought
      }
    }, 4000);
  }, [bounds, isDragging, chatOpen, action, position]);

  useEffect(() => {
    startBehaviorLoop();
    return () => {
      if (behaviorInterval.current) clearInterval(behaviorInterval.current);
    };
  }, [startBehaviorLoop]);

  // --- Movement Logic ---

  useEffect(() => {
    if (action === PetAction.WALK && !isDragging) {
      movementInterval.current = setInterval(() => {
        setPosition(prev => {
          const speed = 2;
          let nextX = prev.x + (direction === 'right' ? speed : -speed);
          let nextY = prev.y; // Simple horizontal walking for now
          
          // Wall bounce
          if (nextX <= 0) {
            setDirection('right');
            nextX = 0;
          } else if (nextX >= bounds.width - 100) {
            setDirection('left');
            nextX = bounds.width - 100;
          }

          return { x: nextX, y: nextY };
        });
      }, 20);
    } else {
      if (movementInterval.current) clearInterval(movementInterval.current);
    }

    return () => {
      if (movementInterval.current) clearInterval(movementInterval.current);
    };
  }, [action, direction, bounds, isDragging]);

  // --- Dragging ---

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setAction(PetAction.DRAGGED);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      const newX = e.clientX - dragOffset.x;
      const newY = e.clientY - dragOffset.y;
      
      // Clamp to screen
      const clampedX = Math.max(0, Math.min(newX, bounds.width - 100));
      const clampedY = Math.max(0, Math.min(newY, bounds.height - 100));

      setPosition({ x: clampedX, y: clampedY });
    }
  }, [isDragging, dragOffset, bounds]);

  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      setAction(PetAction.IDLE);
    }
  }, [isDragging]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  // --- Chat ---

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), sender: 'user', text: inputText };
    setMessages(prev => [...prev, userMsg]);
    
    // Optimistic update
    setAction(PetAction.THINKING);
    setThoughtVisible(false); // Hide quick thought if any
    
    const userText = inputText;
    setInputText("");

    try {
        // Add to history
        chatHistory.current.push({ role: 'user', parts: [{ text: userText }] });

        const responseText = await generatePetResponse(userText, chatHistory.current);
        
        chatHistory.current.push({ role: 'model', parts: [{ text: responseText }] });

        const aiMsg: ChatMessage = { id: (Date.now() + 1).toString(), sender: 'pet', text: responseText };
        setMessages(prev => [...prev, aiMsg]);
        setAction(PetAction.TALKING);
        
        // Show thought bubble for the speech
        setCurrentThought(responseText);
        setThoughtVisible(true);
        setTimeout(() => setThoughtVisible(false), 5000); // Hide after 5s
        
        setTimeout(() => setAction(PetAction.IDLE), 2000);
    } catch (err) {
        setAction(PetAction.IDLE);
    }
  };

  return (
    <>
      <div 
        ref={petRef}
        className="absolute cursor-grab active:cursor-grabbing z-40 transition-transform duration-75"
        style={{ 
          left: position.x, 
          top: position.y,
          touchAction: 'none' // Prevent scrolling on touch
        }}
        onMouseDown={handleMouseDown}
        onClick={() => {
            if (!isDragging) {
                // If clicked but not dragged, maybe toggle chat or pet action
                setChatOpen(true);
            }
        }}
      >
        <div className={action === PetAction.IDLE ? "animate-breathe" : ""}>
          <PetSvg action={action} color={petColor} direction={direction} />
        </div>
      </div>

      {/* Floating Chat Bubble (Quick Responses) */}
      <ChatBubble message={currentThought} isVisible={thoughtVisible} position={position} />

      {/* Full Chat Window */}
      {chatOpen && (
        <div className="absolute z-50 bg-white/90 backdrop-blur-md border border-gray-200 shadow-2xl rounded-xl flex flex-col w-80 h-96 overflow-hidden"
             style={{
               left: Math.min(position.x + 20, bounds.width - 340),
               top: Math.min(position.y - 400, bounds.height - 400) > 0 ? Math.min(position.y - 400, bounds.height - 400) : 20
             }}
        >
           {/* Header */}
           <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white flex justify-between items-center">
              <span className="font-bold flex items-center gap-2"><MessageCircle size={16}/> 宠物助手</span>
              <button onClick={(e) => { e.stopPropagation(); setChatOpen(false); }} className="hover:bg-white/20 p-1 rounded">
                  <X size={16} />
              </button>
           </div>
           
           {/* Messages */}
           <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {messages.length === 0 && (
                  <p className="text-center text-gray-400 text-sm mt-10">打个招呼吧！👋</p>
              )}
              {messages.map(m => (
                  <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-2 rounded-lg text-sm ${m.sender === 'user' ? 'bg-blue-100 text-blue-900' : 'bg-gray-100 text-gray-800'}`}>
                          {m.text}
                      </div>
                  </div>
              ))}
           </div>

           {/* Input */}
           <form onSubmit={handleSendMessage} className="p-2 border-t border-gray-200 bg-white">
               <div className="flex gap-2">
                   <input 
                      type="text" 
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="说点什么..."
                      className="flex-1 p-2 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                   />
                   <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors text-sm">
                       发送
                   </button>
               </div>
           </form>
        </div>
      )}
    </>
  );
};