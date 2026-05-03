'use client';

import { Canvas } from '@react-three/fiber';
import { ScrollControls, Environment } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import Atmosphere from './Atmosphere';
import FlightCameraScroll from './FlightCameraScroll';
import Island from './Island';
import { useEffect, useState } from 'react';

export default function Scene() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch('/articles/index.json')
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error('Failed to load articles', err));
  }, []);

  if (articles.length === 0) return null;

  return (
    <div className="w-full h-full fixed inset-0 z-0 bg-[#87CEEB]">
      <Canvas shadows>
        <ScrollControls pages={articles.length + 1} damping={0.25}>
          <Atmosphere />
          <FlightCameraScroll articles={articles} />
          
          {/* Render Islands */}
          {articles.map((article) => (
            <Island key={article.slug} article={article} />
          ))}
        </ScrollControls>

        {/* Post-Processing */}
        <EffectComposer>
          <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
