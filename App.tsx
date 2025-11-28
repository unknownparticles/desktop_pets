import React, { useState, useEffect } from 'react';
import { DesktopEnvironment } from './components/DesktopEnvironment';
import { Pet } from './components/Pet';
import { ThemeMode } from './types';
import { Settings2 } from 'lucide-react';

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(ThemeMode.WINDOWS);
  const [petColor, setPetColor] = useState('#818CF8'); // Indigo
  const [petStatus, setPetStatus] = useState("IDLE");
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === ThemeMode.WINDOWS ? ThemeMode.MACOS : ThemeMode.WINDOWS);
  };

  const colors = [
      '#818CF8', // Indigo
      '#F472B6', // Pink
      '#34D399', // Green
      '#FBBF24', // Yellow
      '#60A5FA', // Blue
  ];

  const getStatusText = (status: string) => {
    switch(status) {
      case 'IDLE': return '发呆中';
      case 'WALK': return '散步';
      case 'SLEEP': return '睡觉觉';
      case 'EAT': return '吃东西';
      case 'THINKING': return '思考中';
      case 'TALKING': return '说话';
      case 'DRAGGED': return '被拎起来了';
      default: return status;
    }
  };

  return (
    <DesktopEnvironment theme={theme} onThemeToggle={toggleTheme}>
        
        <Pet 
            bounds={windowSize} 
            petColor={petColor} 
            onStateChange={setPetStatus} 
        />

        {/* Small Control Widget on Desktop */}
        <div className="absolute top-20 right-4 w-48 bg-white/80 backdrop-blur rounded-lg shadow-lg p-3 border border-white/40">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Settings2 size={12}/> 宠物控制台
            </h3>
            
            <div className="space-y-3">
                <div>
                    <label className="text-xs text-gray-600 block mb-1">毛色</label>
                    <div className="flex gap-2">
                        {colors.map(c => (
                            <button
                                key={c}
                                className={`w-5 h-5 rounded-full border border-gray-300 shadow-sm ${petColor === c ? 'ring-2 ring-offset-1 ring-gray-400' : ''}`}
                                style={{backgroundColor: c}}
                                onClick={() => setPetColor(c)}
                            />
                        ))}
                    </div>
                </div>

                <div>
                    <label className="text-xs text-gray-600 block mb-1">状态</label>
                    <div className="text-xs font-mono bg-black/5 p-1 rounded text-center">
                        {getStatusText(petStatus)}
                    </div>
                </div>

                <div className="text-[10px] text-gray-400 mt-2 leading-tight">
                    提示：可拖拽宠物移动。点击宠物开始聊天。它会自动在你的“桌面”上溜达。
                </div>
            </div>
        </div>

    </DesktopEnvironment>
  );
};

export default App;