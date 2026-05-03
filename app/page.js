import Scene from '@/components/3d/Scene';
import ArticleOverlay from '@/components/ui/ArticleOverlay';
import IntroOverlay from '@/components/ui/IntroOverlay';

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black">
      {/* 3D Canvas Context */}
      <Scene />
      
      {/* 2D Overlay Context */}
      <IntroOverlay />
      <ArticleOverlay />
    </main>
  );
}
