import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';

function AnimatedMachine() {
  const meshRef = useRef();
  
  // Subtle continuous rotation
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.5}>
        <dodecahedronGeometry args={[1, 0]} />
        {/* MeshDistortMaterial gives it a premium, "alive" tech feel */}
        <MeshDistortMaterial 
          color="#468585" 
          emissive="#468585"
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.8}
          distort={0.2}
          speed={1.5}
        />
      </mesh>
      {/* Base Platform */}
      <mesh position={[0, -1.8, 0]} receiveShadow>
        <cylinderGeometry args={[1.5, 1.5, 0.1, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>
    </Float>
  );
}

export default function DigitalTwin() {
  return (
    <div className="w-full h-[500px] md:h-[600px] relative">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} shadows>
        {/* Premium Lighting Setup */}
        <ambientLight intensity={0.5} />
        <spotLight position={[5, 5, 5]} angle={0.3} penumbra={1} intensity={2} castShadow />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#468585" />
        
        <AnimatedMachine />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}