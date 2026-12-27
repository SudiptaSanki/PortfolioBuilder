import React, { useState, Suspense, lazy } from 'react';

// Lazy-load the Globe ONLY when user wants to see it
const Globe = lazy(() => import('./Globe'));

const CommandCenter = ({ navigateTo }) => {
    const [showGlobe, setShowGlobe] = useState(false);

    const skills = [
        { title: "PROGRAMMING", desc: "Python, JavaScript, C++", icon: "code" },
        { title: "WEB_DEV", desc: "React, HTML5, CSS3, Modern UI", icon: "web" },
        { title: "PROBLEM_SOLVING", desc: "Analytical & Algorithmic Thinking", icon: "psychology" },
        { title: "BACKEND_TECH", desc: "Node.js, Database Management", icon: "dns" },
        { title: "CLOUD_&_TOOLS", desc: "Git, Firebase, Hosting", icon: "cloud" },
        { title: "AUTOMATION", desc: "Python & Shell Scripts", icon: "terminal" }
    ];

    return (
        <div className="relative flex h-full w-full overflow-hidden bg-[#020204]">

            {/* ---- CSS-ONLY Animated Background ---- */}
            <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden>
                {/* Grid lines */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'linear-gradient(rgba(0,240,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.04) 1px, transparent 1px)',
                    backgroundSize: '60px 60px'
                }} />
                {/* Vignette */}
                <div style={{
                    position: 'absolute', inset: 0,
                    background: 'radial-gradient(ellipse at center, transparent 40%, #020204 100%)'
                }} />
                {/* Scanlines */}
                <div style={{
                    position: 'absolute', inset: 0,
                    background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)',
                    pointerEvents: 'none'
                }} />
                {/* Glow orbs */}
                <div style={{ position: 'absolute', top: '20%', right: '15%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,240,255,0.06) 0%, transparent 70%)', filter: 'blur(20px)' }} />
                <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)', filter: 'blur(20px)' }} />
            </div>

            {/* ---- Main Content ---- */}
            <div className="relative z-10 flex flex-col lg:flex-row w-full h-full">

                {/* LEFT PANEL — Bio */}
                <div className="flex-1 p-8 lg:p-14 flex flex-col justify-center overflow-y-auto">

                    {/* Title */}
                    <div className="mb-2 font-mono text-xs text-primary/60 tracking-[0.3em] uppercase">
                        // SYSTEM_BOOT COMPLETE — AGENT PROFILE LOADED
                    </div>
                    <h1 className="text-4xl lg:text-6xl font-display font-black text-white mb-2 tracking-wider"
                        style={{ textShadow: '0 0 30px rgba(0,240,255,0.5)' }}>
                        DEVON
                    </h1>
                    <h2 className="text-lg lg:text-xl font-display text-primary mb-8 tracking-widest">
                        SYSTEM_ARCHITECT <span className="text-white/30">|</span> FULL-STACK DEV
                    </h2>

                    {/* Bio Card */}
                    <div className="mb-8 p-5 border border-primary/20 bg-black/50 backdrop-blur-sm"
                         style={{ boxShadow: '0 0 20px rgba(0,240,255,0.08), inset 0 0 20px rgba(0,240,255,0.02)' }}>
                        <div className="font-mono text-[11px] text-primary/50 mb-3 tracking-widest">// BIO_DATA</div>
                        <div className="flex flex-col gap-1 font-mono text-sm text-gray-400 mb-3">
                            <div><span className="text-primary">&gt;</span> <span className="text-white/60">LOCATION:</span> GLOBAL (REMOTE)</div>
                            <div><span className="text-primary">&gt;</span> <span className="text-white/60">STATUS:</span> <span className="text-green-400">READY_FOR_DIRECTIVES</span></div>
                            <div><span className="text-primary">&gt;</span> <span className="text-white/60">SPECIALIZATION:</span> EFFICIENT &amp; SCALABLE SOLUTIONS</div>
                        </div>
                        <p className="font-mono text-xs leading-relaxed text-gray-500">
                            I am a passionate and dedicated coder. With a strong foundation in programming, I specialize in creating efficient and scalable solutions. My journey in the tech world has been marked by continuous learning and innovation. I enjoy solving complex problems and building applications that make a difference.
                        </p>
                    </div>

                    {/* Skills Grid */}
                    <div className="mb-8">
                        <div className="font-mono text-[11px] text-primary/50 mb-3 tracking-widest">// CORE_CAPABILITIES</div>
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                            {skills.map((skill, i) => (
                                <div key={i}
                                     className="group p-3 border border-white/10 bg-black/30 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 cursor-default">
                                    <span className="material-symbols-outlined text-primary/60 text-sm group-hover:text-primary transition-colors mb-1 block">
                                        {skill.icon}
                                    </span>
                                    <div className="font-display text-white/80 text-[10px] tracking-wider mb-1">
                                        [{skill.title}]
                                    </div>
                                    <div className="font-mono text-gray-600 text-[9px] group-hover:text-gray-400 transition-colors">
                                        &gt; {skill.desc}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-4">
                        <button
                            onClick={() => navigateTo('projects')}
                            className="group flex items-center gap-2 px-6 py-3 font-display font-bold text-xs tracking-widest text-black bg-primary hover:bg-white transition-all duration-300"
                            style={{ boxShadow: '0 0 20px rgba(0,240,255,0.4)' }}>
                            <span className="material-symbols-outlined text-sm">rocket_launch</span>
                            VIEW_PROJECTS
                        </button>
                        <button
                            onClick={() => navigateTo('contact')}
                            className="group flex items-center gap-2 px-6 py-3 font-display font-bold text-xs tracking-widest text-primary border border-primary/50 hover:bg-primary/10 transition-all duration-300">
                            <span className="material-symbols-outlined text-sm">signal_cellular_alt</span>
                            OPEN_CHANNEL
                        </button>
                    </div>
                </div>

                {/* RIGHT PANEL — Globe / Stats */}
                <div className="hidden lg:flex flex-col w-[420px] border-l border-white/10 p-6 gap-4 shrink-0">

                    {/* Globe Toggle Panel */}
                    <div className="flex-1 border border-primary/20 bg-black/40 flex flex-col overflow-hidden"
                         style={{ boxShadow: 'inset 0 0 30px rgba(0,240,255,0.04)' }}>
                        <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
                            <span className="font-mono text-[10px] text-primary/60 tracking-widest">// SATELLITE_UPLINK</span>
                            <button
                                onClick={() => setShowGlobe(!showGlobe)}
                                className="font-mono text-[9px] text-primary border border-primary/30 px-2 py-0.5 hover:bg-primary/10 transition-colors">
                                {showGlobe ? '[ DISCONNECT ]' : '[ CONNECT ]'}
                            </button>
                        </div>
                        <div className="flex-1 flex items-center justify-center relative">
                            {showGlobe ? (
                                <Suspense fallback={
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                                        <span className="font-mono text-[10px] text-primary/60">LOADING_UPLINK...</span>
                                    </div>
                                }>
                                    <Globe />
                                </Suspense>
                            ) : (
                                <div className="flex flex-col items-center gap-4 text-center p-8">
                                    <div className="w-24 h-24 rounded-full border-2 border-primary/20 flex items-center justify-center"
                                         style={{ boxShadow: '0 0 30px rgba(0,240,255,0.1)' }}>
                                        <span className="material-symbols-outlined text-4xl text-primary/40">public</span>
                                    </div>
                                    <div className="font-mono text-xs text-gray-600">
                                        SATELLITE UPLINK <span className="text-red-500">■ OFFLINE</span>
                                        <br/><span className="text-[10px]">Click CONNECT to initialize</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Stats Panel */}
                    <div className="border border-primary/20 bg-black/40 p-4">
                        <div className="font-mono text-[10px] text-primary/50 tracking-widest mb-3">// SYSTEM_METRICS</div>
                        <div className="flex flex-col gap-2">
                            {[
                                { label: 'PROJECTS_DEPLOYED', value: '3+', color: '#00F0FF' },
                                { label: 'PLATFORMS', value: 'WEB / CLOUD', color: '#8B5CF6' },
                                { label: 'UPTIME', value: '99.9%', color: '#10B981' },
                                { label: 'THREAT_LEVEL', value: 'MINIMAL', color: '#F59E0B' },
                            ].map((stat, i) => (
                                <div key={i} className="flex items-center justify-between font-mono text-xs border-b border-white/5 pb-2">
                                    <span className="text-gray-600">{stat.label}</span>
                                    <span style={{ color: stat.color, textShadow: `0 0 8px ${stat.color}50` }}>
                                        {stat.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default CommandCenter;
