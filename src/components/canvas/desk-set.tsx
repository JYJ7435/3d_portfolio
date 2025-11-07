import { OrbitControls } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Dispatch, SetStateAction, useRef } from 'react';
import * as THREE from 'three';
import CameraAnimation from './camera-animation';
import ClickHandModel from './click-hand-model';
import ClickModel from './click-model';
import DeskModel from './desk-model';
import MackBookModel from './macbook-model';
import MouseModel from './mouse-model';
import NoteModel from './note-model';
import StarbucksModel from './starbucks-model';

interface Props {
  isZoom: boolean;
  setIsZoom: Dispatch<SetStateAction<boolean>>;
}

function DeskSet({ isZoom, setIsZoom }: Props) {
  const clickRef = useRef<THREE.Object3D>(null);

  useFrame((state) => {
    if (!clickRef.current) return;

    if (!isZoom) {
      const time = state.clock.getElapsedTime();

      clickRef.current.position.y = Math.sin(time * 4.5) * 0.8;
    } else {
      clickRef.current.position.y = 0;
    }
  });

  return (
    <>
      <group position={[0, 2, 1]}>
        <MackBookModel setIsZoom={setIsZoom} isZoom={isZoom} />
        {!isZoom && (
          <>
            <DeskModel />
            <MouseModel />
            <StarbucksModel />
            <NoteModel />
            <group ref={clickRef}>
              <ClickHandModel />
              <ClickModel />
            </group>
          </>
        )}
        <OrbitControls
          enablePan={false}
          target={[0, 30, -10]}
          enableZoom={false}
          enableRotate={false}
          maxDistance={55}
          maxPolarAngle={Math.PI / 2}
          minAzimuthAngle={-Math.PI / 2}
          maxAzimuthAngle={Math.PI / 2}
        />
      </group>

      <CameraAnimation isZoom={isZoom} />
    </>
  );
}

export default DeskSet;
