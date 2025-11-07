import { useGLTF } from '@react-three/drei';

function StarbucksModel() {
  const { scene } = useGLTF('/3d-model/starbucks.glb');
  return (
    <>
      <primitive
        object={scene}
        scale={3}
        position={[-48, 19.1, -54]}
        rotation={[0, 1.3, 0]}
      />
    </>
  );
}

useGLTF.preload('/3d-model/starbucks.glb');

export default StarbucksModel;
