
import React, { useState, useEffect } from 'react';
import BrowserFrame from './components/BrowserFrame';
import Sidebar from './components/Sidebar';
import Assistant from './components/Assistant';
import { NuiMessage } from './types';

const App: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('https://www.google.com');
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  // Nome da pasta do seu recurso
  const resourceName = 'videos';

  useEffect(() => {
    const handleMessage = (event: MessageEvent<NuiMessage>) => {
      const { type } = event.data;
      if (type === 'open') {
        setVisible(true);
      } else if (type === 'close') {
        setVisible(false);
      }
    };

    window.addEventListener('message', handleMessage);
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeNui();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('message', handleMessage);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeNui = () => {
    setVisible(false);
    // Notifica o cliente Lua para desativar o mouse
    fetch(`https://${resourceName}/close`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify({})
    }).catch(() => {
        // Fallback para desenvolvimento fora do FiveM
        console.log("NUI Close acionado");
    });
  };

  const handleUrlChange = (newUrl: string) => {
    let formattedUrl = newUrl.trim();
    if (!formattedUrl.startsWith('http')) {
      formattedUrl = `https://${formattedUrl}`;
    }
    setCurrentUrl(formattedUrl);
  };

  // Mantém visível em ambiente de desenvolvimento (localhost/browser comum)
  const isDev = !window.invokeNative;
  if (!visible && !isDev) return null;

  return (
    <div className={`w-full h-full flex transition-opacity duration-300 bg-black/40 backdrop-blur-sm ${visible || isDev ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      
      <Sidebar 
        onNavigate={handleUrlChange} 
        onToggleAssistant={() => setIsAssistantOpen(!isAssistantOpen)}
        currentUrl={currentUrl}
        onClose={closeNui}
      />

      <div className="flex-1 flex flex-col relative overflow-hidden bg-[#121212] rounded-tl-2xl m-2 shadow-2xl border border-white/10">
        <BrowserFrame 
          url={currentUrl} 
          onUrlChange={handleUrlChange} 
        />
        
        {isAssistantOpen && (
          <Assistant 
            currentUrl={currentUrl} 
            onClose={() => setIsAssistantOpen(false)} 
          />
        )}
      </div>
    </div>
  );
};

export default App;
