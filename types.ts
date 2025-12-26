
export interface BrowserHistoryItem {
  url: string;
  title: string;
  timestamp: number;
}

export interface NuiMessage {
  type: string;
  data?: any;
}

export interface Bookmark {
  id: string;
  name: string;
  url: string;
  icon: string;
}

// Fix: Augment global Window interface to support FiveM environment properties
declare global {
  interface Window {
    invokeNative?: any;
  }
}
