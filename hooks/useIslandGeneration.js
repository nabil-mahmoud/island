'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { BIOMES } from '@/constants/biomes';

export function useIslandGeneration(seed) {
  return useMemo(() => {
    const state = { currentSeed: seed };
    const random = () => {
      const r = THREE.MathUtils.seededRandom(state.currentSeed);
      state.currentSeed += 1;
      return r;
    };

    // Pick Biome
    const biomeIndex = Math.floor(random() * BIOMES.length);
    const biome = BIOMES[biomeIndex];

    // 1. Generate Base Layers
    const layers = [];
    const numLayers = 2 + Math.floor(random() * 2); 
    let currentRadius = 3 + random() * 2;
    const baseRadius = currentRadius;
    let currentY = 0;
    let topRadius = currentRadius;

    for (let l = 0; l < numLayers; l++) {
      const shape = new THREE.Shape();
      const numPoints = 8 + Math.floor(random() * 4);
      for (let i = 0; i < numPoints; i++) {
        const angle = (i / numPoints) * Math.PI * 2;
        const r = currentRadius * (0.8 + random() * 0.4);
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        if (i === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      }

      const depth = 0.5 + random() * 0.5;
      const extrudeSettings = {
        depth,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.1,
        bevelThickness: 0.1,
      };

      const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geometry.rotateX(-Math.PI / 2);
      geometry.translate(0, currentY, 0);
      geometry.computeVertexNormals();

      layers.push(geometry);

      topRadius = currentRadius;
      currentY += depth;
      currentRadius *= (0.6 + random() * 0.2); 
    }

    // 2. Generate Bottom Spikes
    const bottomSpikes = [];
    const numSpikes = 3 + Math.floor(random() * 4);
    for (let i = 0; i < numSpikes; i++) {
      const angle = random() * Math.PI * 2;
      const r = random() * (baseRadius * 0.6);
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const length = 1 + random() * 2.5;
      const thickness = 1 + random() * 1.5;

      const geom = new THREE.ConeGeometry(thickness, length, 4);
      geom.rotateX(Math.PI); 
      geom.translate(x, -length / 2, z);
      bottomSpikes.push(geom);
    }

    // 3. Generate Trees
    const numTrees = 2 + Math.floor(random() * 4);
    const trees = [];
    for (let i = 0; i < numTrees; i++) {
      const angle = random() * Math.PI * 2;
      const r = random() * (topRadius * 0.7);
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const scale = 0.5 + random() * 0.6;
      trees.push({ position: [x, currentY, z], scale });
    }

    // 4. Generate Rocks
    const numRocks = 2 + Math.floor(random() * 3);
    const rocks = [];
    for (let i = 0; i < numRocks; i++) {
      const angle = random() * Math.PI * 2;
      const r = random() * (topRadius * 0.8);
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const scale = 0.3 + random() * 0.4;
      const rotation = [random() * Math.PI * 2, random() * Math.PI * 2, random() * Math.PI * 2];
      rocks.push({ position: [x, currentY, z], scale, rotation });
    }

    return { layers, bottomSpikes, trees, rocks, biome };
  }, [seed]);
}
