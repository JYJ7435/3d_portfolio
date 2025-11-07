import { useGLTF } from '@react-three/drei';

function DeskModel() {
  const { scene } = useGLTF('/3d-model/computer_desk.glb');

  return (
    <>
      <primitive
        object={scene}
        scale={60}
        position={[-19, -24.8, -60]}
        rotation={[0, 0, 0]}
      />
    </>
  );
}

useGLTF.preload('/3d-model/computer_desk.glb');

export default DeskModel;
