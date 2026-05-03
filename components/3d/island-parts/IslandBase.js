'use client';

export default function IslandBase({ layers, bottomSpikes, biome, hovered }) {
  return (
    <>
      {/* Island Layers */}
      {layers.map((geom, i) => (
        <mesh key={`layer-${i}`} geometry={geom} castShadow receiveShadow>
          <meshPhysicalMaterial 
            color={hovered ? biome.hoverColor : biome.baseColor} 
            flatShading 
            roughness={0.8} 
            clearcoat={0.1} 
          />
        </mesh>
      ))}

      {/* Bottom Spikes */}
      {bottomSpikes.map((geom, i) => (
        <mesh key={`spike-${i}`} geometry={geom} castShadow receiveShadow>
          <meshPhysicalMaterial 
            color={biome.bottomColor} 
            flatShading 
            roughness={0.9} 
          />
        </mesh>
      ))}
    </>
  );
}
