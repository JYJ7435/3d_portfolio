import { Html, useGLTF } from '@react-three/drei';
import { ThreeEvent } from '@react-three/fiber';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

interface Props {
  setIsZoom: Dispatch<SetStateAction<boolean>>;
  isZoom: boolean;
}

function MackBookModel({ setIsZoom, isZoom }: Props) {
  const { scene } = useGLTF('/3d-model/macbook.glb');

  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'default';
  }, [hovered]);

  return (
    <>
      <primitive
        object={scene}
        scale={isZoom ? 3 : 1}
        position={isZoom ? [0, -17, -11] : [-20, 20, -60]}
        rotation={isZoom ? [0.22, 0, 0] : [0, 0, 0]}
        onPointerDown={(e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          if (!isZoom) {
            const iframe = document.getElementById(
              'iframe'
            ) as HTMLIFrameElement;
            iframe.contentWindow?.postMessage({ booting: true }, '*');
            setIsZoom(true);
          }
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <Html
          pointerEvents="none"
          rotation={[-0.348, 0, 0]}
          position={[0, 11.7, -16.938]}
          distanceFactor={9}
          transform
          occlude
        >
          <div
            style={{
              width: '1530px',
              height: '990px',
              borderRadius: '20px',
              backgroundColor: '#fff',
            }}
          >
            <iframe
              id="iframe"
              src={'https://moida3-theta.vercel.app/'}
              width="100%"
              height="100%"
              style={{
                border: 'none',
                borderRadius: '20px',
                pointerEvents: isZoom ? 'auto' : 'none',
                transformOrigin: 'center',
                WebkitUserSelect: 'none',
                MozUserSelect: 'none',
                msUserSelect: 'none',
                userSelect: 'none',
              }}
              title="Embedded MacBook Screen Content"
            ></iframe>
          </div>
        </Html>
      </primitive>
    </>
  );
}

useGLTF.preload('/3d-model/macbook.glb');

export default MackBookModel;
