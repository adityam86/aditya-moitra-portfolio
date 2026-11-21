'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Environment } from '@react-three/drei';
import * as THREE from 'three';

function ChromeCoreSculpture() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const ringRef1 = useRef<THREE.Mesh>(null!);
  const ringRef2 = useRef<THREE.Mesh>(null!);
  const mouse = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, state.pointer.x, 0.08);
    mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, state.pointer.y, 0.08);

    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4 + mouse.current.y * 0.03;
      meshRef.current.rotation.y += delta * 0.6 + mouse.current.x * 0.04;
      meshRef.current.position.x = mouse.current.x * 0.4;
      meshRef.current.position.y = mouse.current.y * 0.4;
    }

    if (ringRef1.current) {
      ringRef1.current.rotation.z += delta * 0.8;
      ringRef1.current.rotation.x += delta * 0.3;
    }

    if (ringRef2.current) {
      ringRef2.current.rotation.z -= delta * 0.6;
      ringRef2.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group>
      {/* Central Floating Chrome Torus Knot Sculpture with Physical Clearcoat */}
      <Float speed={2.5} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh ref={meshRef} scale={1.25}>
          <torusKnotGeometry args={[1, 0.32, 128, 32, 2, 3]} />
          <meshPhysicalMaterial
            color="#F8FAFC"
            metalness={0.98}
            roughness={0.06}
            clearcoat={1.0}
            clearcoatRoughness={0.08}
            reflectivity={1.0}
            emissive="#7E22CE"
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>

      {/* Orbiting Futuristic Gyro Ring 1 */}
      <mesh ref={ringRef1} scale={2.15}>
        <torusGeometry args={[1, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#C084FC"
          emissive="#A855F7"
          emissiveIntensity={1.2}
          wireframe={false}
        />
      </mesh>

      {/* Orbiting Futuristic Gyro Ring 2 */}
      <mesh ref={ringRef2} scale={2.45} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1, 0.015, 16, 100]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#8B5CF6"
          emissiveIntensity={1.0}
        />
      </mesh>

      {/* Pulsing Inner Core Energy */}
      <Sphere args={[0.5, 32, 32]}>
        <meshBasicMaterial color="#A855F7" wireframe />
      </Sphere>
    </group>
  );
}

export const HeroSculpture: React.FC = () => {
  return (
    <div className="w-full h-[320px] sm:h-[400px] lg:h-[460px] relative">
      <div className="absolute inset-0 bg-radial-gradient from-purple-600/20 via-transparent to-transparent blur-2xl pointer-events-none" />

      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={2.8} color="#FFFFFF" />
        <pointLight position={[-4, -4, -2]} intensity={2.5} color="#A855F7" />
        <pointLight position={[4, 4, 2]} intensity={2} color="#38BDF8" />

        <ChromeCoreSculpture />
      </Canvas>
    </div>
  );
};
