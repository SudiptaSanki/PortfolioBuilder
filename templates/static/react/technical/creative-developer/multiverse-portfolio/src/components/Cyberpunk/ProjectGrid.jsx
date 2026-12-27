import React, { useState } from 'react';
import projects from '../../data/projects';

const ProjectGrid = () => {
    const activeProjects = projects.filter(p => !p.isFake);
    const [hoveredProject, setHoveredProject] = useState(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        setMousePos({ x: e.clientX, y: e.clientY });
    };

    return (
        <div className="p-6 md:p-12 overflow-y-auto h-full w-full pb-32">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-6 md:mb-8 text-glow">DATA_ARCHIVE</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {activeProjects.map((project) => (
                    <div 
                        key={project.id} 
                        className="bg-black/40 border border-primary/30 rounded backdrop-blur p-6 hover:bg-black/60 transition-colors group box-glow relative cursor-pointer"
                        onMouseEnter={() => setHoveredProject(project.id)}
                        onMouseLeave={() => setHoveredProject(null)}
                        onMouseMove={handleMouseMove}
                        onClick={() => window.open(project.link, '_blank')}
                    >
                        <div className="flex justify-between items-start mb-4 relative z-20">
                            <div>
                                <h3 className="text-xl font-display font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-xs font-mono text-gray-500 mt-1 uppercase">{project.subtitle}</p>
                            </div>
                            <span className={`text-[10px] font-mono px-2 py-1 rounded border border-current ${project.statusColor}`}>
                                {project.status}
                            </span>
                        </div>
                        
                        <p className="text-sm font-mono text-gray-400 mb-6 h-20 overflow-hidden line-clamp-4 relative z-20 pointer-events-none">
                            {project.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-2 mb-6 relative z-20 pointer-events-none">
                            {project.tags.map(tag => (
                                <span key={tag} className="text-[10px] font-mono bg-primary/10 text-primary px-2 py-1 rounded">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        
                        <div className="mt-auto relative z-20">
                            <div className="inline-flex items-center gap-2 text-sm font-mono text-white bg-primary/20 hover:bg-primary border border-primary/50 px-4 py-2 rounded transition-colors group-hover:text-black w-full justify-center pointer-events-none">
                                INITIATE_LINK
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Floating Live Preview Tooltip (Sci-Fi Theme) */}
            {hoveredProject && typeof window !== 'undefined' && (
                <div 
                    className="fixed z-50 pointer-events-none rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,240,255,0.3)] border border-primary/50 bg-black/90 backdrop-blur-md hidden md:block"
                    style={{ 
                        left: Math.min(mousePos.x + 20, window.innerWidth - 420), 
                        top: Math.min(mousePos.y + 20, window.innerHeight - 270),
                        width: '400px',
                        height: '250px',
                        transition: 'opacity 0.2s',
                        animation: 'fadeIn 0.2s ease-out',
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    {/* Header bar */}
                    <div className="p-2 bg-black/80 backdrop-blur border-b border-primary/50 z-20 flex justify-between items-center flex-shrink-0">
                        <span className="text-[10px] font-mono text-primary flex items-center gap-2 tracking-widest uppercase">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_5px_#22c55e]"></span>
                            NEURAL_UPLINK_ESTABLISHED
                        </span>
                    </div>
                    {/* iframe scaled from 1280x800 → 400x218 (scale 0.3125) */}
                    <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: 'rgba(0,0,0,0.5)' }}>
                        <iframe 
                            src={activeProjects.find(p => p.id === hoveredProject)?.link} 
                            title="Preview"
                            style={{ 
                                position: 'absolute', top: 0, left: 0,
                                width: '1280px', height: '800px',
                                border: 'none', opacity: 0.85, pointerEvents: 'none',
                                transform: 'scale(0.3125)', transformOrigin: '0 0'
                            }}
                            sandbox="allow-same-origin allow-scripts"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectGrid;
