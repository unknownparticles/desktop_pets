import React from 'react';
import { PetAction } from '../types';

interface PetSvgProps {
  action: PetAction;
  color: string;
  direction: 'left' | 'right';
}

export const PetSvg: React.FC<PetSvgProps> = ({ action, color, direction }) => {
  const isLeft = direction === 'left';
  const transform = isLeft ? 'scaleX(-1)' : 'scaleX(1)';

  // Dynamic eye shapes based on action
  const renderEyes = () => {
    switch (action) {
      case PetAction.SLEEP:
        return (
          <g fill="none" stroke="#333" strokeWidth="2">
            <path d="M35,45 Q40,48 45,45" />
            <path d="M55,45 Q60,48 65,45" />
          </g>
        );
      case PetAction.THINKING:
        return (
          <g fill="#333">
             <circle cx="40" cy="40" r="3" />
             <circle cx="60" cy="40" r="5" />
          </g>
        );
      case PetAction.EAT:
        return (
          <g fill="#333">
             <path d="M35,40 Q40,35 45,40" />
             <path d="M55,40 Q60,35 65,40" />
          </g>
        );
      default: // Idle, Walk, Talk
        return (
          <g fill="#333">
            <circle cx="40" cy="42" r="4">
                <animate attributeName="cy" values="42;41;42" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="60" cy="42" r="4">
                <animate attributeName="cy" values="42;41;42" dur="3s" repeatCount="indefinite" />
            </circle>
          </g>
        );
    }
  };

  const renderMouth = () => {
     switch(action) {
         case PetAction.EAT:
             return <circle cx="50" cy="55" r="5" fill="#FF9999" />;
         case PetAction.TALKING:
             return <path d="M45,55 Q50,60 55,55" fill="none" stroke="#333" strokeWidth="2">
                 <animate attributeName="d" values="M45,55 Q50,60 55,55; M45,52 Q50,65 55,52; M45,55 Q50,60 55,55" dur="0.2s" repeatCount="indefinite" />
             </path>;
         case PetAction.SLEEP:
             return <circle cx="55" cy="55" r="2" fill="#FF9999" opacity="0.5" />;
         default:
             return <path d="M45,52 Q50,58 55,52" fill="none" stroke="#333" strokeWidth="2" />;
     }
  };

  // Body animation for walking
  const bodyAnimation = action === PetAction.WALK ? "0 5" : "0 0";

  return (
    <svg 
      width="100" 
      height="100" 
      viewBox="0 0 100 100" 
      style={{ 
        transform, 
        overflow: 'visible',
        filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.2))'
      }}
    >
      {/* Legs */}
      <g fill={color} stroke="#333" strokeWidth="2">
         {/* Back legs */}
         <ellipse cx="35" cy="80" rx="6" ry="8" />
         <ellipse cx="65" cy="80" rx="6" ry="8" />
      </g>

      {/* Main Body (Blob shape) */}
      <path
        d="M20,75 Q10,50 30,30 Q50,10 70,30 Q90,50 80,75 Q50,90 20,75 Z"
        fill={color}
        stroke="#333"
        strokeWidth="3"
      >
        {action === PetAction.WALK && (
             <animateTransform 
                attributeName="transform"
                type="translate"
                values="0 0; 0 -2; 0 0"
                dur="0.3s"
                repeatCount="indefinite"
             />
        )}
      </path>

      {/* Front Paws/Hands */}
      <g fill={color} stroke="#333" strokeWidth="2">
         <circle cx="35" cy="65" r="6" />
         <circle cx="65" cy="65" r="6" />
      </g>
      
      {/* Face */}
      {renderEyes()}
      {renderMouth()}

      {/* Blush */}
      <circle cx="30" cy="50" r="3" fill="#FFB6C1" opacity="0.6" />
      <circle cx="70" cy="50" r="3" fill="#FFB6C1" opacity="0.6" />

      {/* Sleep ZZZs */}
      {action === PetAction.SLEEP && (
         <text x="70" y="20" fontSize="20" fill="#666" style={{fontFamily: 'Fredoka, sans-serif'}}>
             Z
             <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
             <animate attributeName="y" values="20;10" dur="2s" repeatCount="indefinite" />
             <animate attributeName="x" values="70;80" dur="2s" repeatCount="indefinite" />
         </text>
      )}
      
      {/* Thinking Bubbles */}
      {action === PetAction.THINKING && (
         <g>
            <circle cx="85" cy="25" r="2" fill="#999" />
            <circle cx="90" cy="18" r="3" fill="#999" />
            <circle cx="98" cy="10" r="5" fill="#999" />
         </g>
      )}

      {/* Eat Icon */}
      {action === PetAction.EAT && (
        <text x="80" y="60" fontSize="20">
           🍪
           <animate attributeName="y" values="60;55;60" dur="0.5s" repeatCount="indefinite"/>
        </text>
      )}
    </svg>
  );
};