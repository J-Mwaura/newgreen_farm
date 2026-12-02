import {
  Environment,
  Lightformer
} from '@react-three/drei';

export default function OnionLighting() {

  return (
    <>
      {/* Soft ambient illumination */}
      <ambientLight intensity={0.25} />

      {/* Main studio key light */}
      <directionalLight
        position={[5, 5, 5]}
        intensity={2.0}
        color="#fff5eb"
      />

      {/* Soft fill light */}
      <directionalLight
        position={[-5, 2, 3]}
        intensity={0.65}
        color="#edf3ff"
      />

      {/* Rear rim light */}
      <directionalLight
        position={[0, 4, -5]}
        intensity={1.5}
        color="#fff0dc"
      />

      {/* Lower reflected light */}
      <directionalLight
        position={[0, -3, 3]}
        intensity={0.25}
        color="#ffffff"
      />

      {/* Procedural studio environment */}
      <Environment
        resolution={256}
        background={false}
        environmentIntensity={0.65}
        frames={1}
      >

        {/* Large overhead softbox */}
        <Lightformer
          form="rect"
          intensity={3}
          color="#ffffff"
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 4, 1]}
        />

        {/* Left studio softbox */}
        <Lightformer
          form="rect"
          intensity={2}
          color="#fff5eb"
          position={[-4, 2, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[3, 5, 1]}
        />

        {/* Right studio softbox */}
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#ffffff"
          position={[4, 1, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[2, 4, 1]}
        />

      </Environment>
    </>
  );
}