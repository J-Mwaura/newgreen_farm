import { useMemo, useEffect } from 'react';

import {
  BufferGeometry,
  Float32BufferAttribute,
  Color,
  Vector3,
  CatmullRomCurve3,
  DoubleSide
} from 'three';

// Neck geometry configuration
const radialSegments = 96;
const heightSegments = 40;
const neckHeight = 0.34;

// Natural colour transition
const purpleColour = new Color('#963951');
const transitionColour = new Color('#98534e');
const brownColour = new Color('#a17b55');
const dryColour = new Color('#c6a77b');

// Natural dried fibre colours
const fibreColours = [
  '#97564c',
  '#a57855',
  '#b38b61',
  '#c4a47b',
  '#a18462',
  '#90664b'
];

// Calculate the organic neck surface
function getNeckPoint(angle: number, t: number) {

  // Gradual taper without excessive flaring
  const radius =
    0.19 * Math.pow(1 - t, 2.2) + 0.045;

  // Natural compressed skin folds
  const folds =
    1 +
    Math.sin(angle * 7 + t * 5) * 0.09 +
    Math.cos(angle * 13 - t * 8) * 0.045 +
    Math.sin(angle * 19 + t * 3) * 0.025;

  // Subtle twisting
  const twist = angle + t * 0.65;

  // Natural sideways bend
  const bend = t * t * 0.065;

  // Flatten the upper stalk
  const compression = 1 - t * 0.35;

  // Uneven dried leaf tips
  const tornEdge =
    Math.pow(t, 5) * (
      Math.sin(angle * 3) * 0.035 +
      Math.cos(angle * 7) * 0.018 +
      Math.sin(angle * 11) * 0.008
    );

  return new Vector3(
    Math.cos(twist) * radius * folds + bend,

    t * neckHeight + tornEdge,

    Math.sin(twist) *
      radius *
      folds *
      compression
  );
}

// Generate colour according to neck height
function getNeckColour(angle: number, t: number) {

  let colour: Color;

  if (t < 0.35) {

    colour = purpleColour.clone().lerp(
      transitionColour,
      t / 0.35
    );

  } else if (t < 0.70) {

    colour = transitionColour.clone().lerp(
      brownColour,
      (t - 0.35) / 0.35
    );

  } else {

    colour = brownColour.clone().lerp(
      dryColour,
      (t - 0.70) / 0.30
    );

  }

  // Subtle natural colour variation
  const variation =
    1 +
    Math.sin(angle * 11 + t * 8) * 0.08 +
    Math.cos(angle * 17 - t * 5) * 0.04;

  return colour.multiplyScalar(variation);
}

// Generate fibres that follow the neck surface
const neckFibres = Array.from(
  { length: 48 },
  (_, index) => {

    const angle =
      (index / 48) * Math.PI * 2;

    const start =
      0.08 + (index % 5) * 0.025;

    const end =
      0.78 + (index % 7) * 0.035;

    const points: Vector3[] = [];

    for (let i = 0; i <= 16; i++) {

      const t =
        start + (end - start) * (i / 16);

      const point = getNeckPoint(angle, t);

      // Match the revised neck twisting angle
      const twist = angle + t * 0.65;

      // Lift fibres slightly above the surface
      point.x += Math.cos(twist) * 0.0015;
      point.z += Math.sin(twist) * 0.0015;

      points.push(point);

    }

    return {
      curve: new CatmullRomCurve3(points),

      thickness:
        0.0008 + (index % 4) * 0.0003,

      colour:
        fibreColours[index % fibreColours.length]
    };

  }
);

export default function OnionNeck() {

  const neckGeometry = useMemo(() => {

    const geometry = new BufferGeometry();

    const positions: number[] = [];
    const colours: number[] = [];
    const indices: number[] = [];

    // Generate the organic neck surface
    for (let y = 0; y <= heightSegments; y++) {

      const t = y / heightSegments;

      for (let x = 0; x < radialSegments; x++) {

        const angle =
          (x / radialSegments) * Math.PI * 2;

        const point = getNeckPoint(angle, t);

        const colour = getNeckColour(angle, t);

        positions.push(
          point.x,
          point.y,
          point.z
        );

        colours.push(
          colour.r,
          colour.g,
          colour.b
        );

      }

    }

    // Connect vertices into triangles
    // Wrap the final segment to avoid a vertical seam
    for (let y = 0; y < heightSegments; y++) {

      for (let x = 0; x < radialSegments; x++) {

        const nextX =
          (x + 1) % radialSegments;

        const a =
          y * radialSegments + x;

        const b =
          (y + 1) * radialSegments + x;

        const c =
          y * radialSegments + nextX;

        const d =
          (y + 1) * radialSegments + nextX;

        indices.push(
          a, b, c,
          b, d, c
        );

      }

    }

    geometry.setAttribute(
      'position',
      new Float32BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
      'color',
      new Float32BufferAttribute(colours, 3)
    );

    geometry.setIndex(indices);

    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();

    return geometry;

  }, []);

  // Release geometry resources when unmounted
  useEffect(() => {

    return () => {
      neckGeometry.dispose();
    };

  }, [neckGeometry]);

  return (
    <group position={[0, 1.16, 0]}>

      {/* Organic dried neck surface */}
      <mesh
        geometry={neckGeometry}
        castShadow
        receiveShadow
      >

        <meshStandardMaterial
          vertexColors
          roughness={0.96}
          metalness={0}
          side={DoubleSide}
          envMapIntensity={0.4}
        />

      </mesh>

      {/* Fine dried skin fibres */}
      {neckFibres.map((fibre, index) => (

        <mesh key={index}>

          <tubeGeometry
            args={[
              fibre.curve,
              24,
              fibre.thickness,
              5,
              false
            ]}
          />

          <meshStandardMaterial
            color={fibre.colour}
            roughness={1}
            metalness={0}
          />

        </mesh>

      ))}

    </group>
  );
}