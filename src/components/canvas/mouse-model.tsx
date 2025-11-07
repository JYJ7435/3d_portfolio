import { useGLTF } from '@react-three/drei';

function MouseModel() {
  const { scene } = useGLTF('/3d-model/mouse.glb');

  return (
    <>
      <primitive
        object={scene}
        scale={60}
        position={[5, 19.2, -54]}
        rotation={[0, 0, 0]}
      />
    </>
  );
}

useGLTF.preload('/3d-model/mouse.glb');

export default MouseModel;
