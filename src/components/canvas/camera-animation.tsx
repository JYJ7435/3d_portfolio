import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

interface Props {
  isZoom: boolean;
}

function CameraAnimation({ isZoom }: Props) {
  const { camera } = useThree();
  const initialized = useRef(false);
  const defaultPosition = new THREE.Vector3(15, 35, 20);

  const zoomPos = useRef(new THREE.Vector3(0, 33, 16));

  useFrame(() => {
    if (!initialized.current) {
      initialized.current = true;
      return;
    }

    if (isZoom) {
      camera.position.lerp(zoomPos.current, 0.02);
    } else {
      camera.position.lerp(defaultPosition, 0.02);
    }
  });

  return null;
}

export default CameraAnimation;
