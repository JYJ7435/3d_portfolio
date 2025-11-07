import { useGLTF } from '@react-three/drei';

function NoteModel() {
  const { scene } = useGLTF('/3d-model/notebook.glb');

  return (
    <>
      <primitive
        object={scene}
        scale={60}
        position={[15, 19.4, -54]}
        rotation={[0, 3, 0]}
      />
    </>
  );
}

useGLTF.preload('/3d-model/notebook.glb');

export default NoteModel;
