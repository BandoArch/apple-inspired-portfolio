
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { THEMES } from './constants';
import { ColorTheme } from './types';
import ProductSection from './components/ProductSection';
import DeveloperInfo from './components/DeveloperInfo';
import { Menu, Search, ShoppingBag } from 'lucide-react';

const App: React.FC = () => {
  const [selectedThemeId, setSelectedThemeId] = useState<ColorTheme | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="h-screen w-screen overflow-hidden bg-black flex flex-col select-none antialiased">
      {/* Refined Minimalist Header */}
      <motion.header 
        animate={{ 
          backgroundColor: selectedThemeId ? 'transparent' : 'rgba(255,255,255,0.01)',
          color: selectedThemeId === 'black' ? '#fff' : (selectedThemeId === 'white' || selectedThemeId === 'roseGold') ? '#1d1d1f' : '#fff'
        }}
        className="fixed top-0 left-0 w-full z-[100] px-12 py-6 flex items-center justify-between transition-all duration-700"
      >
        <div className="flex items-center gap-16">
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current transition-transform duration-700" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.31-.79-1.53 0-2.01.76-3.27.82-1.31.05-2.31-1.32-3.14-2.53C4.2 17.05 2.91 12.18 4.66 9.14c.87-1.51 2.43-2.47 4.13-2.5 1.29-.02 2.51.87 3.3.87s2.26-1.07 3.81-.91c.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.36 2.07zM15.47 5.38c-.71.86-1.89 1.43-3.05 1.34-.15-1.15.36-2.35 1.1-3.23.74-.87 1.98-1.48 3.05-1.35.13 1.18-.39 2.38-1.1 3.24z"/>
          </svg>
        </div>
        <div className="flex items-center gap-10 opacity-40">
          <Search size={18} className="cursor-pointer hover:opacity-100 transition-opacity" />
          <ShoppingBag size={18} className="cursor-pointer hover:opacity-100 transition-opacity" />
          <Menu size={18} className="lg:hidden cursor-pointer hover:opacity-100 transition-opacity" />
        </div>
      </motion.header>

      {/* Three-Way Split System */}
      <main className="flex-1 flex flex-col md:flex-row w-full h-full overflow-hidden">
        {THEMES.map((theme) => (
          <ProductSection 
            key={theme.id}
            theme={theme}
            allThemes={THEMES}
            isActive={selectedThemeId === theme.id}
            isOthersActive={selectedThemeId !== null && selectedThemeId !== theme.id}
            onSelect={() => setSelectedThemeId(theme.id)}
            onDeselect={() => setSelectedThemeId(null)}
            onThemeSwitch={(themeId: ColorTheme) => setSelectedThemeId(themeId)}
          />
        ))}
      </main>

      {/* Developer Context */}
      <AnimatePresence>
        {!selectedThemeId && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <DeveloperInfo />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed inset-0 bg-black pointer-events-none -z-20" />
    </div>
  );
};

export default App;