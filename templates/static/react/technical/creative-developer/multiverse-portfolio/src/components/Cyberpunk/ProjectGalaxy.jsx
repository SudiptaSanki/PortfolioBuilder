import React, { useRef, useState, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Image, Html, Float, Sparkles, Billboard, Line } from '@react-three/drei';
import * as THREE from 'three';
import projects from '../../data/projects';
// --- Utility: Random Range ---
const randomRange = (min, max) => Math.random() * (max - min) + min;
// --- Utility: Resolve Colors for Three.js ---
const resolveStatusColor = (statusClass) => {
    if (!statusClass) return "#00F0FF"; // Default/Idle
    if (statusClass.includes('text-primary')) return "#00F0FF";
    if (statusClass.includes('green')) return "#4ade80";
    if (statusClass.includes('yellow')) return "#eab308";
    if (statusClass.includes('gray')) return "#9ca3af";
    if (statusClass.includes('red')) return "#ef4444";
    return "#00F0FF"; 
};
// --- Component: Star (The Sun of a System) ---
const Star = ({ color, size, intensity, name, distanceLabel }) => {
    const starRef = useRef();
    
    // Pulse animation
    useFrame((state) => {
        if (starRef.current) {
            const t = state.clock.getElapsedTime();
            const scale = 1 + Math.sin(t * 1.5) * 0.02; 
            starRef.current.scale.set(scale, scale, scale);
        }
    });
    return (
        <group ref={starRef}>
            {/* Core (Bright) */}
            <mesh>
                <sphereGeometry args={[size, 32, 32]} />
                <meshBasicMaterial color={color} />
            </mesh>
            
            {/* Inner Glow (Atmosphere) */}
            <mesh scale={[1.2, 1.2, 1.2]}>
                <sphereGeometry args={[size, 32, 32]} />
                <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.BackSide} />
            </mesh>
            {/* Outer Corona (Glow) */}
            <mesh scale={[2, 2, 2]}>
                <sphereGeometry args={[size, 32, 32]} />
                <meshBasicMaterial color={color} transparent opacity={0.1} side={THREE.BackSide} />
            </mesh>
            
            {/* Light Source */}
            <pointLight 
                intensity={intensity} 
                distance={size * 40} 
                decay={2} 
                color={color} 
                castShadow 
                shadow-mapSize={[1024, 1024]}
            />
            
            {/* Star Label */}
            <Html position={[0, size + 3, 0]} center zIndexRange={[100, 0]} style={{ pointerEvents: 'none' }}>
                <div className="flex flex-col items-center group">
                    <div className="text-white font-display font-bold text-sm tracking-[0.2em] opacity-90 whitespace-nowrap drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] border-b border-white/30 pb-1 mb-1">
                        {name}
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                         <div className="text-[10px] font-mono text-gray-400 tracking-widest uppercase flex items-center gap-2">
                            <span>SECTOR_0{Math.floor(size)}</span>
                            <span className="w-1 h-1 rounded-full bg-primary animate-pulse"></span>
                            <span>DIST: {distanceLabel} LY</span>
                        </div>
                        <div className="text-[8px] text-primary/60 font-mono animate-pulse tracking-tight">
                            SCANNING_TRAJECTORY...
                        </div>
                    </div>
                </div>
            </Html>
        </group>
    );
};
// --- Component: Orbit Path ---
const OrbitPath = ({ radius, color }) => {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.02, radius + 0.02, 128]} />
      <meshBasicMaterial color={color} opacity={0.15} transparent side={THREE.DoubleSide} />
    </mesh>
  );
};
// --- Component: Project Planet ---
const ProjectPlanet = ({ project, distance, angle, speed, color, onClick }) => {
    const meshRef = useRef();
    const orbitRef = useRef();
    const [hovered, setHovered] = useState(false);
    
    // Animate orbiting the star + local rotation
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        // Orbit around parent (0,0,0) which is the local Sun
        if (orbitRef.current) {
             orbitRef.current.rotation.y = t * speed + angle;
        }
        // Local Spin
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.005;
        }
    });
    return (
        <group ref={orbitRef}>
            <group position={[distance, 0, 0]}>
                 
                 {/* VISUAL CONNECTION LINE (The "Net") */}
                 <Line 
                    points={[[0, 0, 0], [-distance, 0, 0]]} 
                    color={color} 
                    opacity={0.15} 
                    transparent 
                    lineWidth={1} 
                    dashed={false}
                 />
                 {/* Floating Motion */}
                 <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                    <group 
                        ref={meshRef}
                        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
                        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'grab'; }}
                        onClick={(e) => { e.stopPropagation(); onClick(project); }}
                    >
                        {/* Planet Surface */}
                        <mesh castShadow receiveShadow>
                            <sphereGeometry args={[1.2, 32, 32]} />
                            <meshStandardMaterial 
                                color={hovered ? "#ffffff" : "#1e1e24"}
                                roughness={0.7}
                                metalness={0.4}
                                emissive={resolveStatusColor(project.statusColor)}
                                emissiveIntensity={hovered ? 0.3 : 0.05}
                            />
                        </mesh>
                        {/* Connection Node */}
                        <mesh position={[-1.2, 0, 0]}>
                            <boxGeometry args={[0.2, 0.2, 0.2]} />
                            <meshBasicMaterial color={color} />
                        </mesh>
                        {/* Holographic Billboard */}
                        {project.image && !project.image.includes('transparenttextures') && !project.isFake && (
                            <Billboard follow={true} position={[0, 1.8, 0]}>
                                 <Image 
                                    url={project.image} 
                                    scale={[2.2, 1.4, 1]} 
                                    transparent 
                                    opacity={hovered ? 1 : 0.7}
                                    radius={0.1}
                                />
                            </Billboard>
                        )}
                        
                        {/* Info Label */}
                        <Html position={[0, -2.0, 0]} center zIndexRange={[100, 0]} style={{ pointerEvents: 'none', width: '200px' }}>
                            <div className={`flex flex-col items-center transition-all duration-300 ${hovered ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 -translate-y-4'}`}>
                                <div className="px-3 py-2 bg-black/80 backdrop-blur border border-primary/50 text-white font-display rounded shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                                    <div className="text-xs font-bold tracking-wider mb-0.5 text-center">{project.title}</div>
                                    <div className="text-[9px] font-mono text-gray-400 text-center uppercase tracking-tight">{project.type}</div>
                                </div>
                                <div className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent"></div>
                            </div>
                        </Html>
                    </group>
                </Float>
            </group>
            
            {/* Orbit Path Ring */}
            <OrbitPath radius={distance} color={color} />
        </group>
    );
};
// --- Component: Solar System (Container for Star + Planets) ---
const SolarSystem = ({ position, sunColor, sunSize, sunIntensity, systemName, distanceLabel, projectsData, onProjectClick }) => {
    return (
        <group position={position}>
            {/* The Star */}
            <Star color={sunColor} size={sunSize} intensity={sunIntensity} name={systemName} distanceLabel={distanceLabel} />
            
            {/* The Planets */}
            {projectsData.map((proj, i) => (
                <ProjectPlanet 
                    key={`${systemName}-${i}`} 
                    project={proj} 
                    distance={sunSize + 5 + (i * 4)} // Wider spacing
                    angle={i * (Math.PI / 1.5)} 
                    speed={randomRange(0.02, 0.06)} // Randomize speeds slightly
                    color={sunColor}
                    onClick={onProjectClick}
                />
            ))}
        </group>
    );
};
// --- Component: The Universe Scene ---
const UniverseScene = ({ onProjectClick }) => {
    const { gl } = useThree();
    // --- Data Categorization Logic ---
    const systems = useMemo(() => {
        // Real projects mapping
        const cognitive = projects.filter(p => p.tags.includes('ML') || p.tags.includes('Python') || p.id.includes('think'));
        const narrative = projects.filter(p => p.tags.includes('NLP') || p.title.includes('UNSPOKEN'));
        const creative = projects.filter(p => p.tags.includes('Design') || p.title.includes('BRAND') || p.id === 'core');
        // Fillers
        const createFillers = (baseList, count, prefix) => {
             const result = [...baseList];
             for(let i=0; i<count; i++) {
                 result.push({ 
                     id: `filler-${prefix}-${i}`, 
                     title: `${prefix}_NODE_V${i % 9}.0.${i}`, 
                     type: "SIGNAL_SOURCE", 
                     status: "IDLE",
                     isFake: true 
                });
             }
             return result;
        };
        return {
            cognitive: createFillers(cognitive, 4, 'COG'),
            narrative: createFillers(narrative, 5, 'NAR'),
            creative: createFillers(creative, 4, 'CRT'),
            quantum: createFillers([], 6, 'QTM'),   // New System
            stellar: createFillers([], 5, 'STR')    // New System
        };
    }, []);
    useEffect(() => {
        if (gl && gl.domElement) {
            gl.domElement.style.cursor = 'grab';
        }
    }, [gl]);
    return (
        <>
            {/* Background */}
            <Stars radius={400} depth={100} count={15000} factor={8} saturation={0.5} fade speed={0.4} />
            <Sparkles count={1200} scale={600} size={15} speed={0.2} opacity={0.2} color="#ffffff" />
            
            {/* SYSTEM 1: COGNITIVE CLUSTER (Central) */}
            <SolarSystem 
                position={[0, 0, 0]} 
                sunColor="#FFD700" 
                sunSize={4} 
                sunIntensity={4} 
                systemName="COGNITIVE CLUSTER"
                distanceLabel="0"
                projectsData={systems.cognitive}
                onProjectClick={onProjectClick}
            />
            {/* SYSTEM 2: NARRATIVE NEBULA (Far Right-Up) */}
            <SolarSystem 
                position={[120, 40, -80]} 
                sunColor="#8B5CF6" 
                sunSize={3} 
                sunIntensity={3} 
                systemName="NARRATIVE NEBULA"
                distanceLabel="420"
                projectsData={systems.narrative}
                onProjectClick={onProjectClick}
            />
            {/* SYSTEM 3: CREATIVE COSMOS (Far Left-Down) */}
            <SolarSystem 
                position={[-110, -50, -60]} 
                sunColor="#00F0FF" 
                sunSize={3.5} 
                sunIntensity={3.5} 
                systemName="CREATIVE COSMOS"
                distanceLabel="380"
                projectsData={systems.creative}
                onProjectClick={onProjectClick}
            />
            {/* SYSTEM 4: QUANTUM GATEWAY (New: Top Left, Green) */}
            <SolarSystem 
                position={[-90, 80, 50]} 
                sunColor="#10B981" // Emerald Green
                sunSize={2.8} 
                sunIntensity={3} 
                systemName="QUANTUM GATEWAY"
                distanceLabel="650"
                projectsData={systems.quantum}
                onProjectClick={onProjectClick}
            />
            {/* SYSTEM 5: STELLAR FORGE (New: Bottom Right, Blue/White) */}
            <SolarSystem 
                position={[100, -70, 90]} 
                sunColor="#3B82F6" // Royal Blue
                sunSize={3.2} 
                sunIntensity={3.2} 
                systemName="STELLAR FORGE"
                distanceLabel="890"
                projectsData={systems.stellar}
                onProjectClick={onProjectClick}
            />
            <ambientLight intensity={0.02} /> 
        </>
    );
};
// --- Loader ---
const Loader = () => (
    <Html center>
        <div className="flex flex-col items-center gap-3 p-6 border rounded-lg bg-black/80 border-primary/20 backdrop-blur-md">
            <div className="w-12 h-12 border-4 rounded-full border-primary/30 border-t-primary animate-spin"></div>
            <div className="text-sm font-bold tracking-widest text-primary font-display animate-pulse">WARPING...</div>
            <div className="text-[10px] font-mono text-gray-400">LOADING SECTOR DATA</div>
        </div>
    </Html>
);
// --- Info Modal Component ---
const GalaxyInfoModal = ({ onClose }) => (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
        <div className="relative w-full max-w-4xl bg-[#0a0a0c] border border-primary/30 rounded-lg shadow-[0_0_50px_rgba(0,240,255,0.2)] overflow-hidden max-h-[80vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0a0a0c]/95 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <span className="text-2xl material-symbols-outlined text-primary">public</span>
                    <h3 className="text-xl font-bold tracking-widest text-white font-display">
                        UNIVERSE_DATA_LOG
                    </h3>
                </div>
                <button 
                    onClick={onClose}
                    className="flex items-center justify-center w-8 h-8 transition-colors rounded-full group hover:bg-white/10"
                >
                    <span className="text-gray-400 transition-colors material-symbols-outlined group-hover:text-white">close</span>
                </button>
            </div>
            <div className="grid grid-cols-1 gap-8 p-6 md:grid-cols-2">
                {/* Section: Systems */}
                <div className="space-y-4">
                    <h4 className="pb-2 font-mono text-xs tracking-widest border-b text-primary border-primary/20">
                        // DETECTED_STAR_SYSTEMS
                    </h4>
                    
                    <div className="space-y-3">
                        <div className="flex items-start gap-3 p-2 transition-colors rounded hover:bg-white/5">
                            <div className="w-3 h-3 rounded-full bg-[#FFD700] shadow-[0_0_8px_#FFD700] mt-1 shrink-0"></div>
                            <div>
                                <div className="text-sm font-bold text-white font-display">COGNITIVE CLUSTER (0 LY)</div>
                                <p className="text-gray-400 text-[10px] font-mono mt-0.5">Core logic & ML node.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-2 transition-colors rounded hover:bg-white/5">
                            <div className="w-3 h-3 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6] mt-1 shrink-0"></div>
                            <div>
                                <div className="text-sm font-bold text-white font-display">NARRATIVE NEBULA (420 LY)</div>
                                <p className="text-gray-400 text-[10px] font-mono mt-0.5">Story & Literature storage.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-2 transition-colors rounded hover:bg-white/5">
                            <div className="w-3 h-3 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF] mt-1 shrink-0"></div>
                            <div>
                                <div className="text-sm font-bold text-white font-display">CREATIVE COSMOS (380 LY)</div>
                                <p className="text-gray-400 text-[10px] font-mono mt-0.5">Design & Branding interface.</p>
                            </div>
                        </div>
                        
                        <div className="flex items-start gap-3 p-2 transition-colors rounded hover:bg-white/5">
                            <div className="w-3 h-3 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981] mt-1 shrink-0"></div>
                            <div>
                                <div className="text-sm font-bold text-white font-display">QUANTUM GATEWAY (650 LY)</div>
                                <p className="text-gray-400 text-[10px] font-mono mt-0.5">Experimental Backend & API Networks.</p>
                            </div>
                        </div>
                         <div className="flex items-start gap-3 p-2 transition-colors rounded hover:bg-white/5">
                            <div className="w-3 h-3 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6] mt-1 shrink-0"></div>
                            <div>
                                <div className="text-sm font-bold text-white font-display">STELLAR FORGE (890 LY)</div>
                                <p className="text-gray-400 text-[10px] font-mono mt-0.5">DevOps & Tooling Systems.</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Section: Navigation */}
                <div className="space-y-4">
                    <h4 className="pb-2 font-mono text-xs tracking-widest border-b text-primary border-primary/20">
                        // FLIGHT_CONTROLS
                    </h4>
                    
                    <div className="space-y-2 font-mono text-xs text-gray-300">
                        <div className="flex items-center gap-3 p-3 border rounded bg-white/5 border-white/5">
                            <span className="text-sm material-symbols-outlined text-primary">drag_pan</span>
                            <span>RIGHT_CLICK + DRAG</span>
                            <span className="ml-auto text-gray-500 text-[9px] uppercase">TRAVEL (PAN)</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 border rounded bg-white/5 border-white/5">
                            <span className="text-sm material-symbols-outlined text-primary">3d_rotation</span>
                            <span>LEFT_CLICK + DRAG</span>
                            <span className="ml-auto text-gray-500 text-[9px] uppercase">ORBIT (ROTATE)</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 border rounded bg-white/5 border-white/5">
                            <span className="text-sm material-symbols-outlined text-primary">zoom_in</span>
                            <span>SCROLL WHEEL</span>
                            <span className="ml-auto text-gray-500 text-[9px] uppercase">WARP (ZOOM)</span>
                        </div>
                    </div>
                     <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded text-[10px] text-primary/80 font-mono leading-relaxed">
                        <span className="mr-1 font-bold text-primary">NOTE:</span>
                        Planets are linked to their stars via gravitational-mesh lines. Follow the lines to discover related projects in each sector.
                    </div>
                </div>
            </div>
            
            <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        </div>
    </div>
);
// --- Error Boundary ---
class ErrorBoundary extends React.Component {
    constructor(props) {
      super(props);
      this.state = { hasError: false };
    }
    static getDerivedStateFromError(error) { return { hasError: true }; }
    componentDidCatch(error, errorInfo) { console.error("Universe Error:", error, errorInfo); }
    render() {
      if (this.state.hasError) {
        return (
          <Html center>
             <div className="p-4 font-mono text-xs text-red-500 border border-red-500 rounded bg-black/90 backdrop-blur">
                NAV_FAILURE: RENDER_CRASH
             </div>
          </Html>
        );
      }
      return this.props.children;
    }
}
const ProjectGalaxy = () => {
    const handleProjectClick = (project) => {
        if (project.link) window.open(project.link, '_blank');
    };
    const [showInfo, setShowInfo] = useState(false);
    return (
        <div className="w-full h-full relative bg-[#020204]">
            <Canvas camera={{ position: [0, 50, 100], fov: 60 }} shadows dpr={[1, 2]}>
                <fog attach="fog" args={['#020204', 100, 600]} />
                <ErrorBoundary>
                    <Suspense fallback={<Loader />}>
                        <UniverseScene onProjectClick={handleProjectClick} />
                        
                        <OrbitControls 
                            enablePan={true}
                            enableZoom={true} 
                            enableRotate={true}
                            minDistance={10}
                            maxDistance={500} // Increased for larger universe
                            zoomSpeed={1}
                            panSpeed={1} 
                            rotateSpeed={0.5}
                            mouseButtons={{
                                LEFT: THREE.MOUSE.ROTATE,
                                MIDDLE: THREE.MOUSE.DOLLY,
                                RIGHT: THREE.MOUSE.PAN
                            }}
                        />
                    </Suspense>
                </ErrorBoundary>
            </Canvas>
            
            {/* --- HUD: Top Left --- */}
             <div className="absolute z-10 pointer-events-none select-none top-6 left-8">
                 <div className="flex items-center gap-3 mb-2">
                    <span className="text-3xl material-symbols-outlined text-primary animate-spin-slow">public</span>
                    <h2 className="text-3xl font-display font-bold text-white tracking-widest drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]">
                        GALAXY_MAP
                    </h2>
                 </div>
                 <div className="w-48 h-px mb-2 bg-gradient-to-r from-primary to-transparent"></div>
                <div className="flex flex-col gap-1 text-primary/70 font-mono text-[10px] tracking-wider uppercase">
                    <span>// SECTORS_ONLINE: 5</span>
                    <span>// CONNECTIVITY: MESH_NET_ACTIVE</span>
                </div>
            </div>
            {/* --- Info Toggle Button (Bottom Right) --- */}
            <div className="absolute z-20 bottom-12 right-12">
                <button
                    onClick={() => setShowInfo(true)}
                    className="relative group flex items-center justify-center w-12 h-12 rounded-full bg-black/40 border border-primary/50 backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:bg-primary/20 hover:border-primary hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all duration-300 animate-pulse-slow"
                    title="View System Detail"
                >
                     <span className="material-symbols-outlined text-primary text-2xl drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]">info</span>
                     
                     {/* Ripples */}
                     <div className="absolute inset-0 border rounded-full border-primary/30 animate-ping opacity-20"></div>
                </button>
            </div>
            {/* --- Information Modal --- */}
            {showInfo && <GalaxyInfoModal onClose={() => setShowInfo(false)} />}
        </div>
    );
};
export default ProjectGalaxy;
