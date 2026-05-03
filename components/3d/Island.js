'use client';

import { useState, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useStore } from '@/store/useStore';

// Components
import IslandBase from './island-parts/IslandBase';
import IslandProps from './island-parts/IslandProps';
import IslandTitle from './island-parts/IslandTitle';

// Constants & Helpers
import { useIslandGeneration } from '@/hooks/useIslandGeneration';

export default function Island({ article }) {
  const { position, seed, title } = article;
  const setSelectedArticle = useStore((state) => state.setSelectedArticle);
  const [hovered, setHovered] = useState(false);

  // Custom hook for procedural generation logic
  const generation = useIslandGeneration(seed);
  
  // Assembly animation based on distance from camera
  const meshRef = useRef();
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Calculate distance to camera
    const distance = state.camera.position.distanceTo(new THREE.Vector3(...position));
    const isNear = distance < 25;
    
    // Animate scale and Y offset
    const targetScale = hovered ? 1.05 : (isNear ? 1 : 0.01);
    const targetY = isNear ? 0 : -5;
    
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 5 * delta);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 3 * delta);
  });

  const handleClick = (e) => {
    e.stopPropagation();
    setSelectedArticle(article);
  };

  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group
          ref={meshRef}
          onClick={handleClick}
          onPointerOver={() => {
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
        >
          <IslandBase 
            layers={generation.layers} 
            bottomSpikes={generation.bottomSpikes} 
            biome={generation.biome} 
            hovered={hovered} 
          />
          
          <IslandProps 
            trees={generation.trees} 
            rocks={generation.rocks} 
            biome={generation.biome} 
          />

          <IslandTitle title={title} />
        </group>
      </Float>
    </group>
  );
}
