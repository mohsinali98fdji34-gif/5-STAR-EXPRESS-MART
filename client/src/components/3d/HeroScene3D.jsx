import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function FloatingGem({ position, color, emissive, scale = 0.4, speed = 1.6, shape = 'octa' }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.45;
      ref.current.rotation.x += delta * 0.25;
    }
  });
  return (
    <Float speed={speed} rotationIntensity={0.45} floatIntensity={0.85} position={position}>
      <mesh ref={ref} scale={scale}>
        {shape === 'torus' ? (
          <torusGeometry args={[0.9, 0.28, 16, 48]} />
        ) : shape === 'icosa' ? (
          <icosahedronGeometry args={[1, 0]} />
        ) : (
          <octahedronGeometry args={[1, 0]} />
        )}
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.45}
          metalness={0.65}
          roughness={0.2}
          transparent
          opacity={0.92}
        />
      </mesh>
    </Float>
  );
}

function FloatingStar({ position, scale = 0.45 }) {
  const ref = useRef();
  const starShape = useMemo(() => {
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 1 : 0.44;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    s.closePath();
    return s;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.7;
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.9} position={position}>
      <mesh ref={ref} scale={scale}>
        <extrudeGeometry args={[starShape, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 2 }]} />
        <meshStandardMaterial
          color="#FACC15"
          emissive="#B45309"
          emissiveIntensity={0.35}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene3D({ className = '' }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 7], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#FFFFFF" />
        <pointLight position={[-4, 2, 3]} intensity={1.4} color="#22C55E" />
        <pointLight position={[4, -2, 2]} intensity={1.2} color="#FACC15" />

        <FloatingStar position={[-3.8, 1.7, -0.5]} scale={0.42} />
        <FloatingStar position={[3.6, 1.9, -1]} scale={0.34} />
        <FloatingGem position={[4.1, -1.3, -0.6]} color="#22C55E" emissive="#064E3B" scale={0.48} shape="torus" />
        <FloatingGem position={[-3.4, -1.8, -1.2]} color="#16A34A" emissive="#052E16" scale={0.38} shape="icosa" />
        <FloatingGem position={[0.6, 2.3, -1.6]} color="#4ADE80" emissive="#064E3B" scale={0.28} shape="octa" />

        <Sparkles count={40} scale={[9, 5, 4]} size={2.4} speed={0.35} color="#FACC15" />
        <Sparkles count={30} scale={[10, 6, 4]} size={2} speed={0.28} color="#4ADE80" />
      </Canvas>
    </div>
  );
}
