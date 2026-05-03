'use client';

import { Html } from '@react-three/drei';

export default function IslandTitle({ title }) {
  return (
    <Html position={[0, 5, 0]} center transform sprite zIndexRange={[100, 0]}>
      <div className="flex flex-col items-center pointer-events-none">
        <div className="px-6 py-3 rounded-full bg-slate-900/40 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] whitespace-nowrap transition-transform duration-300 hover:scale-105">
          <span className="text-white font-bold tracking-wide drop-shadow-md text-xl">{title}</span>
        </div>
        {/* Connecting Line */}
        <div className="w-[2px] h-16 bg-gradient-to-b from-white/50 to-transparent mt-2 rounded-full" />
      </div>
    </Html>
  );
}
