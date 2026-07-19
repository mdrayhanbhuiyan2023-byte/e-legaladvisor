import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Rocket, FileText, Settings, Sparkles, BarChart3, Layers, LogOut, Moon, Sun, Globe } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { motion } from 'motion/react';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/hooks/useAuth';
import { Outlet, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function AdminLayout() {
  const { user, isAdmin, loading } = useAuth();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => setMounted(true), []);

  if (loading) return <div className="h-screen w-screen flex items-center justify-center">Loading Admin Panel...</div>;

  if (!user || !isAdmin) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', icon: BarChart3, path: '/admin' },
    { name: 'Manage Posts', icon: FileText, path: '/admin/posts' },
    { name: 'AI Blog Generator', icon: Sparkles, path: '/admin/ai-generator' },
    { name: 'Categories', icon: Layers, path: '/admin/categories' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <div className="flex flex-col h-screen bg-[#f0f0f1] overflow-hidden font-sans text-[#2c3338]">
      {/* Top Admin Bar (wpadminbar) */}
      <header className="h-11 bg-[#1d2327] text-[#f0f0f1] flex items-center justify-between px-4 text-xs select-none shrink-0 border-b border-black/30 z-50">
        <div className="flex items-center gap-5">
          {/* WordPress W Icon Logo */}
          <Link to="/" className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12.158 12.786l-2.698 7.84h-.051l-2.672-7.84zm2.254-6.525c0-.687-.216-1.182-.546-1.55-.419-.482-.965-.89-1.841-1.282A7.16 7.16 0 0012 3a6.83 6.83 0 00-4.14 1.346c.394.038.762.064 1.054.064 1.016 0 2.527-.406 2.527-.406s-.47.114-.737.19a3.84 3.84 0 00-1.854 1.41c-.495.66-.546 1.486-.546 2.057 0 .864.444 1.638.762 2.375L6.155 18.23l-3.327-9.93c-.152-.445-.254-.787-.254-1.118 0-.85.66-1.46 1.625-1.575a7.92 7.92 0 00-1.2 5.371l4.571 13.627A8.003 8.003 0 0020 12c0-2.311-.902-4.42-2.375-6.004-.152.025-.33.051-.482.051-1.016 0-2.184-.52-2.184-.52s.38.114.61.165a2.53 2.53 0 011.663 1.257c.419.648.33 1.435.33 2.222 0 .61-.178 1.257-.356 1.79l-2.616 7.738-1.587-4.66.901-2.794c.33-.94.61-1.638.61-2.222zm4.33 2.146l-2.261 6.577.013.013L19.4 6.74c.483.927.711 1.956.711 3.01a7.89 7.89 0 01-.127 1.156zM12 0a12 12 0 1012 12A12.013 12.013 0 0012 0z"/>
            </svg>
          </Link>

          <Link to="/" className="flex items-center gap-1.5 hover:text-[#72aee6] transition-colors py-2 font-semibold">
            <Globe className="w-3.5 h-3.5" />
            <span>Visit E-Legal Advisor</span>
          </Link>

          <div className="hidden md:flex items-center gap-1.5 hover:text-[#72aee6] cursor-pointer py-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">Live Server</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-slate-300">Howdy, <strong className="text-white font-semibold">{user.email?.split('@')[0]}</strong></span>
            <div className="w-6 h-6 bg-[#2271b1] rounded-full flex items-center justify-center text-white text-[11px] font-bold select-none border border-white/15">
              {user.email?.[0].toUpperCase()}
            </div>
          </div>
          <button 
            onClick={handleLogout} 
            className="text-slate-300 hover:text-red-400 text-xs flex items-center gap-1.5 cursor-pointer bg-transparent border-none py-2"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </header>

      {/* Main Container: Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* WordPress Left Navigation Sidebar */}
        <aside className="w-60 bg-[#1d2327] flex flex-col shrink-0 select-none z-40 border-r border-black/20">
          <div className="py-2.5 px-4 bg-[#101416] border-b border-white/5 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#72aee6]">wp-admin connection</span>
          </div>

          <nav className="flex-grow py-2 space-y-[2px]">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
              return (
                <Link 
                  key={item.name} 
                  to={item.path}
                  className={`flex items-center gap-3 px-5 py-3 text-[13px] font-medium transition-all duration-150 ${
                    isActive 
                    ? 'bg-[#101416] text-[#72aee6] border-l-4 border-[#2271b1] font-semibold' 
                    : 'text-[#fbfaf8] hover:bg-[#2c3338] hover:text-[#72aee6]'
                  }`}
                >
                  <item.icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#72aee6]' : 'text-slate-400'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Sidebar Footer Info */}
          <div className="p-4 mt-auto bg-[#101416] border-t border-white/5">
            <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">WordPress Version</p>
            <p className="text-xs text-slate-400 font-mono mt-0.5">6.5.2 • Active Theme</p>
          </div>
        </aside>

        {/* Dynamic WordPress Content Area */}
        <main className="flex-grow overflow-auto bg-[#f0f0f1] p-6 md:p-8 flex flex-col relative">
          {/* Quick Breadcrumb/Header */}
          <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-light text-[#1d2327] leading-none flex items-center gap-2">
                {navItems.find(item => item.path === location.pathname || (item.path !== '/admin' && location.pathname.startsWith(item.path)))?.name || 'Dashboard'}
              </h1>
              <p className="text-xs text-slate-500 mt-1.5 font-serif italic">
                Manage your portfolios, automate content generation, and oversee critical regulatory briefings.
              </p>
            </div>

            {/* Quick Actions Bar */}
            <div className="flex items-center gap-3">
              <Link to="/admin/posts" className="bg-white hover:bg-slate-50 text-[#2271b1] border border-[#ccd0d4] hover:border-[#969696] shadow-sm px-3.5 py-1.5 rounded text-xs font-semibold transition-all">
                All Posts
              </Link>
              <Link to="/admin/ai-generator" className="bg-[#2271b1] hover:bg-[#135e96] text-white shadow-sm px-3.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-all">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Write with Gemini</span>
              </Link>
            </div>
          </div>

          {/* Main Inner Content */}
          <div className="flex-grow">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
