'use client';

import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { Sparkles, Terminal, Cpu, Info } from 'lucide-react';

interface TechNodeData {
  name: string;
  category: string;
  level?: string;
  angle: number;
  radius: number;
  yOffset: number;
  speed: number;
}

const TECH_ITEMS: TechNodeData[] = [
  { name: 'TypeScript', category: 'Language', angle: 0, radius: 4.2, yOffset: 0.8, speed: 0.4 },
  { name: 'JavaScript', category: 'Language', angle: 1.1, radius: 3.8, yOffset: -0.6, speed: 0.35 },
  { name: 'React', category: 'Frontend', angle: 2.2, radius: 4.5, yOffset: 0.4, speed: 0.45 },
  { name: 'Next.js', category: 'Frontend', angle: 3.3, radius: 3.6, yOffset: -0.9, speed: 0.38 },
  { name: 'Tailwind CSS', category: 'Frontend', angle: 4.4, radius: 4.3, yOffset: 1.1, speed: 0.42 },
  { name: 'Node.js', category: 'Backend', angle: 5.5, radius: 3.9, yOffset: -0.3, speed: 0.33 },
  { name: 'Express.js', category: 'Backend', angle: 0.7, radius: 4.6, yOffset: 0.9, speed: 0.4 },
  { name: 'MongoDB', category: 'Database', angle: 1.8, radius: 4.0, yOffset: -1.1, speed: 0.36 },
  { name: 'HTML / CSS', category: 'Frontend', angle: 2.9, radius: 3.7, yOffset: 0.5, speed: 0.44 },
  { name: 'Python (Basic)', category: 'Language', angle: 4.0, radius: 4.4, yOffset: -0.5, speed: 0.32 },
  { name: 'Java (Basic)', category: 'Language', angle: 5.1, radius: 4.1, yOffset: 0.7, speed: 0.37 },
  { name: 'Meta Ads', category: 'Marketing', angle: 2.7, radius: 4.7, yOffset: -0.8, speed: 0.39 },
  { name: 'VS Code', category: 'Tools', angle: 3.8, radius: 3.5, yOffset: 1.2, speed: 0.41 },
  { name: 'Microsoft Excel', category: 'Tools', angle: 4.9, radius: 4.5, yOffset: -0.4, speed: 0.34 },
];

function OrbitingTechNode({
  tech,
  onSelect,
  isSelected,
}: {
  tech: TechNodeData;
  onSelect: (name: string) => void;
  isSelected: boolean;
}) {
  const meshRef = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState(false);
  const currentAngle = useRef(tech.angle);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const speedMult = hovered ? 0.05 : 1;
    currentAngle.current += delta * tech.speed * 0.4 * speedMult;

    const x = Math.cos(currentAngle.current) * tech.radius;
    const z = Math.sin(currentAngle.current) * tech.radius;

    meshRef.current.position.x = x;
    meshRef.current.position.z = z;
    meshRef.current.position.y = tech.yOffset + Math.sin(state.clock.elapsedTime * 1.5 + tech.angle) * 0.2;
  });

  return (
    <group ref={meshRef}>
      {/* 3D Orb Satellite */}
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => onSelect(tech.name)}
        scale={hovered || isSelected ? 1.4 : 1}
      >
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial
          color={hovered || isSelected ? '#FFFFFF' : '#A855F7'}
          emissive={hovered || isSelected ? '#C084FC' : '#7E22CE'}
          emissiveIntensity={hovered || isSelected ? 2 : 0.8}
        />
      </mesh>

      {/* HTML 3D Floating Badge */}
      <Html
        position={[0, 0.4, 0]}
        center
        distanceFactor={10}
        zIndexRange={[100, 0]}
      >
        <div
          onClick={() => onSelect(tech.name)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className={`cursor-pointer whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all duration-300 select-none ${
            hovered || isSelected
              ? 'bg-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.9)] scale-110 border border-white'
              : 'bg-black/70 backdrop-blur-md text-purple-200 border border-purple-500/40 hover:border-purple-400'
          }`}
        >
          {tech.name}
        </div>
      </Html>
    </group>
  );
}

function ReactorCore() {
  const coreRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.8;
      coreRef.current.rotation.x += delta * 0.3;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.6;
    }
  });

  return (
    <group>
      {/* Inner Pulsing Core */}
      <Sphere ref={coreRef} args={[1, 32, 32]}>
        <meshStandardMaterial
          color="#9333EA"
          emissive="#A855F7"
          emissiveIntensity={1.8}
          wireframe
        />
      </Sphere>

      {/* Outer Gyro Energy Ring */}
      <mesh ref={ringRef} scale={1.8}>
        <torusGeometry args={[1, 0.03, 16, 80]} />
        <meshBasicMaterial color="#38BDF8" wireframe />
      </mesh>

      {/* Core Glow Light */}
      <pointLight distance={10} intensity={3} color="#C084FC" />
    </group>
  );
}

export const Skills3DOrbit: React.FC = () => {
  const [activeTech, setActiveTech] = useState<string>('TypeScript');

  return (
    <div className="relative w-full py-6 flex flex-col items-center">
      {/* Interactive 3D Canvas Viewport */}
      <div className="w-full h-[480px] sm:h-[540px] relative rounded-3xl overflow-hidden glass-panel border border-purple-500/30 bg-[#07060D]/90 shadow-2xl">
        
        {/* Top HUD Bar */}
        <div className="absolute top-4 left-6 right-6 z-20 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 text-xs font-mono text-purple-300">
            <Cpu className="w-4 h-4 text-purple-400 animate-pulse" />
            <span>3D REACTOR ORBIT // INTERACTIVE SKILLS MATRIX</span>
          </div>
          <div className="text-[10px] font-mono text-zinc-400 bg-black/60 px-3 py-1 rounded-full border border-white/10 hidden sm:block">
            HOVER OR CLICK SATELLITES TO INSPECT
          </div>
        </div>

        <Canvas
          camera={{ position: [0, 4, 9], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[0, 0, 0]} intensity={2.5} color="#A855F7" />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#FFFFFF" />

          {/* Central Energy Reactor */}
          <ReactorCore />

          {/* Orbiting Satellite Nodes */}
          {TECH_ITEMS.map((tech) => (
            <OrbitingTechNode
              key={tech.name}
              tech={tech}
              isSelected={activeTech === tech.name}
              onSelect={(name) => setActiveTech(name)}
            />
          ))}
        </Canvas>

        {/* Selected Skill HUD Overlay at Bottom */}
        <div className="absolute bottom-4 left-4 right-4 z-20 p-4 rounded-2xl bg-[#0F0E18]/90 backdrop-blur-xl border border-purple-500/40 shadow-2xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600/30 border border-purple-500/50 flex items-center justify-center text-purple-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono text-purple-400 uppercase">Selected Technology</div>
              <div className="text-lg font-extrabold text-white">{activeTech}</div>
            </div>
          </div>
          <div className="text-xs font-mono text-zinc-300 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
            Verified Stack Proficiency &bull; TripMozy &amp; Academic Projects
          </div>
        </div>
      </div>
    </div>
  );
};
