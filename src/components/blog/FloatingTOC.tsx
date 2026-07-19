import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { List, X, Compass, ChevronRight } from 'lucide-react';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface FloatingTOCProps {
  toc: TocItem[];
  activeId: string;
}

export default function FloatingTOC({ toc, activeId }: FloatingTOCProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showFloating, setShowFloating] = useState(false);

  // Show the floating elements only after scrolling past the header
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition > 400) {
        setShowFloating(true);
      } else {
        setShowFloating(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (toc.length === 0) return null;

  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Offsets for sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Update browser hash state cleanly
      window.history.pushState(null, '', `#${id}`);
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* 1. Large Screen Left Margin Floating TOC */}
      <AnimatePresence>
        {showFloating && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-36 left-4 xl:left-[calc(50%-680px)] w-56 hidden xl:block z-40"
          >
            <div className="bg-background/80 backdrop-blur-md border border-primary/10 p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-2 border-b border-primary pb-3 mb-4">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">
                  Navigation Guide
                </h3>
              </div>
              <nav className="space-y-1 relative pl-2 border-l border-primary/5 max-h-[60vh] overflow-y-auto custom-scrollbar">
                {toc.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleScrollTo(e, item.id)}
                      className={`group flex items-baseline gap-1.5 py-1 text-xs transition-all duration-300 ${
                        isActive 
                          ? 'text-primary font-bold translate-x-1' 
                          : 'text-muted-foreground hover:text-primary'
                      } ${item.level === 3 ? 'pl-3' : ''}`}
                    >
                      {item.level === 2 ? (
                        <span className={`w-1 h-2 shrink-0 self-center transition-all duration-300 ${
                          isActive ? 'bg-primary' : 'bg-transparent group-hover:bg-primary/25'
                        }`} />
                      ) : (
                        <span className={`text-[8px] font-bold opacity-30 ${
                          isActive ? 'text-primary opacity-100 font-black' : ''
                        }`}>↳</span>
                      )}
                      <span className="line-clamp-2 leading-tight">{item.text}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Floating Action Button (FAB) + Drawer for Mobile & Small Screens */}
      <div className="fixed bottom-6 right-6 z-50 xl:hidden">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-center w-12 h-12 bg-primary text-background shadow-2xl border border-primary/20 hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          id="floating-toc-toggle"
          aria-label="Toggle Table of Contents"
        >
          {isOpen ? <X className="w-5 h-5" /> : <List className="w-5 h-5" />}
        </motion.button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-45 xl:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-80 max-w-full bg-background border-l border-primary/10 shadow-2xl p-6 z-50 xl:hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-primary pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-primary animate-spin-slow" />
                    <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">
                      Article Directory
                    </h3>
                  </div>
                  <button 
                    onClick={() => setIsOpen(false)} 
                    className="p-1 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="space-y-2 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                  {toc.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => handleScrollTo(e, item.id)}
                        className={`group flex items-baseline gap-2 py-2 px-3 text-xs transition-all duration-300 border border-transparent ${
                          isActive 
                            ? 'bg-primary/5 text-primary font-bold border-l-2 border-l-primary' 
                            : 'text-muted-foreground hover:bg-muted/30 hover:text-primary'
                        } ${item.level === 3 ? 'pl-6' : ''}`}
                      >
                        {item.level === 2 ? (
                          <ChevronRight className={`w-3.5 h-3.5 shrink-0 self-center transition-transform ${
                            isActive ? 'rotate-90 text-primary' : 'text-muted-foreground/30 group-hover:translate-x-0.5'
                          }`} />
                        ) : (
                          <span className="text-[10px] opacity-40 font-bold">↳</span>
                        )}
                        <span className="leading-tight">{item.text}</span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-primary/5 text-[9px] font-black uppercase tracking-widest text-muted-foreground italic text-center">
                E-Legal Advisor • Editorial Dispatch
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
