
import React from 'react';
import { Github, Linkedin } from 'lucide-react';

const DeveloperInfo: React.FC = () => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full shadow-2xl transition-all hover:bg-white/20">
      <span className="text-white/60 text-xs font-medium uppercase tracking-widest hidden sm:inline">Developer</span>
      <a 
        href="https://github.com/BandoArch" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-white hover:text-white/80 transition-colors flex items-center gap-2 group"
      >
        <Github size={18} className="group-hover:scale-110 transition-transform" />
        <span className="text-sm font-medium">GitHub</span>
      </a>
      <div className="w-px h-4 bg-white/20" />
      <a 
        href="https://www.linkedin.com/in/bandoarch/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-white hover:text-white/80 transition-colors flex items-center gap-2 group"
      >
        <Linkedin size={18} className="group-hover:scale-110 transition-transform" />
        <span className="text-sm font-medium">LinkedIn</span>
      </a>
    </div>
  );
};

export default DeveloperInfo;
