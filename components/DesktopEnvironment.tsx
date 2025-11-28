import React, { useState, useEffect } from 'react';
import { ThemeMode } from '../types';
import { Monitor, Wifi, Volume2, Battery, Search,  LayoutGrid, Folder, Globe, Settings, Terminal, MessageCircle } from 'lucide-react';

interface DesktopEnvironmentProps {
  theme: ThemeMode;
  onThemeToggle: () => void;
  children: React.ReactNode;
}

export const DesktopEnvironment: React.FC<DesktopEnvironmentProps> = ({ theme, onThemeToggle, children }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isWin = theme === ThemeMode.WINDOWS;

  // Backgrounds
  const winBg = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"; // Abstract blue
  const macBg = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2670&auto=format&fit=crop"; // Colorful gradient landscape

  return (
    <div 
      className="relative w-full h-screen overflow-hidden select-none bg-cover bg-center transition-all duration-500"
      style={{ backgroundImage: `url(${isWin ? winBg : macBg})` }}
    >
      {/* Desktop Icons Layer */}
      <div className="absolute top-0 left-0 w-full h-full p-4 grid grid-cols-1 gap-4 content-start w-24">
         <div className="flex flex-col items-center gap-1 group cursor-pointer">
            <div className={`w-14 h-14 ${isWin ? 'rounded-sm' : 'rounded-xl'} bg-blue-500 flex items-center justify-center text-white shadow-md group-hover:bg-blue-600 transition-colors`}>
                <Monitor size={30} />
            </div>
            <span className="text-white text-xs font-medium drop-shadow-md bg-black/20 px-1 rounded">
                {isWin ? "此电脑" : "Macintosh HD"}
            </span>
         </div>
         <div className="flex flex-col items-center gap-1 group cursor-pointer">
            <div className={`w-14 h-14 ${isWin ? 'rounded-sm' : 'rounded-xl'} bg-yellow-500 flex items-center justify-center text-white shadow-md group-hover:bg-yellow-600 transition-colors`}>
                <Folder size={30} />
            </div>
            <span className="text-white text-xs font-medium drop-shadow-md bg-black/20 px-1 rounded">我的文档</span>
         </div>
      </div>

      {/* The Actual Content (Pet, Windows, etc) */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        <div className="w-full h-full pointer-events-auto">
            {children}
        </div>
      </div>

      {/* Taskbar / Dock Area */}
      {isWin ? (
        // Windows 11 Style Taskbar
        <div className="absolute bottom-0 w-full h-12 bg-[#f3f3f3]/85 backdrop-blur-xl border-t border-white/40 flex items-center justify-between px-4 z-50">
          {/* Start & Widgets */}
          <div className="flex items-center gap-1">
             <div className="p-2 hover:bg-white/40 rounded flex items-center justify-center text-blue-600 font-bold" title="开始">
                 <LayoutGrid size={20} />
             </div>
             <div className="h-8 w-[1px] bg-gray-300 mx-1"></div>
             {/* Center Icons */}
             <div className="flex items-center gap-1 absolute left-1/2 transform -translate-x-1/2">
                <button 
                    onClick={onThemeToggle}
                    className="p-2 hover:bg-white/50 rounded transition-colors group relative"
                    title="切换到 macOS 主题"
                >
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg" className="w-6 h-6" alt="win" />
                    <span className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
                        切换系统
                    </span>
                </button>
                <div className="p-2 hover:bg-white/50 rounded transition-colors" title="搜索"><Search size={20} className="text-gray-600"/></div>
                <div className="p-2 hover:bg-white/50 rounded transition-colors" title="终端"><Terminal size={20} className="text-gray-600"/></div>
                <div className="p-2 hover:bg-white/50 rounded transition-colors" title="浏览器"><Globe size={20} className="text-gray-600"/></div>
             </div>
          </div>

          {/* System Tray */}
          <div className="flex items-center gap-3 text-gray-700 text-xs">
             <div className="flex items-center gap-2 hover:bg-white/50 p-1 rounded">
                <Wifi size={16} />
                <Volume2 size={16} />
                <Battery size={16} />
             </div>
             <div className="text-right hover:bg-white/50 p-1 rounded cursor-default">
                <div className="font-medium">{time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                <div>{time.toLocaleDateString()}</div>
             </div>
          </div>
        </div>
      ) : (
        // macOS Style Dock & Top Bar
        <>
            {/* Menu Bar */}
            <div className="absolute top-0 w-full h-7 bg-black/20 backdrop-blur-md text-white text-sm flex items-center justify-between px-4 z-50 shadow-sm cursor-default">
                <div className="flex items-center gap-4 font-medium">
                    <button onClick={onThemeToggle} title="切换到 Windows 主题" className="hover:text-gray-200"></button>
                    <span className="font-bold">访达</span>
                    <span>文件</span>
                    <span>编辑</span>
                    <span>显示</span>
                    <span>前往</span>
                    <span>窗口</span>
                    <span>帮助</span>
                </div>
                <div className="flex items-center gap-4">
                    <Battery size={16} />
                    <Wifi size={16} />
                    <Search size={16} />
                    <span>{time.toLocaleTimeString([], {weekday: 'short', hour: '2-digit', minute:'2-digit'})}</span>
                </div>
            </div>

            {/* Dock */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-xl border border-white/20 rounded-2xl h-16 px-4 flex items-center gap-3 z-50 shadow-2xl transition-all hover:scale-105">
                <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center text-white shadow-lg hover:-translate-y-2 transition-transform duration-300 cursor-pointer" title="终端">
                    <Terminal size={24} />
                </div>
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg hover:-translate-y-2 transition-transform duration-300 cursor-pointer" title="浏览器">
                    <Globe size={24} />
                </div>
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white shadow-lg hover:-translate-y-2 transition-transform duration-300 cursor-pointer" title="消息">
                     <MessageCircle size={24} />
                </div>
                <div className="h-10 w-[1px] bg-white/20 mx-1"></div>
                 <div className="w-12 h-12 bg-gray-400 rounded-xl flex items-center justify-center text-white shadow-lg hover:-translate-y-2 transition-transform duration-300 cursor-pointer" title="设置">
                    <Settings size={24} />
                </div>
            </div>
        </>
      )}
    </div>
  );
};