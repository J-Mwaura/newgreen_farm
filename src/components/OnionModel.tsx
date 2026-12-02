import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';

import {
  Vector2,
  SRGBColorSpace,
  NoColorSpace,
  RepeatWrapping,
  LatheGeometry
} from 'three';

import type { Group } from 'three';

import OnionHotspot from './OnionHotspot';
import OnionNeck from './OnionNeck';
import OnionRoots from './OnionRoots';

// Natural red onion body profile
const onionProfile = [
  new Vector2(0.00, -1.05),
  new Vector2(0.18, -1.05),
  new Vector2(0.38, -1.02),
  new Vector2(0.62, -0.93),
  new Vector2(0.85, -0.79),
  new Vector2(1.05, -0.60),
  new Vector2(1.20, -0.35),
  new Vector2(1.26, -0.10),
  new Vector2(1.25,  0.15),
  new Vector2(1.16,  0.38),
  new Vector2(1.00,  0.60),
  new Vector2(0.80,  0.78),
  new Vector2(0.58,  0.96),
  new Vector2(0.38,  1.12),
  new Vector2(0.23,  1.28),
  new Vector2(0.15,  1.40),
  new Vector2(0.12,  1.50),
  new Vector2(0.00,  1.50),
];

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

  // Generate natural, slightly irregular onion geometry
  const onionGeometry = useMemo(() => {

    const geometry = new LatheGeometry(
      onionProfile,
      128
    );

    const positions = geometry.attributes.position;

    for (let i = 0; i < positions.count; i++) {

      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      const angle = Math.atan2(z, x);

      const radius = Math.sqrt(x * x + z * z);

      // Reduce deformation near the neck and root base
      const bodyInfluence = Math.min(radius / 1.2, 1);

      // Natural asymmetry
      const asymmetry =
        Math.sin(angle * 2 + 0.5) * 0.035 +
        Math.cos(angle * 3 + y * 1.5) * 0.018;

      // Subtle surface irregularities
      const irregularity =
        Math.sin(angle * 7 + y * 3) * 0.006 +
        Math.cos(angle * 11 - y * 4) * 0.003;

      const deformation =
        1 + (asymmetry + irregularity) * bodyInfluence;

      positions.setXYZ(
        i,
        x * deformation,
        y,
        z * deformation
      );

    }

    positions.needsUpdate = true;

    geometry.computeVertexNormals();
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
  normalScale={new Vector2(0.45, 0.45)}
  roughnessMap={onionRoughnessTexture}
  roughness={0.85}
  metalness={0}
  envMapIntensity={0.8}
/>

      </mesh>

      {/* Realistic dried onion neck */}
      <OnionNeck />

      {/* Realistic dried onion roots */}
      <OnionRoots />

      {/* Interactive onion hotspots */}

      {/* Hotspot 1 - Onion neck */}
      <OnionHotspot
        number={1}
        position={[0.06, 1.68, 0.18]}
        title="Onion Neck"
        description="A properly dried neck helps protect the bulb against moisture entry and storage diseases."
        isOpen={activeHotspot === 1}
        onSelect={onHotspotSelect}
        onClose={onHotspotClose}
      />

      {/* Hotspot 2 - Protective skin */}
      <OnionHotspot
        number={2}
        position={[0.85, 0.55, 0.65]}
        title="Protective Skin"
        description="The dry outer layers protect the bulb against moisture loss and physical damage."
        isOpen={activeHotspot === 2}
        onSelect={onHotspotSelect}
        onClose={onHotspotClose}
      />

      {/* Hotspot 3 - Onion bulb */}
      <OnionHotspot
        number={3}
        position={[-0.85, -0.35, 0.95]}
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