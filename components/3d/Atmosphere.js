'use client';

import { useFrame } from '@react-three/fiber';
import { useScroll, Sky } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

const PARTICLE_POSITIONS = new Float32Array(3000).map(() => (Math.random() - 0.5) * 100);

export default function Atmosphere() {
  const scroll = useScroll();
  const lightRef = useRef();
  const skyRef = useRef();

  useFrame(() => {
    const offset = scroll.offset; // 0 to 1

    // Calculate sun position based on scroll (arc from East to West)
    const angle = (offset * Math.PI) - (Math.PI / 6); 
    const x = Math.cos(angle) * 100;
    const y = Math.sin(angle) * 100;
    const z = -50;

    // Update Sky sunPosition uniform imperatively
    if (skyRef.current && skyRef.current.material) {
      skyRef.current.material.uniforms.sunPosition.value.set(x, y, z);
    }

    // Dynamic light intensity and color
    if (lightRef.current) {
      lightRef.current.position.set(x, y, z);
      
      const intensity = Math.max(0.1, Math.sin(angle) * 1.5);
      lightRef.current.intensity = intensity;
      
      const dayColor = new THREE.Color('#ffffff');
      const sunsetColor = new THREE.Color('#ff7e33');
      const nightColor = new THREE.Color('#1e1b4b');
      
      let targetColor = dayColor;
      if (y < 20 && x > 0) targetColor = sunsetColor;
      if (y < 0) targetColor = nightColor;
      
      lightRef.current.color.lerp(targetColor, 0.05);
    }
  });

  return (
    <>
      <Sky 
        ref={skyRef}
        turbidity={0.1}
        rayleigh={0.5}
      />
      <directionalLight 
        ref={lightRef}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      
      <ambientLight intensity={0.1} />

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={1000}
            array={PARTICLE_POSITIONS}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.3} sizeAttenuation />
      </points>
    </>
  );
}
