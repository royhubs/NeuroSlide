import React from 'react';
import { ViewState } from '../types';
import { useApp } from '../contexts/AppContext';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onNavigateHome: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigateHome }) => {
  const { language, setLanguage, theme, toggleTheme, t } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white selection:bg-purple-500 selection:text-white transition-colors duration-300">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-slate-900/80 border-b border-slate-200 dark:border-white/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div 
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={onNavigateHome}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                <i className="fa-solid fa-wand-magic-sparkles text-white text-sm"></i>
              </div>
              <span className="font-bold text-xl tracking-tight">
                Neuro<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400">Slide</span>
              </span>
            </div>
            
            <nav className="flex items-center gap-4">
               {currentView === 'PROCESSOR' && (
                  <button onClick={onNavigateHome} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-white transition-colors mr-4">
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    {t('back')}
                  </button>
               )}

               <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>

               {/* Theme Toggle */}
               <button 
                onClick={toggleTheme}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                title={theme === 'dark' ? t('themeLight') : t('themeDark')}
               >
                 {theme === 'dark' ? <i className="fa-solid fa-sun"></i> : <i className="fa-solid fa-moon"></i>}
               </button>

               {/* Lang Toggle */}
               <button
                onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors font-bold text-xs"
                title={language === 'en' ? 'Switch to Chinese' : 'Switch to English'}
               >
                 {language === 'en' ? 'ZH' : 'EN'}
               </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow relative overflow-hidden">
        {/* Decorative background blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 dark:bg-purple-600/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 dark:bg-blue-600/20 rounded-full blur-[100px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;