import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';

import {
  Vector2,
  Vector3,
  SRGBColorSpace,
  NoColorSpace,
  RepeatWrapping,
  LatheGeometry,
  SplineCurve
} from 'three';

import type { Group } from 'three';

import OnionHotspot from './OnionHotspot';
import OnionNeck from './OnionNeck';
import OnionRoots from './OnionRoots';

// Geometry configuration
const radialSegments = 192;
const profileSegments = 160;

// Natural rounded red onion profile
const onionProfile = [
  new Vector2(0.00, -1.05),
  new Vector2(0.18, -1.05),
  new Vector2(0.38, -1.03),
  new Vector2(0.62, -0.96),
  new Vector2(0.85, -0.84),
  new Vector2(1.06, -0.66),
  new Vector2(1.22, -0.43),
  new Vector2(1.30, -0.17),
  new Vector2(1.31,  0.08),
  new Vector2(1.26,  0.32),
  new Vector2(1.15,  0.54),
  new Vector2(0.99,  0.74),
  new Vector2(0.80,  0.91),
  new Vector2(0.60,  1.04),
  new Vector2(0.42,  1.14),
  new Vector2(0.30,  1.20),
  new Vector2(0.19,  1.27),
  new Vector2(0.10,  1.31),
  new Vector2(0.00,  1.31)
];

// Material normal map strength
const normalScale = new Vector2(0.20, 0.20);

// Component properties
interface OnionModelProps {
  isRotating: boolean;
  activeHotspot: number | null;
  onHotspotSelect: (number: number) => void;
  onHotspotClose: () => void;
  resetKey: number;
}

export default function OnionModel({
  isRotating,
  activeHotspot,
  onHotspotSelect,
  onHotspotClose,
  resetKey
}: OnionModelProps) {

  const onionRef = useRef<Group>(null);

  // Load realistic red onion PBR textures
  const [
    onionTexture,
    onionNormalTexture,
    onionRoughnessTexture
  ] = useTexture([
    '/textures/onion-color.jpg',
    '/textures/onion-normal.jpg',
    '/textures/onion-roughness.jpg'
  ]);

  // Configure texture properties
  useEffect(() => {

    onionTexture.colorSpace = SRGBColorSpace;
    onionNormalTexture.colorSpace = NoColorSpace;
    onionRoughnessTexture.colorSpace = NoColorSpace;

    [
      onionTexture,
      onionNormalTexture,
      onionRoughnessTexture
    ].forEach((texture) => {

      texture.wrapS = RepeatWrapping;
      texture.anisotropy = 8;
      texture.needsUpdate = true;

    });

  }, [
    onionTexture,
    onionNormalTexture,
    onionRoughnessTexture
  ]);

  // Generate smooth, natural onion geometry
  const onionGeometry = useMemo(() => {

    // Interpolate the onion profile
    const profileCurve = new SplineCurve(
      onionProfile
    );

    // Generate a smooth curved profile
    const smoothProfile = profileCurve
      .getPoints(profileSegments)
      .map(point => new Vector2(
        Math.max(0, point.x),
        point.y
      ));

    // Generate high-resolution bulb geometry
    const geometry = new LatheGeometry(
      smoothProfile,
      radialSegments
    );

    const positions = geometry.attributes.position;

    // Apply subtle natural deformation
    for (let i = 0; i < positions.count; i++) {

      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      const angle = Math.atan2(z, x);

      const radius = Math.sqrt(
        x * x + z * z
      );

      // Reduce deformation near the neck and roots
      const bodyInfluence =
        Math.min(radius / 1.2, 1);

      // Natural asymmetry
      const asymmetry =
        Math.sin(angle * 2 + 0.5) * 0.025 +
        Math.cos(angle * 3 + y * 1.5) * 0.012;

      // Fine organic surface irregularities
      const irregularity =
        Math.sin(angle * 7 + y * 3) * 0.003 +
        Math.cos(angle * 11 - y * 4) * 0.0015;

      const deformation =
        1 +
        (asymmetry + irregularity) *
        bodyInfluence;

      positions.setXYZ(
        i,
        x * deformation,
        y,
        z * deformation
      );

    }

    positions.needsUpdate = true;

    // Recalculate surface normals
    geometry.computeVertexNormals();

    // Smooth normals along the rotational seam
    const normals = geometry.attributes.normal;

    const profileLength = smoothProfile.length;

    const normal = new Vector3();

    for (let i = 0; i < profileLength; i++) {

      const first = i;

      const last =
        radialSegments * profileLength + i;

      normal.set(
        normals.getX(first) + normals.getX(last),
        normals.getY(first) + normals.getY(last),
        normals.getZ(first) + normals.getZ(last)
      ).normalize();

      normals.setXYZ(
        first,
        normal.x,
        normal.y,
        normal.z
      );

      normals.setXYZ(
        last,
        normal.x,
        normal.y,
        normal.z
      );

    }

    // Correct normals at the collapsed top and bottom poles
    for (let i = 0; i <= radialSegments; i++) {

      const bottom = i * profileLength;
      const top = bottom + profileLength - 1;

      normals.setXYZ(bottom, 0, -1, 0);
      normals.setXYZ(top, 0, 1, 0);

    }

    normals.needsUpdate = true;

    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();

    return geometry;

  }, []);

  // Release geometry resources when unmounted
  useEffect(() => {

    return () => {
      onionGeometry.dispose();
    };

  }, [onionGeometry]);

  // Automatic onion rotation
  useFrame((_state, delta) => {

    if (onionRef.current && isRotating) {

      onionRef.current.rotation.y += delta * 0.4;

    }

  });

  // Reset onion orientation
  useEffect(() => {

    if (onionRef.current) {

      onionRef.current.rotation.set(0, 0, 0);

    }

  }, [resetKey]);

  return (
    <group ref={onionRef}>

      {/* Main red onion bulb */}
      <mesh
        geometry={onionGeometry}
        castShadow
        receiveShadow
      >

        <meshStandardMaterial
  map={onionTexture}
  normalMap={onionNormalTexture}
  normalScale={normalScale}
  roughnessMap={onionRoughnessTexture}
  roughness={1.0}
  metalness={0}
  envMapIntensity={0.5}
/>

      </mesh>

      {/* Realistic dried onion neck */}
      <OnionNeck />

      {/* Realistic dried onion roots */}
      <OnionRoots />

      {/* Hotspot 1 - Onion neck */}
      <OnionHotspot
        number={1}
        position={[0.15, 1.55, 0.22]}
        title="Onion Neck"
        description="A properly dried neck helps protect the bulb against moisture entry and storage diseases."
        isOpen={activeHotspot === 1}
        onSelect={onHotspotSelect}
        onClose={onHotspotClose}
      />

      {/* Hotspot 2 - Protective skin */}
      <OnionHotspot
        number={2}
        position={[0.95, 0.55, 0.75]}
        title="Protective Skin"
        description="The dry outer layers protect the bulb against moisture loss and physical damage."
        isOpen={activeHotspot === 2}
        onSelect={onHotspotSelect}
        onHotspotClose={undefined}
        onClose={onHotspotClose}
      />

      {/* Hotspot 3 - Onion bulb */}
      <OnionHotspot
        number={3}
        position={[-0.92, -0.35, 1.02]}
        title="Onion Bulb"
        description="The bulb consists of fleshy layers that store nutrients and carbohydrates."
        isOpen={activeHotspot === 3}
        onSelect={onHotspotSelect}
        onClose={onHotspotClose}
      />

      {/* Hotspot 4 - Root system */}
      <OnionHotspot
        number={4}
        position={[0, -1.30, 0.48]}
        title="Root System"
        description="The roots absorb water and nutrients from the soil during the growing period."
        isOpen={activeHotspot === 4}
        onSelect={onHotspotSelect}
        onClose={onHotspotClose}
      />

    </group>
  );
}