import { Environment } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Dispatch, SetStateAction, Suspense, useEffect, useState } from 'react';
import LoadingProgress from '@/components/loading-progress';
import useLoaded from '@/hooks/useLoaded';
import DeskSet from './desk-set';

interface Props {
  isZoom: boolean;
  setIsZoom: Dispatch<SetStateAction<boolean>>;
}

function CanvasComponents({ isZoom, setIsZoom }: Props) {
  const { progress, isDone } = useLoaded();
  const [canvasVisible, setCanvasVisible] = useState(false);

  useEffect(() => {
    if (isDone) {
      const timer = setTimeout(() => {
        setCanvasVisible(true);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [isDone]);

  const opacitySet = canvasVisible ? 1 : 0;

  return (
    <>
      {!isDone && <LoadingProgress progress={progress} />}
      <Canvas
        style={{
          width: '100%',
          height: '100%',
          opacity: opacitySet,
          transition: 'opacity 0.3s ease-in-out',
        }}
        onPointerMissed={() => {
          if (isZoom) setIsZoom(false);
        }}
        camera={{
          fov: 65,
          near: 0.1,
          far: 200,
        }}
        shadows
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 5, 5]} intensity={1.5} />

          <DeskSet setIsZoom={setIsZoom} isZoom={isZoom} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </>
  );
}

export default CanvasComponents;
