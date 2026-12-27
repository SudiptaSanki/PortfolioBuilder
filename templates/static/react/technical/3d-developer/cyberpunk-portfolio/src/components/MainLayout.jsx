import React from 'react';
import CommandCenter from './CommandCenter';
import ProjectHub from './ProjectHub';
import SignalSidePanel from './SignalSidePanel';
import AlienGuide from './AlienGuide';

const MainLayout = ({ currentView, navigateTo, onBack }) => {
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#020204', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header className="px-3 py-2 md:px-8 md:py-3 border-b border-white/10 bg-black/60 backdrop-blur-md flex flex-nowrap overflow-x-auto no-scrollbar items-center gap-4 shrink-0 z-50">
            {/* Back to Nexus */}
            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center gap-1 font-mono text-[9px] md:text-[10px] text-gray-500 hover:text-[#00F0FF] bg-[rgba(0,240,255,0.04)] hover:bg-[rgba(0,240,255,0.1)] border border-[rgba(0,240,255,0.15)] hover:border-[rgba(0,240,255,0.4)] px-2 py-1 md:px-3 cursor-pointer rounded transition-all tracking-wider shrink-0"
                title="Return to Neural Nexus"
              >
                <span className="material-symbols-outlined text-xs">arrow_back</span>
                <span className="hidden sm:inline">NEXUS</span>
              </button>
            )}

            {/* Brand */}
            <div className="flex items-center gap-2 md:gap-4 shrink-0 mr-auto">
                <span className="material-symbols-outlined text-primary text-xl md:text-3xl drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]">hub</span>
                <span className="font-display text-primary text-xs md:text-sm font-bold tracking-widest drop-shadow-[0_0_10px_rgba(0,240,255,0.5)] whitespace-nowrap">
                    CYBER_PORTFOLIO
                </span>
            </div>

            {/* Navigation */}
            <nav className="flex items-center gap-2 md:gap-8 overflow-x-auto no-scrollbar shrink-0">
                {[
                    { id: 'home', label: '[01_COMMAND]', short: '[01]' },
                    { id: 'projects', label: '[02_PROJECTS]', short: '[02]' },
                    { id: 'contact', label: '[03_CONTACT]', short: '[03]' },
                ].map(({ id, label, short }) => (
                    <button
                        key={id}
                        onClick={() => navigateTo(id)}
                        className={`font-mono text-[10px] md:text-[11px] tracking-widest px-1 py-1 md:px-2 bg-transparent border-none cursor-pointer transition-all duration-200 border-b ${
                            currentView === id 
                                ? 'text-primary border-primary drop-shadow-[0_0_8px_#00F0FF]' 
                                : 'text-gray-500 border-transparent hover:text-gray-300'
                        }`}
                    >
                        <span className="hidden sm:inline">{label}</span>
                        <span className="inline sm:hidden">{short}</span>
                    </button>
                ))}
            </nav>
        </header>

        {/* Main Content Area */}
        <main style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', width: '100%' }}>
            {currentView === 'home' && <CommandCenter navigateTo={navigateTo} />}
            {currentView === 'projects' && <ProjectHub />}
            {currentView === 'contact' && (
                <div style={{ display: 'flex', height: '100%', width: '100%' }}>
                    <div style={{ flex: 1, borderRight: '1px solid rgba(255,255,255,0.08)', opacity: 0.3 }} className="hidden md:block">
                        <CommandCenter navigateTo={navigateTo} />
                    </div>
                    <div style={{ width: '100%', maxWidth: 420, height: '100%' }}>
                        <SignalSidePanel navigateTo={navigateTo} />
                    </div>
                </div>
            )}
        </main>

        {/* FloatingDock removed as per user request */}
        
        {/* Alien Tour Guide Overlay */}
        <AlienGuide currentView={currentView} navigateTo={navigateTo} />
    </div>
  );
};

export default MainLayout;
