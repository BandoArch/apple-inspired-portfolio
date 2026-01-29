import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeConfig } from '../types';
import { ChevronRight, ChevronLeft, Info, ArrowLeftRight } from 'lucide-react';

interface Props {
  theme: ThemeConfig;
  allThemes: ThemeConfig[];
  isActive: boolean;
  isOthersActive: boolean;
  onSelect: () => void;
  onDeselect: () => void;
  onThemeSwitch: (themeId: ColorTheme) => void;
}

const ProductSection: React.FC<Props> = ({ theme, allThemes, isActive, isOthersActive, onSelect, onDeselect, onThemeSwitch }) => {
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const currentProduct = theme.products[activeProductIndex];

  return (
    <motion.div
      layout
      onClick={() => !isActive && onSelect()}
      initial={false}
      animate={{
        flex: isActive ? 1 : isOthersActive ? 0 : 1,
        transition: { duration: 0.8, ease: [0.32, 0.72, 0, 1] }
      }}
      className={`relative h-full cursor-pointer overflow-hidden flex flex-col transition-all duration-1000 ${theme.bgClass} ${theme.textClass}`}
    >
      {/* Animated Gradient Background Pop */}
      <motion.div 
        animate={{
          scale: isActive ? 1.8 : [1, 1.3, 1],
          opacity: isActive ? 0.9 : 0.5,
          rotate: isActive ? 90 : [0, 10, -10, 0],
        }}
        transition={{
          duration: isActive ? 2 : 20,
          repeat: isActive ? 0 : Infinity,
          ease: "easeInOut"
        }}
        className={`absolute inset-[-50%] bg-gradient-to-tr ${theme.gradientClass} blur-[160px] pointer-events-none z-0`}
      />

      {/* Navigation Tab - Appears when section is collapsed or in home view */}
      <AnimatePresence>
        {!isActive && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className={`absolute top-24 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-4 transition-opacity duration-500 ${isOthersActive ? 'opacity-100' : 'opacity-0'}`}
          >
             <div className="flex flex-col items-center gap-2 group">
                <div 
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl border border-black/5 backdrop-blur-md transition-all group-hover:scale-110 group-hover:-translate-y-1 ${
                    theme.id === 'black' ? 'bg-white/10 text-white' : 'bg-black/5 text-black'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full shadow-inner ${
                    theme.id === 'black' ? 'bg-[#1c1c1e]' : 
                    theme.id === 'white' ? 'bg-white' : 'bg-[#f2d1d0]'
                  }`} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] whitespace-nowrap rotate-90 origin-center translate-y-8 opacity-40 group-hover:opacity-100 transition-opacity">
                  {theme.label}
                </span>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vertical Side Label when collapsed (Home View) */}
      {!isActive && !isOthersActive && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          className="absolute inset-y-0 left-6 flex items-center pointer-events-none z-10"
        >
          <span className="text-[14vh] font-black uppercase tracking-tighter whitespace-nowrap origin-left -rotate-90">
            {theme.label}
          </span>
        </motion.div>
      )}

      {/* Main Content Container */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center h-full p-8 md:p-20">
        
        {/* Expanded Details Panel */}
        <div className={`w-full max-w-5xl transition-all duration-1000 ${isActive ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95 pointer-events-none'}`}>
          <AnimatePresence mode="wait">
            {isActive && (
              <motion.div 
                key={currentProduct.id}
                initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center space-y-12"
              >
                <div>
                  <motion.span 
                    layoutId={`cat-${theme.id}`}
                    className="text-sm font-bold uppercase tracking-[0.4em] opacity-40 block mb-6"
                  >
                    {currentProduct.category}
                  </motion.span>
                  <h3 className="text-7xl md:text-[9rem] font-black tracking-tighter leading-none mb-10">
                    {currentProduct.name}
                  </h3>
                  <p className="text-xl md:text-3xl leading-relaxed opacity-70 font-medium max-w-2xl mx-auto">
                    {currentProduct.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-10 w-full py-12 border-y border-black/5 dark:border-white/5">
                  {currentProduct.specs.map((spec, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <p className="text-[11px] uppercase font-black tracking-widest opacity-30 mb-2">{spec.label}</p>
                      <p className="text-xl font-bold">{spec.value}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-8 w-full">
                  <button className={`px-14 py-5 rounded-full text-xl font-black transition-all hover:scale-105 active:scale-95 shadow-2xl ${
                    theme.id === 'black' ? 'bg-white text-black' : 'bg-black text-white'
                  }`}>
                    Pre-order Now
                  </button>
                  <button className="flex items-center gap-3 group">
                    <div className="p-5 rounded-full border-2 border-current opacity-20 group-hover:opacity-100 transition-all group-hover:bg-current group-hover:text-white">
                      <Info size={28} />
                    </div>
                    <span className="font-bold text-lg opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">Details</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Home/Collapsed Text Layer */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl text-center pointer-events-none transition-all duration-700 ${isActive || isOthersActive ? 'opacity-0 scale-75' : 'opacity-100 scale-100'}`}>
          <motion.h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-6">
            {theme.label}
          </motion.h2>
          <p className="text-lg md:text-xl font-bold opacity-50 px-12 leading-relaxed max-w-lg mx-auto">
            {theme.colorwayDescription}
          </p>
        </div>

        {/* Back Navigation Overlay */}
        {isActive && (
          <motion.button 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => { e.stopPropagation(); onDeselect(); }}
            className="absolute top-12 left-12 md:left-auto md:right-12 z-50 p-5 bg-white/20 backdrop-blur-3xl rounded-full border border-white/40 shadow-2xl transition-all hover:bg-white/40 hover:scale-110 active:scale-90 flex items-center gap-2 group"
          >
            <ChevronLeft size={32} />
            <span className="hidden md:block text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pr-2">Back</span>
          </motion.button>
        )}
      </div>

      {/* Mini Theme Switcher - Appears when any section is active */}
      <AnimatePresence>
        {isActive && (
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="absolute left-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3"
          >
            {allThemes.map((t) => (
              <button
                key={t.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onThemeSwitch(t.id);
                }}
                className={`group relative flex items-center gap-3 transition-all duration-300 ${
                  theme.id === t.id ? 'opacity-100' : 'opacity-30 hover:opacity-70'
                }`}
              >
                <div 
                  className={`w-3 h-3 rounded-full border-2 transition-all ${
                    theme.id === t.id ? 'scale-125 shadow-lg' : 'scale-100'
                  }`}
                  style={{
                    backgroundColor: t.id === 'black' ? '#1c1c1e' : t.id === 'white' ? '#ffffff' : '#f2d1d0',
                    borderColor: t.id === 'black' ? '#424245' : t.id === 'white' ? '#d2d2d7' : '#e6b8af'
                  }}
                />
                <span className={`text-[9px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                  theme.id === t.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                }`}>
                  {t.label}
                </span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Selection Tooltip for Home View */}
      {!isActive && !isOthersActive && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 flex items-center gap-3 bg-black/5 backdrop-blur-md px-8 py-3 rounded-full border border-black/5">
          <span className="text-xs font-black uppercase tracking-[0.4em]">Explore Finish</span>
          <ChevronRight size={16} />
        </div>
      )}

      {/* Mini-Product Switcher */}
      <AnimatePresence>
        {isActive && (
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            className="absolute right-12 bottom-24 z-40 flex flex-col items-start gap-2"
          >
            {theme.products.map((p, idx) => (
              <button
                key={p.id}
                onClick={(e) => { e.stopPropagation(); setActiveProductIndex(idx); }}
                className={`group relative px-2 py-1 transition-all duration-300 ${
                  activeProductIndex === idx 
                  ? 'opacity-100' 
                  : 'opacity-30 hover:opacity-60'
                }`}
              >
                <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                  {p.name}
                </span>
                {activeProductIndex === idx && (
                  <motion.div 
                    layoutId={`switcher-indicator-${theme.id}`}
                    className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-4 bg-current rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProductSection;