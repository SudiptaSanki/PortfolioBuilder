import React, { useState, useRef, Suspense, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { TextureLoader, Vector3, CanvasTexture } from 'three';
import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Generate a procedural Earth-like texture on a canvas as the ultimate fallback
// This runs once and never fails — no network required
// ---------------------------------------------------------------------------
function makeProceduralEarthTexture() {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Ocean base
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, size);
    oceanGrad.addColorStop(0, '#003366');
    oceanGrad.addColorStop(0.5, '#004080');
    oceanGrad.addColorStop(1, '#002855');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, size, size);

    // Draw simplified continents
    ctx.fillStyle = '#1a5c1a';

    // Africa
    ctx.beginPath();
    ctx.ellipse(285, 280, 55, 90, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // Europe
    ctx.beginPath();
    ctx.ellipse(265, 165, 35, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    // Asia
    ctx.beginPath();
    ctx.ellipse(370, 175, 90, 55, -0.2, 0, Math.PI * 2);
    ctx.fill();
    // North America
    ctx.beginPath();
    ctx.ellipse(120, 195, 65, 70, 0.2, 0, Math.PI * 2);
    ctx.fill();
    // South America
    ctx.beginPath();
    ctx.ellipse(160, 330, 38, 65, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // Australia
    ctx.beginPath();
    ctx.ellipse(415, 330, 38, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    // Antarctica
    ctx.fillStyle = '#e0e8f0';
    ctx.beginPath();
    ctx.ellipse(256, 490, 180, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    // Polar ice cap
    ctx.fillStyle = '#d0dce8';
    ctx.beginPath();
    ctx.ellipse(256, 18, 160, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Add some greenish mountain tones
    ctx.fillStyle = '#2d7a2d';
    ctx.beginPath();
    ctx.ellipse(375, 165, 25, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle cloud overlay
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let i = 0; i < 40; i++) {
        const x = Math.random() * size;
        const y = Math.random() * size;
        ctx.beginPath();
        ctx.ellipse(x, y, 20 + Math.random() * 40, 8 + Math.random() * 12, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
    }

    return new CanvasTexture(canvas);
}

// ---------------------------------------------------------------------------
// Texture loader component — uses useLoader with Suspense for proper loading
// Falls back to procedural texture if all URLs fail
// ---------------------------------------------------------------------------
const EARTH_URLS = [
    'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg',
];

// Component that tries to load the real texture via useLoader (throws/suspends)
const EarthWithTexture = ({ isInteracting, isHovered, rotatingGroupRef }) => {
    const texture = useLoader(TextureLoader, EARTH_URLS[0]);
    return <EarthMeshContent texture={texture} isInteracting={isInteracting} isHovered={isHovered} rotatingGroupRef={rotatingGroupRef} />;
};

// Fallback that uses a procedural canvas texture — never fails
const EarthWithProceduralTexture = ({ isInteracting, isHovered, rotatingGroupRef }) => {
    const texture = useMemo(() => makeProceduralEarthTexture(), []);
    return <EarthMeshContent texture={texture} isInteracting={isInteracting} isHovered={isHovered} rotatingGroupRef={rotatingGroupRef} />;
};

// Shared mesh content used by both the real and fallback textures
const EarthMeshContent = ({ texture, isInteracting, isHovered, rotatingGroupRef }) => {
    useFrame(() => {
        if (rotatingGroupRef.current && !isInteracting) {
            rotatingGroupRef.current.rotation.y += 0.002;
        }
    });

    return (
        <group rotation={[0, 0, 23.5 * Math.PI / 180]}>
            <group ref={rotatingGroupRef}>
                {/* Earth Surface */}
                <mesh>
                    <sphereGeometry args={[1.5, 64, 64]} />
                    <meshStandardMaterial
                        map={texture}
                        roughness={0.5}
                        metalness={0.1}
                    />
                </mesh>

                {/* Cyberpunk Grid Overlay */}
                <mesh scale={[1.008, 1.008, 1.008]}>
                    <sphereGeometry args={[1.5, 24, 24]} />
                    <meshBasicMaterial
                        color="#00F0FF"
                        wireframe
                        transparent
                        opacity={isHovered ? 0.08 : 0.2}
                    />
                </mesh>

                {/* Atmosphere Glow */}
                <mesh scale={[1.18, 1.18, 1.18]}>
                    <sphereGeometry args={[1.5, 32, 32]} />
                    <meshBasicMaterial
                        color="#00F0FF"
                        transparent
                        opacity={0.06}
                        side={THREE.BackSide}
                    />
                </mesh>
            </group>
        </group>
    );
};

// ---------------------------------------------------------------------------
// GlobeMesh: tries real texture, catches error and falls back to procedural
// ---------------------------------------------------------------------------
class TextureErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { failed: false };
    }
    static getDerivedStateFromError() { return { failed: true }; }
    render() {
        if (this.state.failed) {
            return (
                <EarthWithProceduralTexture
                    isInteracting={this.props.isInteracting}
                    isHovered={this.props.isHovered}
                    rotatingGroupRef={this.props.rotatingGroupRef}
                />
            );
        }
        return this.props.children;
    }
}

const GlobeMesh = ({ isInteracting, isHovered }) => {
    const rotatingGroupRef = useRef();
    return (
        <TextureErrorBoundary isInteracting={isInteracting} isHovered={isHovered} rotatingGroupRef={rotatingGroupRef}>
            <Suspense fallback={
                <EarthWithProceduralTexture
                    isInteracting={isInteracting}
                    isHovered={isHovered}
                    rotatingGroupRef={rotatingGroupRef}
                />
            }>
                <EarthWithTexture
                    isInteracting={isInteracting}
                    isHovered={isHovered}
                    rotatingGroupRef={rotatingGroupRef}
                />
            </Suspense>
        </TextureErrorBoundary>
    );
};

// ---------------------------------------------------------------------------
// Camera controller
// ---------------------------------------------------------------------------
const CameraController = ({ isExpanded, isInteracting }) => {
    const { camera } = useThree();
    const vec = useMemo(() => new Vector3(), []);
    useFrame(() => {
        if (!isExpanded && !isInteracting) {
            camera.position.lerp(vec.set(0, 0, 4.2), 0.05);
            camera.lookAt(0, 0, 0);
        }
    });
    return null;
};

// ---------------------------------------------------------------------------
// Globe Scene (lights + mesh + controls)
// ---------------------------------------------------------------------------
const GlobeScene = ({ isExpanded }) => {
    const [isHovered, setHovered] = useState(false);

    return (
        <>
            {/* Strong ambient so the earth is always visible */}
            <ambientLight intensity={0.8} />
            {/* Main sun-like directional light */}
            <directionalLight position={[5, 3, 5]} intensity={1.5} color="#ffffff" />
            {/* Cyan accent rim light */}
            <pointLight position={[-8, -5, -5]} intensity={1.0} color="#00F0FF" />
            {/* Red rim on opposite side for drama */}
            <pointLight position={[8, 5, -8]} intensity={0.4} color="#FF003C" />

            <CameraController isExpanded={isExpanded} isInteracting={isHovered} />

            <group
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                <GlobeMesh isInteracting={isHovered} isHovered={isHovered || isExpanded} />
            </group>

            <OrbitControls
                enablePan={false}
                enableZoom={isExpanded}
                minPolarAngle={isExpanded ? 0 : Math.PI / 4}
                maxPolarAngle={isExpanded ? Math.PI : Math.PI * 0.75}
                rotateSpeed={0.5}
                makeDefault
            />
        </>
    );
};

// ---------------------------------------------------------------------------
// Expanded full-screen view
// ---------------------------------------------------------------------------
const ExpandedGlobeView = ({ onClose }) => {
    return createPortal(
        <div style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(0,0,0,0.97)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center'
        }}>
            <button
                onClick={onClose}
                style={{
                    position: 'absolute', top: 32, right: 32, zIndex: 100,
                    display: 'flex', alignItems: 'center', gap: 8,
                    color: '#00F0FF', background: 'none', border: 'none',
                    cursor: 'pointer', fontFamily: 'Orbitron, sans-serif',
                    fontSize: 13, fontWeight: 700, letterSpacing: '0.2em'
                }}
            >
                CLOSE_UPLINK
                <span className="material-symbols-outlined" style={{ fontSize: 28 }}>close</span>
            </button>
            <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', textAlign: 'center', pointerEvents: 'none' }}>
                <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: 'rgba(0,240,255,0.5)', letterSpacing: '0.2em' }}>
                    // INTERACTIVE MODE ACTIVE
                </p>
                <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#555', marginTop: 4 }}>
                    DRAG TO ROTATE • SCROLL TO ZOOM
                </p>
            </div>
            <div style={{ width: '100%', height: '100%' }}>
                <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
                    <GlobeScene isExpanded={true} />
                </Canvas>
            </div>
        </div>,
        document.body
    );
};

// ---------------------------------------------------------------------------
// Main exported Globe component
// ---------------------------------------------------------------------------
const Globe = () => {
    const [expanded, setExpanded] = useState(false);
    return (
        <>
            <div
                style={{ width: '100%', height: '100%', minHeight: 200, cursor: 'pointer', position: 'relative' }}
                onClick={() => setExpanded(true)}
                title="Click to expand satellite uplink"
            >
                <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
                    <GlobeScene isExpanded={false} />
                </Canvas>

                {/* Hover overlay hint */}
                <div style={{
                    position: 'absolute', inset: 0, zIndex: 10,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    opacity: 0, transition: 'opacity 0.3s',
                    background: 'rgba(0,0,0,0.2)', pointerEvents: 'none'
                }}
                    className="globe-hint-overlay"
                >
                    <span style={{
                        fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                        color: '#00F0FF', background: 'rgba(0,0,0,0.8)',
                        padding: '4px 10px', border: '1px solid rgba(0,240,255,0.3)'
                    }}>
                        [ CLICK TO EXPAND ]
                    </span>
                </div>
            </div>

            <style>{`
                div:hover > .globe-hint-overlay { opacity: 1 !important; }
            `}</style>

            {expanded && <ExpandedGlobeView onClose={() => setExpanded(false)} />}
        </>
    );
};

export default Globe;
