
import React from 'react';
import { Bookmark } from '../types';

interface SidebarProps {
  onNavigate: (url: string) => void;
  onToggleAssistant: () => void;
  currentUrl: string;
  onClose: () => void;
}

const FAVORITES: Bookmark[] = [
  { id: '1', name: 'Google', url: 'https://www.google.com', icon: 'fa-brands fa-google' },
  { id: '2', name: 'YouTube', url: 'https://www.youtube.com', icon: 'fa-brands fa-youtube' },
  { id: '3', name: 'Discord', url: 'https://discord.com', icon: 'fa-brands fa-discord' },
  { id: '4', name: 'Twitch', url: 'https://www.twitch.tv', icon: 'fa-brands fa-twitch' },
  { id: '5', name: 'FiveM Docs', url: 'https://docs.fivem.net', icon: 'fa-solid fa-code' },
];

const Sidebar: React.FC<SidebarProps> = ({ onNavigate, onToggleAssistant, currentUrl, onClose }) => {
  return (
    <div className="w-16 h-full flex flex-col items-center py-6 gap-6 bg-black/20 select-none">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
        <i className="fa-solid fa-gem text-white text-xl"></i>
      </div>

      <div className="h-px w-8 bg-white/10" />

      <div className="flex flex-col gap-4 flex-1">
        {FAVORITES.map((fav) => (
          <button
            key={fav.id}
            onClick={() => onNavigate(fav.url)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all group relative ${
              currentUrl.includes(fav.url.replace('https://', '')) 
                ? 'bg-blue-600/20 text-blue-400' 
                : 'text-gray-500 hover:text-white hover:bg-white/5'
            }`}
          >
            <i className={`${fav.icon} text-lg`}></i>
            <span className="absolute left-14 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              {fav.name}
            </span>
          </button>
        ))}
      </div>

      <button
        onClick={onToggleAssistant}
        className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center hover:bg-indigo-500/20 hover:scale-105 active:scale-95 transition-all mb-4 border border-indigo-500/30 group relative"
      >
        <i className="fa-solid fa-sparkles text-xl"></i>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-indigo-400 rounded-full animate-pulse" />
        <span className="absolute left-16 bg-indigo-600 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
          IA Assistant
        </span>
      </button>

      <div className="h-px w-8 bg-white/10" />

      <button 
        onClick={onClose}
        className="w-10 h-10 rounded-lg text-red-500 hover:bg-red-500/10 flex items-center justify-center transition-colors"
      >
        <i className="fa-solid fa-power-off"></i>
      </button>
    </div>
  );
};

export default Sidebar;
