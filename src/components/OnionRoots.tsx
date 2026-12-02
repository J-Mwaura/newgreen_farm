import {
  Vector3,
  CatmullRomCurve3
} from 'three';

// Natural dried root colours
const rootColours = [
  '#6e5035',
  '#876744',
  '#a58a5c',
  '#b99b70',
  '#c5ad85',
  '#79603d'
];

// Deterministic random values
function random(seed: number): number {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

// Generate natural dried root fibres
const rootFibres = Array.from({ length: 64 }, (_, i) => {

  const angle = random(i * 7 + 1) * Math.PI * 2;

  const startRadius =
    0.025 + random(i * 7 + 2) * 0.14;

  const length =
    0.12 + random(i * 7 + 3) * 0.30;

  const spread =
    0.08 + random(i * 7 + 4) * 0.24;

  const bend =
    (random(i * 7 + 5) - 0.5) * 1.8;

  const thickness =
    0.0025 + random(i * 7 + 6) * 0.005;

  const curve = new CatmullRomCurve3([

    // Root origin
    new Vector3(
      Math.cos(angle) * startRadius,
      0,
      Math.sin(angle) * startRadius
    ),

    // Initial downward growth
    new Vector3(
      Math.cos(angle + bend * 0.2) *
        (startRadius + spread * 0.25),
      -length * 0.30,
      Math.sin(angle + bend * 0.2) *
        (startRadius + spread * 0.25)
    ),

    // Natural curvature
    new Vector3(
      Math.cos(angle + bend * 0.6) *
        (startRadius + spread * 0.75),
      -length * 0.65,
      Math.sin(angle + bend * 0.6) *
        (startRadius + spread * 0.75)
    ),

    // Irregular dried root tip
    new Vector3(
      Math.cos(angle + bend) *
        (startRadius + spread),
      -length,
      Math.sin(angle + bend) *
        (startRadius + spread)
    )

  ]);

  return {
    curve,
    thickness,
    colour: rootColours[i % rootColours.length]
  };

});

// Small irregular fragments on the root base
const baseFragments = Array.from({ length: 24 }, (_, i) => {

  const angle = random(i * 4 + 500) * Math.PI * 2;

  const radius =
    random(i * 4 + 501) * 0.15;

  return {
    x: Math.cos(angle) * radius,
    z: Math.sin(angle) * radius,
    size: 0.015 + random(i * 4 + 502) * 0.025,
    colour: rootColours[i % rootColours.length]
  };

});

export default function OnionRoots() {

  return (
    <group position={[0, -1.05, 0]}>

      {/* Natural basal plate */}
      <mesh
        position={[0, -0.025, 0]}
        scale={[1, 0.25, 1]}
        castShadow
        receiveShadow
      >

        <sphereGeometry args={[0.19, 32, 16]} />

        <meshStandardMaterial
          color="#79563b"
          roughness={1}
          metalness={0}
        />

      </mesh>

      {/* Irregular root base fragments */}
      {baseFragments.map((fragment, index) => (

        <mesh
          key={`fragment-${index}`}
          position={[
            fragment.x,
            -0.055,
            fragment.z
          ]}
          scale={[1, 0.45, 1]}
        >

          <sphereGeometry
            args={[fragment.size, 6, 4]}
          />

          <meshStandardMaterial
            color={fragment.colour}
            roughness={1}
            metalness={0}
          />

        </mesh>

      ))}

      {/* Individual dried root fibres */}
      {rootFibres.map((root, index) => (

        <mesh key={`root-${index}`}>

          <tubeGeometry
            args={[
              root.curve,
              16,
              root.thickness,
              5,
              false
            ]}
          />

          <meshStandardMaterial
            color={root.colour}
            roughness={1}
            metalness={0}
          />

        </mesh>

      ))}

    </group>
  );
}