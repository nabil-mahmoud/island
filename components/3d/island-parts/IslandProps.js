'use client';

import { Sparkles } from '@react-three/drei';

export default function IslandProps({ trees, rocks, biome }) {
  return (
    <>
      {/* Trees / Crystals */}
      {trees.map((tree, i) => (
        <group key={`tree-${i}`} position={tree.position} scale={tree.scale}>
          {biome.name === 'Crystal' ? (
            <mesh position={[0, 1, 0]} castShadow receiveShadow>
              <octahedronGeometry args={[0.5, 0]} />
              <meshPhysicalMaterial 
                color={biome.leafColor} 
                flatShading 
                roughness={0.1} 
                transmission={0.9} 
                thickness={0.5} 
              />
            </mesh>
          ) : (
            <>
              {/* Trunk */}
              <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.1, 0.15, 0.8, 5]} />
                <meshPhysicalMaterial color={biome.trunkColor} flatShading roughness={0.9} />
              </mesh>
              {/* Leaves */}
              <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
                <coneGeometry args={[0.6, 1.5, 5]} />
                <meshPhysicalMaterial color={biome.leafColor} flatShading roughness={0.8} />
              </mesh>
            </>
          )}
        </group>
      ))}

      {/* Rocks */}
      {rocks.map((rock, i) => (
        <mesh key={`rock-${i}`} position={rock.position} scale={rock.scale} rotation={rock.rotation} castShadow receiveShadow>
          <icosahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial color={biome.rockColor} flatShading roughness={0.4} clearcoat={0.5} />
        </mesh>
      ))}

      {/* Sparkles */}
      <Sparkles count={40} scale={8} size={2} speed={0.4} opacity={0.4} color={biome.sparkleColor} />
    </>
  );
}
