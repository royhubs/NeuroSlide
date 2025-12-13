import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'zh';
type Theme = 'light' | 'dark';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (key: keyof typeof translations['en']) => string;
}

const translations = {
  en: {
    appTitle: 'NeuroSlide',
    uploadTitle: 'Transform PDF to Clean PPT Slides',
    uploadDesc: 'Upload your PDF. Our AI removes text and reconstructs the background, giving you a pristine canvas.',
    dropText: 'Drop your PDF here',
    browseText: 'or click to browse',
    chooseFile: 'Choose File',
    processing: 'Processing...',
    extracting: 'Extracting slides...',
    slidePreview: 'Slide Preview',
    queueMessage: 'AI is processing your slides sequentially to ensure quality.',
    ready: 'Ready',
    slide: 'SLIDE',
    original: 'Original',
    processed: 'Processed',
    generating: 'Generating...',
    failed: 'Generation Failed',
    waiting: 'Waiting...',
    redrawPrompt: 'Enter prompt (e.g., Remove text, keep logo)',
    generate: 'Generate',
    download: 'Download PPTX',
    back: 'Back to Upload',
    confirmBack: 'Processing is currently active. Going back will restart the session. Continue?',
    sourceSelect: 'Select Source Image for Redraw:',
    redrawNote: 'Changing the prompt will regenerate this specific slide using the selected source.',
    themeLight: 'Light Mode',
    themeDark: 'Dark Mode',
    langEn: 'English',
    langZh: '中文',
    errorNoCanvas: 'Canvas context not available',
    errorNoImage: 'No image data found in response',
    uploadInvalid: 'Please upload a valid PDF file.',
    errorProcess: 'Failed to process PDF. Please try again.',
    inputPlaceholder: 'Describe how to process the slides...',
    uploadTooltip: 'Upload PDF',
    startTooltip: 'Start Processing',
    noFileSelected: 'No file selected',
  },
  zh: {
    appTitle: 'NeuroSlide',
    uploadTitle: 'PDF 转纯净 PPT',
    uploadDesc: '上传您的 PDF。AI 将移除文字并重构背景，为您提供完美的演示文稿底图。',
    dropText: '将 PDF 拖放到此处',
    browseText: '或点击浏览',
    chooseFile: '选择文件',
    processing: '处理中...',
    extracting: '正在提取幻灯片...',
    slidePreview: '幻灯片预览',
    queueMessage: 'AI 正在按顺序处理您的幻灯片以保证质量。',
    ready: '已就绪',
    slide: '幻灯片',
    original: '原图',
    processed: '处理后',
    generating: '生成中...',
    failed: '生成失败',
    waiting: '等待中...',
    redrawPrompt: '输入提示词 (例如: 移除文字, 保留Logo)',
    generate: '生成',
    download: '导出 PPTX',
    back: '返回上传',
    confirmBack: '正在处理中。返回将重新开始会话。是否继续？',
    sourceSelect: '选择重绘源图片：',
    redrawNote: '更改提示词将使用选定的源图片重新生成此幻灯片。',
    themeLight: '亮色模式',
    themeDark: '暗色模式',
    langEn: 'English',
    langZh: '中文',
    errorNoCanvas: '无法获取 Canvas 上下文',
    errorNoImage: '未找到生成的图片数据',
    uploadInvalid: '请上传有效的 PDF 文件。',
    errorProcess: '处理 PDF 失败，请重试。',
    inputPlaceholder: '描述如何处理幻灯片...',
    uploadTooltip: '上传 PDF',
    startTooltip: '开始处理',
    noFileSelected: '未选择文件',
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('zh'); // Default to Chinese as per request implication
  const [theme, setTheme] = useState<Theme>('dark'); // Default dark

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const t = (key: keyof typeof translations['en']) => {
    return translations[language][key] || key;
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, theme, toggleTheme, t }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};