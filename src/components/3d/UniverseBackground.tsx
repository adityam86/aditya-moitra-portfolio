'use client';

import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// 1. Cosmic Purple Particle Swarm with Depth Attenuation
function ParticleField({ count = 1800 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null!);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const color1 = new THREE.Color('#A855F7');
    const color2 = new THREE.Color('#8B5CF6');
    const color3 = new THREE.Color('#C084FC');
    const color4 = new THREE.Color('#38BDF8');

    for (let i = 0; i < count; i++) {
      const radius = 10 + Math.random() * 35;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 70;

      pos[i * 3] = radius * Math.cos(theta);
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;

      const mixed = color1.clone().lerp(
        Math.random() > 0.7 ? color4 : Math.random() > 0.4 ? color2 : color3,
        Math.random()
      );
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.035;
    pointsRef.current.rotation.x += delta * 0.015;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.11}
        vertexColors
        transparent
        opacity={0.75}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// 2. Realistic Chrome Relics with High Specularity & Physical Reflectivity
function FloatingChromeStructures() {
  const mesh1 = useRef<THREE.Mesh>(null!);
  const mesh2 = useRef<THREE.Mesh>(null!);
  const mesh3 = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (mesh1.current) {
      mesh1.current.rotation.x += delta * 0.2;
      mesh1.current.rotation.y += delta * 0.25;
    }
    if (mesh2.current) {
      mesh2.current.rotation.y += delta * 0.15;
      mesh2.current.rotation.z += delta * 0.2;
    }
    if (mesh3.current) {
      mesh3.current.rotation.x += delta * 0.18;
      mesh3.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group>
      {/* Upper-left Chrome Icosahedron */}
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1.5}>
        <mesh ref={mesh1} position={[-14, 8, -12]} scale={1.8}>
          <icosahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            metalness={0.98}
            roughness={0.06}
            clearcoat={1.0}
            clearcoatRoughness={0.08}
            emissive="#7E22CE"
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>

      {/* Mid-right Chrome Torus */}
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
        <mesh ref={mesh2} position={[15, -6, -15]} scale={2}>
          <torusGeometry args={[1, 0.35, 16, 50]} />
          <meshPhysicalMaterial
            color="#F1F5F9"
            metalness={0.96}
            roughness={0.08}
            clearcoat={1.0}
            emissive="#A855F7"
            emissiveIntensity={0.3}
          />
        </mesh>
      </Float>

      {/* Deep Center Dodecahedron */}
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh ref={mesh3} position={[0, -18, -20]} scale={2.6}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#E0E7FF"
            metalness={0.98}
            roughness={0.05}
            clearcoat={1.0}
            emissive="#6366F1"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>
    </group>
  );
}

// 3. Continuous GSAP ScrollTrigger Camera Choreography
function ChoreographedCameraController() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const scrollData = useRef({
    x: 0,
    y: 0,
    z: 12,
    lookY: 0,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // GSAP ScrollTrigger Choreography across document scroll
    const trigger = ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress;

        // Choreographed Camera Trajectory:
        // p = 0.0 - 0.2 (Hero): Centered at [0, 0, 12]
        // p = 0.2 - 0.4 (About): Pans right, camera moves slightly in [x: 1.5, y: -4, z: 11]
        // p = 0.4 - 0.6 (Experience & Skills): Tilts down [x: -1, y: -10, z: 10]
        // p = 0.6 - 0.8 (Projects Carousel): Aligns center [x: 0, y: -16, z: 9]
        // p = 0.8 - 1.0 (Contact): Pulls back for grand finale [x: 0, y: -24, z: 13]
        scrollData.current.x = Math.sin(p * Math.PI * 2) * 2.2;
        scrollData.current.y = -p * 24;
        scrollData.current.z = 12 - Math.sin(p * Math.PI) * 3;
        scrollData.current.lookY = -p * 24 + (p > 0.5 ? 1 : 0);
      },
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      trigger.kill();
    };
  }, []);

  useFrame((state, delta) => {
    const smooth = 3.5 * delta;

    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      scrollData.current.x + mouse.current.x * 1.5,
      smooth
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      scrollData.current.y + mouse.current.y * 1.2,
      smooth
    );
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      scrollData.current.z,
      smooth
    );

    camera.lookAt(
      mouse.current.x * 0.8,
      scrollData.current.lookY,
      0
    );
  });

  return null;
}

export const UniverseBackground: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="fixed inset-0 pointer-events-none bg-[#040406] -z-50" />
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none -z-50 overflow-hidden bg-[#040406]">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={['#040406']} />
        <fogExp2 attach="fog" args={['#040406', 0.022]} />

        {/* Ambient & Volumetric Spotlights */}
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={2.2} color="#A855F7" />
        <pointLight position={[-10, -10, -5]} intensity={1.8} color="#8B5CF6" />
        <directionalLight position={[0, 15, 5]} intensity={2.4} color="#FFFFFF" />

        {/* Particle Cosmos */}
        <ParticleField count={1800} />

        {/* 3D Floating Chrome Structures */}
        <FloatingChromeStructures />

        {/* Continuous GSAP Camera Controller */}
        <ChoreographedCameraController />
      </Canvas>
    </div>
  );
};
