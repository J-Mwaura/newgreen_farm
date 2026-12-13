import { useRef, useState, Suspense } from 'react';

import { Canvas } from '@react-three/fiber';

import {
  OrbitControls,
  ContactShadows,
  Float,
  Html
} from '@react-three/drei';

import {
  ACESFilmicToneMapping,
  SRGBColorSpace
} from 'three';

import type {
  OrbitControls as OrbitControlsImpl
} from 'three-stdlib';

import OnionModel from './OnionModel';
import OnionLighting from './OnionLighting';
import './OnionViewer.css';

export default function OnionViewer() {

  const controlsRef = useRef<OrbitControlsImpl>(null);

  const [autoRotate, setAutoRotate] = useState(true);

  const [activeHotspot, setActiveHotspot] =
    useState<number | null>(null);

  const [resetKey, setResetKey] = useState(0);

  const isRotating =
    autoRotate && activeHotspot === null;

  // Open hotspot information
  const handleHotspotSelect = (number: number) => {
    setActiveHotspot(number);
  };

  // Close hotspot information
  const handleHotspotClose = () => {
    setActiveHotspot(null);
  };

  // Reset the complete viewer
  const handleReset = () => {

    setActiveHotspot(null);

    setAutoRotate(true);

    setResetKey(previous => previous + 1);

    controlsRef.current?.reset();

  };

  return (
    <div className="onion-experience">

      <div className="onion-viewer">

        <Canvas
          shadows
          camera={{
            position: [0, 0.6, 6.5],
            fov: 42
          }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            toneMapping: ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
            outputColorSpace: SRGBColorSpace
          }}
        >

          {/* Professional studio lighting */}
          <OnionLighting />

          {/* Load the interactive onion */}
          <Suspense
            fallback={
              <Html center>
                <div className="model-loading">
                  Loading 3D onion...
                </div>
              </Html>
            }
          >

            {/* Subtle floating animation */}
            <Float
              speed={1.2}
              rotationIntensity={0}
              floatIntensity={
                activeHotspot === null ? 0.15 : 0
              }
              floatingRange={[-0.05, 0.05]}
            >

              <OnionModel
                isRotating={isRotating}
                activeHotspot={activeHotspot}
                onHotspotSelect={handleHotspotSelect}
                onHotspotClose={handleHotspotClose}
                resetKey={resetKey}
              />

            </Float>

          </Suspense>

          {/* Soft product shadow */}
          <ContactShadows
            position={[0, -1.65, 0]}
            opacity={0.40}
            scale={7}
            blur={3.5}
            far={4}
            resolution={512}
            color="#49351f"
          />

          {/* Interactive camera controls */}
          <OrbitControls
            ref={controlsRef}
            enableZoom={true}
            enablePan={false}
            enableRotate={true}
            enableDamping={true}
            dampingFactor={0.05}
            minDistance={3.5}
            maxDistance={9}
            minPolarAngle={0}
            maxPolarAngle={Math.PI}
            target={[0, 0.15, 0]}
          />

        </Canvas>

      </div>

      {/* Viewer controls */}
      <div className="viewer-controls">

        <button
          type="button"
          className="viewer-control-button"
          onClick={() =>
            setAutoRotate(previous => !previous)
          }
        >
          {autoRotate
            ? '❚❚ Pause Rotation'
            : '▶ Play Rotation'}
        </button>

        <button
          type="button"
          className="viewer-control-button"
          onClick={handleReset}
        >
          ↻ Reset View
        </button>

      </div>

      {/* Rotation status */}
      <p
        className="rotation-status"
        aria-live="polite"
      >
        {activeHotspot !== null
          ? 'Rotation paused — viewing product information'
          : autoRotate
            ? 'Automatic rotation enabled'
            : 'Automatic rotation paused'}
      </p>

    </div>
  );
}