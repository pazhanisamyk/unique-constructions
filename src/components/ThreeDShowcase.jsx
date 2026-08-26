import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Center, Environment, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../theme/ThemeProvider';

// A helper client-only wrapper for components that use browser APIs
const ClientOnly = ({ children }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted ? <>{children}</> : null;
};

// Animated water/pool surface with wave simulation and night under-glow
const PoolWater = ({ timeOfDay }) => {
  const meshRef = useRef();
  const isNight = timeOfDay === 'night' || timeOfDay === 'cyberpunk';
  const isSunset = timeOfDay === 'sunset';

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = 0.02 + Math.sin(state.clock.getElapsedTime() * 1.8) * 0.012;
    }
  });

  return (
    <group>
      {/* Pool Basin Inner water plane using physical material for realism */}
      <mesh ref={meshRef} position={[2, 0.02, 1.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.5, 1.5]} />
        <meshPhysicalMaterial
          color="#00a8cc"
          transmission={0.7}
          roughness={0.08}
          metalness={0.1}
          ior={1.333}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Under-water pool glow light during night */}
      {(isSunset || isNight) && (
        <pointLight
          position={[2, -0.1, 1.5]}
          intensity={isNight ? 2.5 : 1.2}
          distance={4}
          color={timeOfDay === 'cyberpunk' ? '#ff00ff' : '#00e5ff'}
        />
      )}
    </group>
  );
};

// Low-poly Decorative Tree
const GreenTree = ({ position }) => {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh castShadow position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.07, 0.12, 1.2, 6]} />
        <meshStandardMaterial color="#4d3227" roughness={0.9} />
      </mesh>
      {/* Foliage */}
      <mesh castShadow position={[0, 1.35, 0]}>
        <dodecahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial color="#2d521b" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0, 1.7, 0]}>
        <dodecahedronGeometry args={[0.38, 1]} />
        <meshStandardMaterial color="#386423" roughness={0.8} />
      </mesh>
    </group>
  );
};

// The 3D Villa model composed of modern architectural elements
const VillaModel = ({ wallColor, materialType, timeOfDay }) => {
  // Determine materials based on select states
  let accentColor = '#8c603e'; // Warm Cedar Wood
  let accentRoughness = 0.35;
  let accentMetalness = 0.1;
  if (materialType === 'concrete') {
    accentColor = '#777c82'; // Modern Concrete
    accentRoughness = 0.75;
    accentMetalness = 0.25;
  } else if (materialType === 'brick') {
    accentColor = '#aa5847'; // Warm Terracotta brick red
    accentRoughness = 0.9;
    accentMetalness = 0.05;
  } else if (materialType === 'corten') {
    accentColor = '#c06232'; // Corten Steel Rusted Copper
    accentRoughness = 0.8;
    accentMetalness = 0.85;
  } else if (materialType === 'marble') {
    accentColor = '#e5e7eb'; // Carrara White Marble
    accentRoughness = 0.05;
    accentMetalness = 0.1;
  } else if (materialType === 'metal') {
    accentColor = '#1e1f22'; // Obsidian Matte Metal
    accentRoughness = 0.45;
    accentMetalness = 0.8;
  }

  const isNight = timeOfDay === 'night' || timeOfDay === 'cyberpunk';
  const isSunset = timeOfDay === 'sunset';
  const isCyber = timeOfDay === 'cyberpunk';
  const isOvercast = timeOfDay === 'overcast';

  // Custom light colors depending on environment
  const sconceColor = isCyber ? '#ff00ff' : '#ffa555';
  const spotlightColor = isCyber ? '#00ffff' : '#ffbb77';
  const interiorColor1 = isCyber ? '#00e5ff' : '#ff9900';
  const interiorColor2 = isCyber ? '#d500f9' : '#ffa500';
  const postColor = isCyber ? '#ff00ff' : '#ffbe3b';

  const interiorLightIntensity = isOvercast ? 0.0 : isNight ? 2.2 : isSunset ? 1.2 : 0.0;

  return (
    <group>
      {/* 1. Ground Landscaping Grid */}
      {/* Grass Base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[13, 13]} />
        <meshStandardMaterial color="#476839" roughness={0.95} />
      </mesh>

      {/* Concrete Paved Driveway and Patio area */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.5, 0.005, 1.8]} receiveShadow>
        <planeGeometry args={[4.5, 5]} />
        <meshStandardMaterial color="#cfd2d6" roughness={0.85} />
      </mesh>

      {/* Entrance Paved Stones Path */}
      <mesh position={[-1.8, 0.01, 2.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[0.8, 1.6]} />
        <meshStandardMaterial color="#5d656e" roughness={0.9} />
      </mesh>
      <mesh position={[-1.8, 0.01, 0.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[0.8, 0.8]} />
        <meshStandardMaterial color="#5d656e" roughness={0.9} />
      </mesh>

      {/* Modern Swimming Pool Border */}
      <mesh position={[2, 0.01, 1.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.7, 1.7]} />
        <meshStandardMaterial color="#35393d" roughness={0.7} />
      </mesh>
      <PoolWater timeOfDay={timeOfDay} />

      {/* Pool Lounge Chair / Sunbed */}
      <group position={[3.3, 0.05, 2.2]} rotation={[0, -Math.PI / 4, 0]}>
        {/* Base */}
        <mesh castShadow>
          <boxGeometry args={[0.4, 0.06, 0.9]} />
          <meshStandardMaterial color="#ffffff" roughness={0.3} />
        </mesh>
        {/* Pillow/Cushion */}
        <mesh position={[0, 0.05, -0.2]} castShadow>
          <boxGeometry args={[0.36, 0.06, 0.4]} />
          <meshStandardMaterial color="#88aacc" roughness={0.6} />
        </mesh>
      </group>

      {/* Low Poly Landscaping Trees */}
      <GreenTree position={[-4.5, 0, -4.5]} />
      <GreenTree position={[-4.8, 0, -2.5]} />
      <GreenTree position={[4.5, 0, -4.5]} />
      <GreenTree position={[-4.5, 0, 3.5]} />

      {/* Modern low hedge rows */}
      <mesh position={[-4.5, 0.25, 0.5]} castShadow receiveShadow>
        <boxGeometry args={[0.4, 0.5, 3]} />
        <meshStandardMaterial color="#2d5231" roughness={0.9} />
      </mesh>


      {/* 2. Building Structures */}
      {/* Ground Floor Main Box */}
      <mesh position={[-1.2, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.8, 1.5, 3]} />
        <meshStandardMaterial color={wallColor} roughness={0.55} />
      </mesh>

      {/* Cantilever Upper Floor offset to the front right */}
      <mesh position={[-0.2, 2.25, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[4.2, 1.5, 2.6]} />
        <meshStandardMaterial color={wallColor} roughness={0.55} />
      </mesh>

      {/* Front Entrance steps */}
      <mesh position={[-1.8, 0.1, 1.5]} castShadow receiveShadow>
        <boxGeometry args={[1.0, 0.2, 0.4]} />
        <meshStandardMaterial color="#9ea3a9" roughness={0.7} />
      </mesh>
      <mesh position={[-1.8, 0.25, 1.2]} castShadow receiveShadow>
        <boxGeometry args={[1.0, 0.15, 0.4]} />
        <meshStandardMaterial color="#888c91" roughness={0.7} />
      </mesh>


      {/* 3. Customizable Architectural Accent Slats / Features */}
      {/* Vertical architectural facade screen (wood/concrete/brick) */}
      <group position={[-2.8, 1.5, 1.35]}>
        {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((offset) => (
          <mesh key={offset} position={[offset, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.06, 3.0, 0.2]} />
            <meshStandardMaterial color={accentColor} roughness={accentRoughness} metalness={accentMetalness} />
          </mesh>
        ))}
      </group>

      {/* Cantilever bottom soffit matching accent material */}
      <mesh position={[1.0, 1.48, 0.5]} receiveShadow>
        <boxGeometry args={[1.8, 0.04, 2.0]} />
        <meshStandardMaterial color={accentColor} roughness={accentRoughness} metalness={accentMetalness} />
      </mesh>

      {/* Left decorative column */}
      <mesh position={[-3.0, 1.5, -1.0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 3.0, 0.3]} />
        <meshStandardMaterial color={accentColor} roughness={accentRoughness} metalness={accentMetalness} />
      </mesh>


      {/* 4. Windows, Doors & Glass Paneling (Real Physics Materials) */}
      {/* Ground Floor Entrance Wood Door */}
      <mesh position={[-1.6, 0.8, 1.45]} castShadow>
        <boxGeometry args={[0.65, 1.2, 0.05]} />
        <meshStandardMaterial color="#4a3120" roughness={0.5} />
      </mesh>
      {/* Door Handle */}
      <mesh position={[-1.35, 0.8, 1.49]}>
        <cylinderGeometry args={[0.015, 0.015, 0.15]} />
        <meshStandardMaterial color="#ffd700" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Ground Floor Large Picture Window with frames */}
      <group position={[0.2, 0.75, 1.51]}>
        {/* Frame */}
        <mesh castShadow>
          <boxGeometry args={[1.65, 1.05, 0.05]} />
          <meshStandardMaterial color="#1a1c1e" roughness={0.6} />
        </mesh>
        {/* Glass with Physical Transmission */}
        <mesh position={[0, 0, 0.01]}>
          <boxGeometry args={[1.5, 0.9, 0.04]} />
          <meshPhysicalMaterial
            color="#e0f7fa"
            transmission={0.85}
            thickness={0.1}
            roughness={0.05}
            clearcoat={1.0}
            clearcoatRoughness={0.05}
            transparent
            opacity={0.3}
          />
        </mesh>
      </group>

      {/* Upper Floor Master Balcony Glass Railing & supports */}
      <group position={[0.8, 1.8, 1.51]}>
        {/* Glass Pane with Physical Transmission */}
        <mesh>
          <boxGeometry args={[2.0, 0.6, 0.03]} />
          <meshPhysicalMaterial
            color="#e0f7fa"
            transmission={0.9}
            thickness={0.15}
            roughness={0.05}
            clearcoat={1.0}
            clearcoatRoughness={0.05}
            transparent
            opacity={0.4}
          />
        </mesh>
        {/* Metal posts */}
        <mesh position={[-1.0, -0.1, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.8]} />
          <meshStandardMaterial color="#999" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[0.0, -0.1, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.8]} />
          <meshStandardMaterial color="#999" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[1.0, -0.1, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.8]} />
          <meshStandardMaterial color="#999" metalness={0.9} roughness={0.15} />
        </mesh>
        {/* Top rail */}
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[2.05, 0.04, 0.04]} />
          <meshStandardMaterial color="#1a1c1e" roughness={0.5} />
        </mesh>
      </group>

      {/* Upper Floor Large Sliding Glass Door to Balcony */}
      <group position={[0.8, 2.3, 1.49]}>
        {/* Frames */}
        <mesh>
          <boxGeometry args={[1.85, 1.15, 0.04]} />
          <meshStandardMaterial color="#1a1c1e" roughness={0.6} />
        </mesh>
        {/* Glass panes */}
        <mesh position={[-0.4, 0, 0.01]}>
          <boxGeometry args={[0.8, 1.0, 0.02]} />
          <meshPhysicalMaterial
            color="#e0f7fa"
            transmission={0.8}
            thickness={0.1}
            roughness={0.05}
            transparent
            opacity={0.45}
          />
        </mesh>
        <mesh position={[0.4, 0, 0.02]}>
          <boxGeometry args={[0.8, 1.0, 0.02]} />
          <meshPhysicalMaterial
            color="#e0f7fa"
            transmission={0.85}
            thickness={0.1}
            roughness={0.05}
            transparent
            opacity={0.45}
          />
        </mesh>
      </group>


      {/* 5. Roof Overhang & Fascia Trim */}
      <mesh position={[-0.2, 3.05, 0.2]} castShadow>
        <boxGeometry args={[4.6, 0.1, 2.9]} />
        <meshStandardMaterial color="#2b2d31" roughness={0.35} />
      </mesh>
      {/* Roof Edge Trim */}
      <mesh position={[-0.2, 3.05, 1.66]} castShadow>
        <boxGeometry args={[4.62, 0.14, 0.02]} />
        <meshStandardMaterial color="#1a1c1e" roughness={0.4} />
      </mesh>


      {/* 6. Architectural Lighting Elements */}
      {/* Custom light post in the front garden */}
      <mesh position={[-2.8, 0.6, 2.2]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1.2]} />
        <meshStandardMaterial color="#1a1c1e" />
      </mesh>
      {/* Light bulb globe */}
      <mesh position={[-2.8, 1.25, 2.2]}>
        <sphereGeometry args={[0.14]} />
        <meshStandardMaterial color="#fff" emissive={isNight ? postColor : "#000"} emissiveIntensity={2.5} />
      </mesh>
      {(isSunset || isNight) && (
        <pointLight
          position={[-2.8, 1.25, 2.2]}
          intensity={isNight ? 2.5 : 1.2}
          distance={6}
          color={postColor}
          castShadow
        />
      )}

      {/* Wall Sconce Lights (Up-down lighting) */}
      <group position={[-1.2, 1.0, 1.52]}>
        {/* Sconce fixture box */}
        <mesh castShadow>
          <boxGeometry args={[0.08, 0.2, 0.08]} />
          <meshStandardMaterial color="#1a1c1e" roughness={0.5} />
        </mesh>
        {/* Light sources emitting at night */}
        {(isSunset || isNight) && (
          <>
            <pointLight position={[0, 0.15, 0]} intensity={isNight ? 1.8 : 0.9} distance={3} color={sconceColor} />
            <pointLight position={[0, -0.15, 0]} intensity={isNight ? 1.8 : 0.9} distance={3} color={sconceColor} />
          </>
        )}
      </group>

      {/* Ceiling down-lights wash lighting */}
      {(isSunset || isNight) && (
        <>
          {/* Spotlight washing down the vertical slats */}
          <spotLight
            position={[-2.2, 2.9, 1.4]}
            angle={Math.PI / 4}
            penumbra={0.5}
            intensity={isNight ? 3.5 : 1.8}
            color={spotlightColor}
            distance={6}
            castShadow
          />
          {/* Under-cantilever patio light */}
          <pointLight
            position={[1.0, 1.3, 0.5]}
            intensity={isNight ? 2.2 : 1.1}
            distance={5}
            color={spotlightColor}
          />
        </>
      )}

      {/* Internal Room Illumination (Sunset and Night) */}
      {(isSunset || isNight) && (
        <>
          <pointLight position={[-1.2, 0.75, 0]} intensity={interiorLightIntensity} distance={5} color={interiorColor1} />
          <pointLight position={[0.5, 2.25, 0.2]} intensity={interiorLightIntensity} distance={5} color={interiorColor2} />
        </>
      )}
    </group>
  );
};

const ThreeDShowcase = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [wallColor, setWallColor] = useState('#FDFDFD'); // Default light gray
  const [materialType, setMaterialType] = useState('wood'); // Default cedar wood accent
  const [timeOfDay, setTimeOfDay] = useState('day'); // Default day lighting
  const [isMobile, setIsMobile] = useState(false);
  const [isInteractive, setIsInteractive] = useState(true);
  const [activeMobileTab, setActiveMobileTab] = useState('lighting');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const checkMobile = () => {
        const mobile = window.innerWidth < 992;
        setIsMobile(mobile);
        setIsInteractive(!mobile);
      };
      checkMobile();
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
    }
  }, []);

  // Colors available for customization
  const colors = [
    { name: 'Ultra White', hex: '#FDFDFD' },
    { name: 'Modern Slate', hex: '#4A5568' },
    { name: 'Warm Sand', hex: '#E2D4C9' },
    { name: 'Nordic Blue', hex: '#8FA3B0' },
    { name: 'Charcoal Black', hex: '#1E1E24' },
    { name: 'Sage Green', hex: '#7E8F7C' },
    { name: 'Crimson Rust', hex: '#8B4A3E' },
    { name: 'Soft Cream', hex: '#FAF9F6' }
  ];

  // Accent materials
  const materials = [
    { id: 'wood', name: 'Cedar Wood' },
    { id: 'concrete', name: 'Concrete' },
    { id: 'brick', name: 'Brick Accent' },
    { id: 'corten', name: 'Corten Steel' },
    { id: 'marble', name: 'White Marble' },
    { id: 'metal', name: 'Black Metal' }
  ];

  // Lighting scenarios
  const lightingModes = [
    { id: 'day', name: 'Daylight', bg: '#f0f3f8', icon: '☀️' },
    { id: 'sunset', name: 'Golden Hour', bg: '#ffeed6', icon: '🌇' },
    { id: 'night', name: 'Night View', bg: '#0b132b', icon: '🌙' },
    { id: 'cyberpunk', name: 'Cyber Neon', bg: '#1a0b2e', icon: '🌌' },
    { id: 'overcast', name: 'Rainy Grey', bg: '#4b5563', icon: '☁️' }
  ];

  return (
    <section
      className="py-5"
      id="3d-visualizer"
      style={{
        backgroundColor: isDark ? '#111319' : 'var(--bg-section-light)',
        color: isDark ? '#fff' : 'var(--text-main)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background-color 0.3s ease, color 0.3s ease'
      }}
    >
      <div className="container">
        <div className="row mb-5 align-items-center">
          <div className="col-lg-6">
            <span className="oswald text-uppercase fw-bold text-warning ls-md px-2 py-1 rounded" style={{ fontSize: '0.85rem', border: '1px solid rgba(235, 161, 14, 0.3)' }}>
              Interactive 3D Design Studio
            </span>
            <h2 className="fs-40 oswald text-uppercase mt-3 mb-3" style={{ color: isDark ? '#fff' : '#1e293b' }}>
              Configure Your Dream Home Elevation
            </h2>
            <p className="fs-18 font-light" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
              We specialize in modern and premium 3D elevation designs. Click and drag to rotate the model, use scroll wheel to zoom, and interact with the customizer controls below to change materials, wall colors, and viewing times.
            </p>
          </div>
          <div className="col-lg-6 text-lg-end d-none d-lg-block">
            <h4 className="oswald text-uppercase" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#64748b' }}>Unique Constructions</h4>
            <p className="text-warning mb-0">★ Real-time 3D Rendering ★</p>
          </div>
        </div>

        <div className="row g-4 align-items-stretch">
          {/* 3D Canvas viewport */}
          <div className="col-lg-7">
            <div
              style={{
                height: isMobile ? '360px' : '500px',
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: isDark ? '0 20px 40px rgba(0,0,0,0.5)' : '0 20px 40px rgba(0,0,0,0.1)',
                border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.08)',
                background: timeOfDay === 'day'
                  ? 'radial-gradient(circle, #eef3f9 0%, #d8e3f0 100%)'
                  : timeOfDay === 'sunset'
                    ? 'radial-gradient(circle, #ffe1c4 0%, #e07a5f 100%)'
                    : timeOfDay === 'night'
                      ? 'radial-gradient(circle, #10172a 0%, #030712 100%)'
                      : timeOfDay === 'cyberpunk'
                        ? 'radial-gradient(circle, #1e102f 0%, #080312 100%)'
                        : 'radial-gradient(circle, #d1d5db 0%, #9ca3af 100%)',
                transition: 'background 1s ease'
              }}
            >
              {/* Tap to Interact Overlay (mainly for mobile to prevent scroll trap) */}
              {!isInteractive && (
                <div
                  onClick={() => setIsInteractive(true)}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(0, 0, 0, 0.45)',
                    backdropFilter: 'blur(3px)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 10,
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.95)',
                      color: '#000',
                      padding: '12px 24px',
                      borderRadius: '30px',
                      fontWeight: 'bold',
                      fontSize: '0.9rem',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <span>👇</span> Tap to Interact with 3D Model
                  </div>
                </div>
              )}

              {/* Floating Lock button when in interactive mode on mobile */}
              {isInteractive && isMobile && (
                <button
                  onClick={() => setIsInteractive(false)}
                  style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    backgroundColor: 'rgba(0, 0, 0, 0.75)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#fff',
                    padding: '6px 14px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    zIndex: 10,
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                  }}
                >
                  🔒 Lock & Scroll Page
                </button>
              )}

              {/* Canvas element wrapped in ClientOnly to avoid SSR issue */}
              <ClientOnly>
                <Canvas
                  shadows
                  camera={{ position: [5, 4, 7], fov: 45 }}
                  style={{ width: '100%', height: '100%', pointerEvents: isInteractive ? 'auto' : 'none' }}
                >
                  <ambientLight intensity={timeOfDay === 'day' ? 0.7 : timeOfDay === 'sunset' ? 0.4 : timeOfDay === 'overcast' ? 0.9 : 0.1} />

                  {/* Sky/Atmosphere Color mimicking sun direction */}
                  {timeOfDay === 'day' && (
                    <directionalLight
                      castShadow
                      position={[8, 10, 6]}
                      intensity={1.5}
                      shadow-mapSize-width={2048}
                      shadow-mapSize-height={2048}
                      shadow-camera-far={50}
                      shadow-camera-left={-7}
                      shadow-camera-right={7}
                      shadow-camera-top={7}
                      shadow-camera-bottom={-7}
                      shadow-bias={-0.0005}
                      color="#ffffff"
                    />
                  )}
                  {timeOfDay === 'sunset' && (
                    <directionalLight
                      castShadow
                      position={[10, 4, -3]}
                      intensity={1.8}
                      shadow-mapSize-width={1024}
                      shadow-mapSize-height={1024}
                      shadow-camera-far={50}
                      shadow-camera-left={-7}
                      shadow-camera-right={7}
                      shadow-camera-top={7}
                      shadow-camera-bottom={-7}
                      shadow-bias={-0.0005}
                      color="#f6a066"
                    />
                  )}
                  {timeOfDay === 'night' && (
                    <>
                      <directionalLight
                        position={[5, 10, 2]}
                        intensity={0.2}
                        color="#a3b8cc"
                      />
                      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0.5} fade speed={1} />
                    </>
                  )}
                  {timeOfDay === 'cyberpunk' && (
                    <>
                      <directionalLight
                        position={[8, 8, -4]}
                        intensity={0.4}
                        color="#ff00ff"
                      />
                      <directionalLight
                        position={[-5, 5, 5]}
                        intensity={0.4}
                        color="#00ffff"
                      />
                      <Stars radius={100} depth={50} count={3500} factor={6} saturation={0.9} fade speed={2} />
                    </>
                  )}
                  {timeOfDay === 'overcast' && (
                    <directionalLight
                      position={[3, 10, 3]}
                      intensity={0.4}
                      color="#c0c4cc"
                    />
                  )}

                  {/* Ground reflections loaded asynchronously */}
                  <Suspense fallback={null}>
                    <Environment preset="city" intensity={timeOfDay === 'day' ? 0.6 : timeOfDay === 'overcast' ? 0.8 : 0.2} />
                  </Suspense>

                  <Center scale={0.7}>
                    <VillaModel wallColor={wallColor} materialType={materialType} timeOfDay={timeOfDay} />
                  </Center>

                  <OrbitControls
                    enableDamping
                    maxPolarAngle={Math.PI / 2 - 0.05} // prevent going below ground
                    minDistance={3}
                    maxDistance={12}
                    preventScroll={false}
                  />
                </Canvas>
              </ClientOnly>

              {/* Watermark/Hint overlay */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '15px',
                  left: '15px',
                  pointerEvents: 'none',
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#fff'
                }}
              >
                {isMobile ? '👆 Drag to Rotate Model' : '🖱️ Left click + Drag to Rotate | 📜 Scroll to Zoom'}
              </div>
            </div>

            {/* Mobile-friendly Compact Customizer Panel */}
            {isMobile && (
              <div
                style={{
                  background: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '16px',
                  border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
                  padding: '12px 16px',
                  marginTop: '15px',
                  boxShadow: isDark ? '0 10px 30px rgba(0,0,0,0.2)' : '0 10px 30px rgba(0,0,0,0.05)'
                }}
              >
                {/* Tab Headers */}
                <div className="d-flex justify-content-around mb-3" style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`, paddingBottom: '8px' }}>
                  {[
                    { id: 'lighting', name: 'Lighting', icon: '🌇' },
                    { id: 'colors', name: 'Colors', icon: '🎨' },
                    { id: 'materials', name: 'Materials', icon: '🪵' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveMobileTab(tab.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: activeMobileTab === tab.id ? '#eba10e' : (isDark ? 'rgba(255,255,255,0.6)' : '#64748b'),
                        fontWeight: 'bold',
                        fontSize: '0.85rem',
                        padding: '4px 12px',
                        borderBottom: activeMobileTab === tab.id ? '2px solid #eba10e' : 'none',
                        transition: 'all 0.2s'
                      }}
                    >
                      {tab.icon} {tab.name}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div>
                  {activeMobileTab === 'lighting' && (
                    <>
                      <div className="fs-12 fw-semibold mb-2 d-flex justify-content-between align-items-center" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                        <span>Selected: <span className="text-warning">{lightingModes.find(m => m.id === timeOfDay)?.name}</span></span>
                        <span style={{ fontSize: '0.65rem', opacity: 0.6 }}>Scroll for more →</span>
                      </div>
                      <div style={{ overflowX: 'auto', whiteSpace: 'nowrap', paddingBottom: '6px' }} className="scrollbar-hidden">
                        <div className="d-inline-flex gap-2">
                          {lightingModes.map((mode) => (
                            <button
                              key={mode.id}
                              onClick={() => setTimeOfDay(mode.id)}
                              style={{
                                backgroundColor: timeOfDay === mode.id ? '#eba10e' : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'),
                                color: timeOfDay === mode.id ? '#000' : (isDark ? '#fff' : '#1e293b'),
                                border: 'none',
                                borderRadius: '8px',
                                padding: '6px 12px',
                                fontSize: '0.75rem',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px'
                              }}
                            >
                              <span>{mode.icon}</span> {mode.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {activeMobileTab === 'colors' && (
                    <>
                      <div className="fs-12 fw-semibold mb-2 d-flex justify-content-between align-items-center" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                        <span>Selected: <span className="text-warning">{colors.find(c => c.hex === wallColor)?.name}</span></span>
                        <span style={{ fontSize: '0.65rem', opacity: 0.6 }}>Scroll for more →</span>
                      </div>
                      <div style={{ overflowX: 'auto', whiteSpace: 'nowrap', paddingBottom: '6px' }} className="scrollbar-hidden">
                        <div className="d-inline-flex gap-2">
                          {colors.map((color) => (
                            <div
                              key={color.hex}
                              onClick={() => setWallColor(color.hex)}
                              title={color.name}
                              style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                backgroundColor: color.hex,
                                border: wallColor === color.hex ? '3px solid #eba10e' : `2px solid ${isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)'}`,
                                transition: 'all 0.2s',
                                cursor: 'pointer',
                                display: 'inline-block',
                                flexShrink: 0
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {activeMobileTab === 'materials' && (
                    <>
                      <div className="fs-12 fw-semibold mb-2 d-flex justify-content-between align-items-center" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                        <span>Selected: <span className="text-warning">{materials.find(m => m.id === materialType)?.name}</span></span>
                        <span style={{ fontSize: '0.65rem', opacity: 0.6 }}>Scroll for more →</span>
                      </div>
                      <div style={{ overflowX: 'auto', whiteSpace: 'nowrap', paddingBottom: '6px' }} className="scrollbar-hidden">
                        <div className="d-inline-flex gap-2">
                          {materials.map((mat) => (
                            <button
                              key={mat.id}
                              onClick={() => setMaterialType(mat.id)}
                              style={{
                                backgroundColor: materialType === mat.id ? '#eba10e' : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'),
                                color: materialType === mat.id ? '#000' : (isDark ? '#fff' : '#1e293b'),
                                border: 'none',
                                borderRadius: '8px',
                                padding: '6px 12px',
                                fontSize: '0.75rem',
                                fontWeight: 'bold',
                                cursor: 'pointer'
                              }}
                            >
                              {mat.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Glassmorphism Control Panel */}
          <div className="col-lg-5 d-none d-lg-flex flex-column justify-content-between">
            <div
              style={{
                background: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
                borderRadius: '16px',
                border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
                padding: '24px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: isDark ? '0 10px 30px rgba(0,0,0,0.2)' : '0 10px 30px rgba(0,0,0,0.05)'
              }}
            >
              <div>
                <h4 className="oswald text-uppercase text-warning mb-4" style={{ fontSize: '1.25rem', letterSpacing: '1px' }}>
                  Design Customizer
                </h4>

                {/* 1. Time of Day Mode */}
                <div className="mb-4">
                  <label className="d-block mb-2 text-uppercase oswald fs-12 ls-md" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#64748b' }}>
                    1. Select Environment Lighting
                  </label>
                  <div className="d-flex flex-wrap gap-2">
                    {lightingModes.map((mode) => (
                      <div
                        key={mode.id}
                        onClick={() => setTimeOfDay(mode.id)}
                        role="button"
                        style={{
                          backgroundColor: timeOfDay === mode.id ? '#eba10e' : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'),
                          color: timeOfDay === mode.id ? '#000' : (isDark ? '#fff' : '#1e293b'),
                          border: 'none',
                          borderRadius: '8px',
                          transition: 'all 0.2s ease',
                          fontSize: '0.8rem',
                          fontWeight: 'bold',
                          flexGrow: 1,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '8px 16px',
                          gap: '6px'
                        }}
                      >
                        <span style={{ fontSize: '1.1rem' }}>{mode.icon}</span>
                        {mode.name}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Wall Colors as Premium Swatches - Separate Line */}
                <div className="mb-4">
                  <label className="d-block mb-2 text-uppercase oswald fs-12 ls-md" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#64748b' }}>
                    2. Paint: <span className="text-warning text-none">{colors.find(c => c.hex === wallColor)?.name || 'Ultra White'}</span>
                  </label>
                  <div className="d-flex flex-wrap gap-2">
                    {colors.map((color) => (
                      <div
                        key={color.hex}
                        onClick={() => setWallColor(color.hex)}
                        role="button"
                        title={color.name}
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          backgroundColor: color.hex,
                          border: wallColor === color.hex ? '3px solid #eba10e' : `2px solid ${isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)'}`,
                          transition: 'all 0.2s',
                          boxShadow: wallColor === color.hex ? '0 0 10px rgba(235, 161, 14, 0.4)' : 'none',
                          flexShrink: 0,
                          cursor: 'pointer'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* 3. Accent Materials as Compact Pills - Separate Line */}
                <div className="mb-4">
                  <label className="d-block mb-2 text-uppercase oswald fs-12 ls-md" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#64748b' }}>
                    3. Accent Material
                  </label>
                  <div className="d-flex flex-wrap gap-2">
                    {materials.map((mat) => (
                      <div
                        key={mat.id}
                        onClick={() => setMaterialType(mat.id)}
                        role="button"
                        style={{
                          backgroundColor: materialType === mat.id ? '#eba10e' : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'),
                          color: materialType === mat.id ? '#000' : (isDark ? '#fff' : '#1e293b'),
                          border: 'none',
                          borderRadius: '6px',
                          fontSize: '0.75rem',
                          fontWeight: 'bold',
                          transition: 'all 0.2s',
                          flexGrow: 1,
                          textAlign: 'center',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '6px 12px'
                        }}
                      >
                        {mat.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Quick Call To Action */}
              <div
                style={{
                  borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                  paddingTop: '15px',
                  marginTop: '15px'
                }}
              >
                <p className="fs-12 mb-2" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#64748b' }}>Want a custom 3D elevation design for your plot?</p>
                <a
                  href="https://wa.me/919361740635?text=Hi%20Unique%20Constructions,%20I%20am%20interested%20in%20creating%20a%20custom%203D%20Elevation%20for%20my%20house."
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-warning w-100 py-2 rounded-pill d-flex align-items-center justify-content-center gap-2"
                  style={{
                    backgroundColor: '#eba10e',
                    border: 'none',
                    fontWeight: 'bold',
                    color: '#000',
                    transition: 'all 0.3s',
                    fontSize: '0.9rem'
                  }}
                >
                  💬 Order Custom 3D Elevation
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThreeDShowcase;
