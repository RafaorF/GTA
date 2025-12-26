
import React, { useState, useRef } from 'react';

interface BrowserFrameProps {
  url: string;
  onUrlChange: (url: string) => void;
}

const BrowserFrame: React.FC<BrowserFrameProps> = ({ url, onUrlChange }) => {
  const [inputValue, setInputValue] = useState(url);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUrlChange(inputValue);
  };

  const handleReload = () => {
    if (iframeRef.current) {
      iframeRef.current.src = url;
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      {/* Browser Header / Controls */}
      <div className="h-14 bg-[#1e1e1e] flex items-center px-4 gap-4 border-b border-white/5 select-none">
        <div className="flex gap-2">
          <button className="text-gray-400 hover:text-white transition-colors p-1" title="Voltar">
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <button className="text-gray-400 hover:text-white transition-colors p-1" title="Avançar">
            <i className="fa-solid fa-arrow-right"></i>
          </button>
          <button onClick={handleReload} className="text-gray-400 hover:text-white transition-colors p-1" title="Recarregar">
            <i className="fa-solid fa-rotate-right"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1">
          <div className="relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-500">
              <i className="fa-solid fa-lock text-xs"></i>
            </div>
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full bg-[#2a2a2a] border border-white/10 rounded-lg py-1.5 pl-9 pr-4 text-sm text-gray-200 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
              placeholder="Pesquise ou digite uma URL..."
            />
          </div>
        </form>

        <div className="flex gap-3 text-gray-400 text-sm">
          <i className="fa-solid fa-ellipsis-vertical cursor-pointer hover:text-white p-1"></i>
        </div>
      </div>

      {/* Web Content View */}
      <div className="flex-1 bg-white relative">
        <iframe 
          ref={iframeRef}
          src={url} 
          className="w-full h-full border-none"
          title="VideoGemini Browser Content"
          sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
        />
        
        {/* Warning Overlay for sites that block Iframes (Common in Browsers) */}
        <div className="absolute bottom-4 left-4 bg-black/80 text-white px-4 py-2 rounded-lg text-xs pointer-events-none border border-white/10">
          <i className="fa-solid fa-circle-info mr-2 text-blue-400"></i>
          Alguns sites podem bloquear a exibição em janelas embutidas (Iframe).
        </div>
      </div>
    </div>
  );
};

export default BrowserFrame;
