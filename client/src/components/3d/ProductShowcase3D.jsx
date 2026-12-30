import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

function PedestalRing() {
  const ref = useRef();
  const ref2 = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.45;
    if (ref2.current) ref2.current.rotation.z -= delta * 0.3;
  });
  return (
    <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.35}>
      <group rotation={[1.22, 0, 0]} position={[0, -0.9, 0]}>
        <mesh ref={ref}>
          <torusGeometry args={[2.3, 0.055, 16, 96]} />
          <meshStandardMaterial color="#22C55E" emissive="#16A34A" emissiveIntensity={0.6} metalness={0.6} roughness={0.25} />
        </mesh>
        <mesh ref={ref2}>
          <torusGeometry args={[2.65, 0.03, 14, 96]} />
          <meshStandardMaterial color="#FACC15" emissive="#EAB308" emissiveIntensity={0.55} metalness={0.85} roughness={0.18} />
        </mesh>
      </group>
    </Float>
  );
}

export default function ProductShowcase3D({ className = '' }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 6.2], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[3, 4, 4]} intensity={1.4} color="#FACC15" />
        <pointLight position={[-3, -2, 3]} intensity={1.4} color="#22C55E" />
        <PedestalRing />
        <Sparkles count={28} scale={6} size={2.2} speed={0.3} color="#FACC15" />
      </Canvas>
    </div>
  );
}
