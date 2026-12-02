import { useMemo, useEffect } from 'react';

import {
  LatheGeometry,
  Vector2,
  Vector3,
  CatmullRomCurve3
} from 'three';

// Dried neck profile
const neckProfile = [
  new Vector2(0.00, 0.00),
  new Vector2(0.15, 0.00),
  new Vector2(0.13, 0.06),
  new Vector2(0.105, 0.13),
  new Vector2(0.085, 0.21),
  new Vector2(0.065, 0.29),
  new Vector2(0.045, 0.36),
  new Vector2(0.025, 0.40),
  new Vector2(0.00, 0.40)
];

// Natural dried skin colours
const fibreColours = [
  '#713b39',
  '#946044',
  '#b38b61',
  '#c4a47b',
  '#82543d',
  '#6e4234'
];

// Generate dried neck fibres
const neckFibres = Array.from({ length: 36 }, (_, i) => {

  const angle = (i / 36) * Math.PI * 2;

  const height = 0.25 + (i % 7) * 0.023;

  return new CatmullRomCurve3([
    new Vector3(
      Math.cos(angle) * 0.145,
      0.015,
      Math.sin(angle) * 0.145
    ),
    new Vector3(
      Math.cos(angle + 0.15) * 0.105 + 0.015,
      0.13,
      Math.sin(angle + 0.15) * 0.105
    ),
    new Vector3(
      Math.cos(angle + 0.35) * 0.07 + 0.045,
      0.25,
      Math.sin(angle + 0.35) * 0.07
    ),
    new Vector3(
      Math.cos(angle + 0.6) * 0.035 + 0.07,
      height,
      Math.sin(angle + 0.6) * 0.035
    )
  ]);

});

export default function OnionNeck() {

  const neckGeometry = useMemo(() => {

    const geometry = new LatheGeometry(
      neckProfile,
      64
    );

    const positions = geometry.attributes.position;

    for (let i = 0; i < positions.count; i++) {

      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      const angle = Math.atan2(z, x);

      // Irregular dried surface
      const wrinkles =
        1 +
        Math.sin(angle * 9 + y * 12) * 0.12 +
        Math.cos(angle * 17 - y * 8) * 0.06;

      // Gradual twisting
      const twist = y * 1.8;

      const twistedX =
        x * Math.cos(twist) -
        z * Math.sin(twist);

      const twistedZ =
        x * Math.sin(twist) +
        z * Math.cos(twist);

      // Natural bending towards one side
      const bend = y * y * 0.45;

      positions.setXYZ(
        i,
        twistedX * wrinkles + bend,
        y,
        twistedZ * wrinkles
      );

    }

    positions.needsUpdate = true;

    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();

    return geometry;

  }, []);

  // Release geometry resources
  useEffect(() => {

    return () => {
      neckGeometry.dispose();
    };

  }, [neckGeometry]);

  return (
    <group position={[0, 1.43, 0]}>

      {/* Main dried stalk */}
      <mesh
        geometry={neckGeometry}
        castShadow
        receiveShadow
      >

        <meshStandardMaterial
          color="#8d6248"
          roughness={0.98}
          metalness={0}
        />

      </mesh>

      {/* Individual dried neck fibres */}
      {neckFibres.map((curve, index) => (

        <mesh key={index}>

          <tubeGeometry
            args={[
              curve,
              20,
              0.003 + (index % 4) * 0.001,
              5,
              false
            ]}
          />

          <meshStandardMaterial
            color={
              fibreColours[index % fibreColours.length]
            }
            roughness={1}
            metalness={0}
          />

        </mesh>

      ))}

    </group>
  );
}