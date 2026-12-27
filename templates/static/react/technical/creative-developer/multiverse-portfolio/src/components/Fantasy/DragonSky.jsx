import React, { useRef, useMemo, useState, useCallback, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import {
  OrbitControls, Stars, Sparkles, Text, Billboard,
  Html, Float, Cloud
} from '@react-three/drei';
import * as THREE from 'three';
import projects from '../../data/projects';

// A simple ErrorBoundary to catch 3D crashes
class SceneErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  render() {
    if (this.state.hasError) {
      return (
        <Html center>
          <div style={{ background: 'red', color: 'white', padding: 20, width: 300 }}>
            <h3>3D Scene Error</h3>
            <p>{this.state.error?.message}</p>
          </div>
        </Html>
      );
    }
    return this.props.children;
  }
}


/* ─── Deterministic pseudo-random ─── */
const h = (n) => { let x = Math.sin(n + 1) * 43758.5453; return x - Math.floor(x); };

/* ─── FLOATING ISLAND GEOMETRY (procedural) ─── */
function IslandMesh({ color, size = 1 }) {
  const geo = useMemo(() => {
    const g = new THREE.CylinderGeometry(size, size * 0.6, size * 0.55, 7, 1);
    // warp verts for organic look
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      pos.setXYZ(i,
        x + (Math.sin(i * 1.7 + 3) * 0.12 * size),
        y + (Math.abs(y) < 0.01 ? Math.random() * 0.08 * size : 0),
        z + (Math.cos(i * 2.3 + 1) * 0.1 * size)
      );
    }
    g.computeVertexNormals();
    return g;
  }, [size]);

  return (
    <mesh geometry={geo} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.8} metalness={0.05} />
    </mesh>
  );
}

/* ─── CASTLE / BUILDING on top of island ─── */
function Building({ type, size = 1 }) {
  const colors = {
    tower: ['#5a5a5a', '#444444', '#7a7a7a'],
    dome: ['#6b6b6b', '#525252', '#8c8c8c'],
    keep: ['#4f4f4f', '#3b3b3b', '#696969'],
    pagoda: ['#5c5c5c', '#474747', '#737373'],
    default: ['#555555', '#404040', '#6e6e6e'],
  };
  const [base, mid, accent] = colors[type] ?? colors.default;

  if (type === 'tower') return (
    <group position={[0, size * 0.3, 0]}>
      <mesh position={[0, 0.25 * size, 0]}><cylinderGeometry args={[0.18 * size, 0.22 * size, 0.5 * size, 8]} /><meshStandardMaterial color={base} roughness={0.7} /></mesh>
      <mesh position={[0, 0.6 * size, 0]}><cylinderGeometry args={[0.15 * size, 0.18 * size, 0.35 * size, 8]} /><meshStandardMaterial color={mid} roughness={0.7} /></mesh>
      <mesh position={[0, 0.85 * size, 0]}><coneGeometry args={[0.19 * size, 0.32 * size, 8]} /><meshStandardMaterial color={accent} roughness={0.5} metalness={0.3} /></mesh>
      {/* battlements */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
        <mesh key={i} position={[Math.cos(i * Math.PI / 4) * 0.16 * size, 0.53 * size, Math.sin(i * Math.PI / 4) * 0.16 * size]}>
          <boxGeometry args={[0.04 * size, 0.07 * size, 0.04 * size]} />
          <meshStandardMaterial color={base} />
        </mesh>
      ))}
    </group>
  );

  if (type === 'dome') return (
    <group position={[0, size * 0.3, 0]}>
      <mesh position={[0, 0.2 * size, 0]}><cylinderGeometry args={[0.28 * size, 0.3 * size, 0.4 * size, 10]} /><meshStandardMaterial color={base} /></mesh>
      <mesh position={[0, 0.55 * size, 0]}><sphereGeometry args={[0.26 * size, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={mid} roughness={0.3} metalness={0.5} /></mesh>
      <mesh position={[0, 0.82 * size, 0]}><cylinderGeometry args={[0.03 * size, 0.03 * size, 0.2 * size, 6]} /><meshStandardMaterial color={accent} metalness={0.8} /></mesh>
    </group>
  );

  if (type === 'keep') return (
    <group position={[0, size * 0.3, 0]}>
      <mesh position={[0, 0.3 * size, 0]}><boxGeometry args={[0.4 * size, 0.6 * size, 0.4 * size]} /><meshStandardMaterial color={base} roughness={0.9} /></mesh>
      {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([dx, dz], i) => (
        <mesh key={i} position={[dx * 0.2 * size, 0.4 * size, dz * 0.2 * size]}>
          <cylinderGeometry args={[0.07 * size, 0.07 * size, 0.8 * size, 6]} />
          <meshStandardMaterial color={mid} />
        </mesh>
      ))}
      <mesh position={[0, 0.7 * size, 0]}><boxGeometry args={[0.42 * size, 0.08 * size, 0.42 * size]} /><meshStandardMaterial color={accent} /></mesh>
    </group>
  );

  if (type === 'pagoda') return (
    <group position={[0, size * 0.3, 0]}>
      {[0, 1, 2].map(lvl => (
        <group key={lvl} position={[0, lvl * 0.28 * size, 0]}>
          <mesh><boxGeometry args={[(0.5 - lvl * 0.12) * size, 0.22 * size, (0.5 - lvl * 0.12) * size]} /><meshStandardMaterial color={base} /></mesh>
          <mesh position={[0, 0.14 * size, 0]}><boxGeometry args={[(0.6 - lvl * 0.12) * size, 0.06 * size, (0.6 - lvl * 0.12) * size]} /><meshStandardMaterial color={accent} roughness={0.4} metalness={0.4} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.92 * size, 0]}><coneGeometry args={[0.08 * size, 0.25 * size, 4]} /><meshStandardMaterial color={mid} /></mesh>
    </group>
  );

  // default: simple fantasy house
  return (
    <group position={[0, size * 0.3, 0]}>
      <mesh position={[0, 0.2 * size, 0]}><boxGeometry args={[0.35 * size, 0.4 * size, 0.35 * size]} /><meshStandardMaterial color={base} /></mesh>
      <mesh position={[0, 0.5 * size, 0]}><coneGeometry args={[0.28 * size, 0.3 * size, 4]} /><meshStandardMaterial color={mid} roughness={0.5} /></mesh>
    </group>
  );
}

/* ─── Animated BIRD ─── */
function Bird({ initPos, speed = 0.6, seed = 0, radius = 2 }) {
  const ref = useRef();
  const wRef = useRef();
  const offset = useMemo(() => seed * Math.PI * 0.7, [seed]);
  const wingGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const v = new Float32Array([0,0,0, -0.4,0.14,0, -0.12,-0.06,0, 0,0,0, 0.4,0.14,0, 0.12,-0.06,0]);
    g.setAttribute('position', new THREE.BufferAttribute(v, 3));
    g.setIndex([0,1,2,3,4,5]);
    g.computeVertexNormals();
    return g;
  }, []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + offset;
    if (ref.current) {
      ref.current.position.set(
        initPos[0] + Math.sin(t * 0.35) * radius,
        initPos[1] + Math.sin(t * 0.6) * 0.5,
        initPos[2] + Math.cos(t * 0.28) * radius
      );
      ref.current.rotation.y = Math.atan2(Math.cos(t * 0.35) * radius * 0.35, -Math.sin(t * 0.28) * radius * 0.28);
    }
    if (wRef.current) wRef.current.rotation.x = Math.sin(clock.elapsedTime * 7 + offset) * 0.5;
  });
  return (
    <group ref={ref}>
      <group ref={wRef}>
        <mesh geometry={wingGeo}><meshBasicMaterial color="#2a1400" side={THREE.DoubleSide} /></mesh>
      </group>
    </group>
  );
}

/* ─── ANIMATED CLOUD (procedural mesh) ─── */
function FloatingCloud({ position, speed = 0.06, scale = 1, color = "#f0f4ff", opacity = 0.55 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * speed) * 15;
      ref.current.position.z = position[2] + Math.cos(clock.elapsedTime * speed * 0.8) * 10;
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * speed * 0.7) * 0.3;
    }
  });
  const spheres = useMemo(() => [
    [0, 0, 0, 0.9], [-0.7, -0.1, 0, 0.65], [0.7, -0.1, 0, 0.7],
    [0.35, 0.35, 0, 0.55], [-0.35, 0.3, 0, 0.5], [0, 0, 0.3, 0.6]
  ], []);
  return (
    <group ref={ref} position={position} scale={scale}>
      {spheres.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 8, 6]} />
          <meshStandardMaterial color={color} opacity={opacity} transparent roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

/* ─── PROJECT ISLAND (island + building + label + interaction) ─── */
const BUILDING_TYPES = ['tower', 'dome', 'keep', 'pagoda', 'default'];
const ISLAND_COLORS  = ['#4a7c4e', '#5a6e3c', '#3d6b5a', '#4e6b3c', '#3c5a7a', '#6b4e3c', '#5a3c6b', '#3c4e6b'];

function ProjectIsland({ project, position, idx, onSelect, isSelected }) {
  const groupRef = useRef();
  const glowRef = useRef();

  const buildingType = BUILDING_TYPES[idx % BUILDING_TYPES.length];
  const islandColor  = ISLAND_COLORS[idx % ISLAND_COLORS.length];
  const isReal = !project.isFake;
  const size = isReal ? 1.4 : 1.0;

  // hover state
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      // gentle bob
      groupRef.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.6 + idx * 1.2) * 0.18;
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.12 + Math.sin(clock.elapsedTime * 1.5 + idx) * 0.06;
    }
  });

  return (
    <group ref={groupRef} position={[position[0], position[1], position[2]]}>
      {/* Glow ring under island */}
      <mesh ref={glowRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 0]}>
        <ringGeometry args={[size * 0.8, size * 1.5, 32]} />
        <meshBasicMaterial
          color={isReal ? '#D4A542' : '#8855aa'}
          transparent opacity={0.15} side={THREE.DoubleSide}
        />
      </mesh>

      {/* Island base */}
      <IslandMesh color={islandColor} size={size} />

      {/* Top grass cap */}
      <mesh position={[0, size * 0.28, 0]}>
        <cylinderGeometry args={[size * 0.98, size * 0.98, 0.08, 7]} />
        <meshStandardMaterial color="#2d7a3a" roughness={0.9} />
      </mesh>

      {/* Building */}
      <group scale={[1.2, 2.5, 1.2]}>
        <Building type={buildingType} size={size} />
      </group>

      {/* Real project: golden star above */}
      {isReal && (
        <mesh position={[0, size * 3.5, 0]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={1.2} />
        </mesh>
      )}

      {/* Floating name label */}
      <Billboard follow={true} position={[0, size * 3.8, 0]}>
        <Text
          fontSize={0.22 * size}
          color={isReal ? '#FFD700' : '#ccaaff'}
          anchorX="center" anchorY="middle"
          outlineWidth={0.01}
          outlineColor="#000000"
        >
          {project.title}
        </Text>
      </Billboard>

      {/* Clickable hit-zone */}
      <mesh
        position={[0, size * 0.5, 0]}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
        onClick={(e) => { e.stopPropagation(); onSelect(project); }}
      >
        <cylinderGeometry args={[size * 1.1, size * 1.1, size * 2.2, 12]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Hover glow */}
      {hovered && (
        <mesh position={[0, size * 0.5, 0]}>
          <cylinderGeometry args={[size * 1.15, size * 1.15, size * 2.3, 12]} />
          <meshBasicMaterial color={isReal ? '#FFD700' : '#9966ff'} transparent opacity={0.07} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}

/* ─── SPIRAL LAYOUT for islands ─── */
function getIslandPositions(count) {
  const positions = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5)); // golden spiral
  for (let i = 0; i < count; i++) {
    const r = 6 + i * 2.8;
    const theta = i * goldenAngle;
    const y = -1 + h(i * 2.1) * 3;
    positions.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
  }
  return positions;
}

/* ─── SELECTED PROJECT PANEL (HTML overlay) ─── */
function ProjectPanel({ project, onClose }) {
  if (!project) return null;
  return (
    <div style={{
      position: 'fixed', bottom: 30, left: '50%', transform: 'translateX(-50%)',
      zIndex: 100, width: 'min(480px, 92vw)',
      background: 'rgba(8,4,20,0.93)', backdropFilter: 'blur(18px)',
      border: '1px solid rgba(212,165,66,0.45)', borderRadius: 14,
      boxShadow: '0 0 40px rgba(212,165,66,0.25)',
      fontFamily: "'Crimson Text', serif",
      animation: 'slideUp 0.3s ease',
    }}>
      <style>{`
        @keyframes slideUp { from { opacity: 0; transform: translateX(-50%) translateY(20px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
      `}</style>
      {/* Header */}
      <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(212,165,66,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: "'Cinzel Decorative', serif", color: '#D4A542', fontSize: 15, fontWeight: 700 }}>
            {project.isFake ? '📜' : '⭐'} {project.title}
          </div>
          <div style={{ color: '#8B7355', fontSize: 12, fontStyle: 'italic' }}>{project.subtitle}</div>
        </div>
        <button onClick={onClose} style={{ background: 'rgba(212,165,66,0.1)', border: '1px solid rgba(212,165,66,0.25)', color: '#D4A542', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontFamily: 'inherit' }}>✕</button>
      </div>
      {/* Body */}
      <div style={{ padding: '14px 18px' }}>
        <p style={{ color: '#c0a880', lineHeight: 1.65, margin: '0 0 12px', fontSize: 14 }}>{project.description}</p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
          {project.tags.map(t => (
            <span key={t} style={{ fontSize: 11, color: '#D4A542', background: 'rgba(212,165,66,0.08)', border: '1px solid rgba(212,165,66,0.18)', padding: '2px 8px', borderRadius: 4 }}>✦ {t}</span>
          ))}
        </div>
        {!project.isFake && project.link && project.link !== '#' && (
          <a href={project.link} target="_blank" rel="noopener noreferrer"
            style={{ display: 'block', textAlign: 'center', padding: '9px 0', background: 'rgba(212,165,66,0.12)', border: '1px solid rgba(212,165,66,0.35)', borderRadius: 8, color: '#D4A542', textDecoration: 'none', fontSize: 13, fontFamily: "'MedievalSharp', cursive", letterSpacing: 1 }}
          >🔗 Enter Portal</a>
        )}
        {project.isFake && (
          <div style={{ textAlign: 'center', padding: '9px 0', background: 'rgba(100,80,150,0.1)', border: '1px solid rgba(153,102,255,0.25)', borderRadius: 8, color: '#9966ff', fontSize: 13 }}>
            📜 This realm is mythical
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── MAIN 3D SCENE ─── */
function Scene({ onSelectProject, isDay }) {
  const positions = useMemo(() => getIslandPositions(projects.length), []);

  const birds = useMemo(() => Array.from({ length: 14 }, (_, i) => {
    const islandIndex = Math.floor(h(i * 4) * projects.length);
    const islandPos = positions[islandIndex] || [0, 0, 0];
    return {
      pos: [islandPos[0], islandPos[1] + 1 + h(i * 1.7) * 2, islandPos[2]],
      speed: 0.45 + h(i * 2) * 0.55,
      radius: 1.5 + h(i * 3.3) * 1.5
    };
  }), [positions]);

  const clouds = useMemo(() => Array.from({ length: 10 }, (_, i) => ({
    pos: [-20 + h(i * 5) * 40, -2 + h(i * 2) * 6, -20 + h(i * 7) * 40],
    speed: 0.04 + h(i) * 0.06,
    scale: 1.2 + h(i * 3) * 1.8,
  })), []);

  return (
    <>
      <color attach="background" args={[isDay ? '#87CEEB' : '#0B1021']} />
      
      {/* Ambient + directional light (Sun/Moon) */}
      <ambientLight intensity={isDay ? 1.0 : 0.4} color={isDay ? '#ffffff' : '#b0c4de'} />
      <directionalLight position={isDay ? [20, 40, 20] : [10, 20, 10]} intensity={isDay ? 2.5 : 0.8} color={isDay ? '#ffffee' : '#aaccff'} castShadow />
      <directionalLight position={[-15, 10, -15]} intensity={isDay ? 0.6 : 0.3} color={isDay ? '#d4f0ff' : '#4a5b7c'} />
      
      {/* Warm point light around the central nexus */}
      <pointLight position={[0, 15, 0]} intensity={isDay ? 0 : 0.8} color="#ffd080" distance={60} />

      {/* Skybox gradient fog */}
      <fog attach="fog" args={[isDay ? '#a0d8ef' : '#0B1021', 30, 120]} />

      {/* Stars - only at night */}
      {!isDay && <Stars radius={80} depth={40} count={1200} factor={2.5} saturation={0} fade speed={0.2} />}

      {/* Fireflies/magical dust near the islands (less space-like) */}
      <Sparkles count={isDay ? 40 : 250} scale={50} size={isDay ? 1.5 : 2.5} speed={0.2} opacity={isDay ? 0.4 : 0.6} color={isDay ? '#ffffff' : '#FFD700'} />
      {!isDay && <Sparkles count={150} scale={30} size={2} speed={0.5} opacity={0.3} color="#cc88ff" position={[0, 5, 0]} />}

      {/* Animated clouds */}
      {clouds.map((c, i) => (
        <FloatingCloud key={i} position={c.pos} speed={c.speed} scale={c.scale} color={isDay ? '#ffffff' : '#8fa2c4'} opacity={isDay ? 0.9 : 0.4} />
      ))}

      {/* Animated birds */}
      {birds.map((b, i) => (
        <Bird key={i} initPos={b.pos} speed={b.speed} seed={i} radius={b.radius} />
      ))}

      {/* Project Islands in golden spiral */}
      {projects.map((project, i) => (
        <ProjectIsland
          key={project.id}
          project={project}
          position={positions[i]}
          idx={i}
          onSelect={onSelectProject}
          isSelected={false}
        />
      ))}

      {/* OrbitControls: right-click rotate, scroll zoom, left-click pan */}
      <OrbitControls
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.55}
        zoomSpeed={0.9}
        panSpeed={0.5}
        minDistance={4}
        maxDistance={80}
        mouseButtons={{
          LEFT: THREE.MOUSE.PAN,
          MIDDLE: THREE.MOUSE.DOLLY,
          RIGHT: THREE.MOUSE.ROTATE,
        }}
        touches={{
          ONE: THREE.TOUCH.ROTATE,
          TWO: THREE.TOUCH.DOLLY_PAN,
        }}
      />
    </>
  );
}

/* ─── EXPORTED COMPONENT ─── */
export default function DragonSky() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [timeOfDay, setTimeOfDay] = useState(() => {
    const h = new Date().getHours();
    return (h >= 6 && h < 18) ? 'day' : 'night';
  });

  const handleSelect = useCallback((project) => {
    setSelectedProject(prev => prev?.id === project.id ? null : project);
  }, []);

  const isDay = timeOfDay === 'day';
  const bgGradient = isDay 
    ? 'radial-gradient(ellipse at 50% 20%, #7db9e8 0%, #3b8fd9 40%, #1e528e 100%)'
    : 'radial-gradient(ellipse at 50% 20%, #1b2735 0%, #090a0f 100%)';

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
      {/* Pure deep fantasy sky — NO image, 3D world is the background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: bgGradient,
        transition: 'background 1.5s ease',
      }} />

      {/* 3D Canvas — pointer-events enabled for interaction */}
      <Canvas
        camera={{ position: [0, 8, 22], fov: 58, near: 0.1, far: 200 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        shadows
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={<Html center><div style={{ color: '#D4A542', fontFamily: 'serif' }}>Summoning 3D Realm...</div></Html>}>
          <SceneErrorBoundary>
            <Scene onSelectProject={handleSelect} isDay={isDay} />
          </SceneErrorBoundary>
        </Suspense>
      </Canvas>

      {/* HUD: controls hint & time toggle */}
      <div style={{
        position: 'absolute', top: 14, right: 14, zIndex: 20,
        display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end',
      }}>
        <div style={{
          background: 'rgba(8,4,20,0.7)', backdropFilter: 'blur(8px)',
          border: '1px solid rgba(212,165,66,0.2)', borderRadius: 8,
          padding: '8px 12px', fontFamily: "'Crimson Text', serif",
          fontSize: 11, color: '#8B7355', lineHeight: 1.8,
          pointerEvents: 'none',
        }}>
          🖱 Right-drag: Rotate&nbsp;&nbsp;|&nbsp;&nbsp;Scroll: Zoom<br />
          🖱 Left-drag: Pan&nbsp;&nbsp;|&nbsp;&nbsp;Click island: Details
        </div>
        <button 
          onClick={() => setTimeOfDay(prev => prev === 'day' ? 'night' : 'day')}
          style={{
            background: 'rgba(212,165,66,0.15)', border: '1px solid rgba(212,165,66,0.4)',
            color: '#D4A542', borderRadius: 20, padding: '6px 14px', cursor: 'pointer',
            fontFamily: "'Cinzel Decorative', serif", fontSize: 12, display: 'flex', alignItems: 'center', gap: 6,
            backdropFilter: 'blur(4px)', boxShadow: '0 0 10px rgba(212,165,66,0.2)', transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(212,165,66,0.25)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'rgba(212,165,66,0.15)'}
        >
          {isDay ? '🌙 Nightfall' : '☀️ Daybreak'}
        </button>
      </div>

      {/* Selected project panel */}
      {selectedProject && (
        <ProjectPanel project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
}
