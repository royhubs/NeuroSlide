import React from 'react';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onNavigateHome: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigateHome }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white selection:bg-purple-500 selection:text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div 
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={onNavigateHome}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <i className="fa-solid fa-wand-magic-sparkles text-white text-sm"></i>
              </div>
              <span className="font-bold text-xl tracking-tight">
                Neuro<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Slide</span>
              </span>
            </div>
            
            <nav className="flex gap-6 text-sm font-medium text-slate-300">
               {currentView === 'PROCESSOR' && (
                  <button onClick={onNavigateHome} className="hover:text-white transition-colors">
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    Back to Upload
                  </button>
               )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow relative overflow-hidden">
        {/* Decorative background blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[100px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
