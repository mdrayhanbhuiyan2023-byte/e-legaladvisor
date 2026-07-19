import React from 'react';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  toc: TocItem[];
  activeId: string;
}

export default function TableOfContents({ toc, activeId }: TableOfContentsProps) {
  if (toc.length === 0) return null;

  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 120; // Offsets for headers & reading progress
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
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 border-b border-primary pb-3">
        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">
          Article Directory
        </h3>
      </div>
      <nav className="space-y-1 relative pl-3 border-l border-primary/10">
        {toc.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleScrollTo(e, item.id)}
              className={`group flex items-baseline gap-2 py-1.5 text-xs transition-all duration-300 ${
                isActive 
                  ? 'text-primary font-bold translate-x-1' 
                  : 'text-muted-foreground hover:text-primary'
              } ${item.level === 3 ? 'pl-4' : ''}`}
            >
              {item.level === 2 ? (
                <span className={`w-1 h-3 shrink-0 self-center transition-all ${
                  isActive ? 'bg-primary' : 'bg-transparent group-hover:bg-primary/20'
                }`} />
              ) : (
                <span className={`text-[9px] font-bold opacity-30 ${
                  isActive ? 'text-primary opacity-100 font-black' : ''
                }`}>↳</span>
              )}
              <span className="line-clamp-2 leading-tight">{item.text}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
