import { useGLTF } from '@react-three/drei';

function ClickHandModel() {
  const { scene } = useGLTF('/3d-model/click_hand.glb');

  return (
    <>
      <primitive
        object={scene}
        scale={0.4}
        position={[-18, 50, -81]}
        rotation={[9.5, 0, 0]}
      />
    </>
  );
}

useGLTF.preload('/3d-model/click_hand.glb');

export default ClickHandModel;
