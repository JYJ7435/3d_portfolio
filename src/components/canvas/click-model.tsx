import { useGLTF } from '@react-three/drei';

function ClickModel() {
  const { scene } = useGLTF('/3d-model/click.glb');

  return (
    <>
      <primitive
        object={scene}
        scale={0.03}
        position={[-22, 61, -85]}
        rotation={[9.5, 15.7, 3.17]}
      />
    </>
  );
}

useGLTF.preload('/3d-model/click.glb');

export default ClickModel;
