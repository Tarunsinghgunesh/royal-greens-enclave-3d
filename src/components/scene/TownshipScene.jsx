import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import TownshipEnvironment from './TownshipEnvironment';
import RoadNetwork from './RoadNetwork';
import PlotMesh from './PlotMesh';
import StreetWalkController from './StreetWalkController';
import { getPlotPlacement } from '../../data/townshipLayout';

export const DEFAULT_CAMERA_POS = new THREE.Vector3(38, 46, 52);
export const DEFAULT_CAMERA_TARGET = new THREE.Vector3(0, 0, 0);

const ZOOM_HOUSE_THRESHOLD = 21;

export const STREET_WAYPOINTS = [
  { id: 'gate', label: 'Main Gate', pos: [48, 1.15, -26], lookAt: [28, 1.15, -26] },
  { id: 'blvd-east', label: '40ft Central Avenue', pos: [26, 1.15, -26], lookAt: [4, 1.15, -24] },
  { id: 'central-park', label: 'Fountain Park', pos: [5, 1.15, -10], lookAt: [14, 1.15, -10] },
  { id: 'blvd-west', label: '40ft Avenue West', pos: [-26, 1.15, -26], lookAt: [-42, 1.15, -20] },
  { id: 'internal-ave', label: 'Clubhouse & 30ft Lane', pos: [8, 1.15, 5], lookAt: [-12, 1.15, 5] },
];

function StreetWaypointRing({ waypoint, isActive, onSelect }) {
  const ringRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      const pulse = 1 + Math.sin(clock.getElapsedTime() * 3) * 0.08;
      ringRef.current.scale.set(pulse, pulse, 1);
    }
  });

  return (
    <group position={[waypoint.pos[0], 0.08, waypoint.pos[2]]}>
      <mesh
        ref={ringRef}
        rotation={[-Math.PI / 2, 0, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(waypoint);
        }}
      >
        <ringGeometry args={[0.95, 1.5, 32]} />
        <meshBasicMaterial
          color={isActive ? '#10B981' : hovered ? '#F4D06F' : '#D4AF37'}
          transparent
          opacity={0.94}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Floating 3D Direction Arrow Cone above Waypoint */}
      <mesh position={[0, 0.72, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.32, 0.52, 8]} />
        <meshStandardMaterial
          color={isActive ? '#10B981' : '#D4AF37'}
          emissive={isActive ? '#10B981' : '#D4AF37'}
          emissiveIntensity={0.85}
        />
      </mesh>

      <Html position={[0, 1.35, 0]} center style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-full bg-[#090D16]/90 px-3 py-1 text-[10px] font-bold text-[#D4AF37] shadow-lg ring-1 ring-[#D4AF37]/40 backdrop-blur-md">
          {isActive ? `At: ${waypoint.label}` : `Walk → ${waypoint.label}`}
        </div>
      </Html>
    </group>
  );
}

function AerialCameraRig({
  selectedPlot,
  selectedPlacement,
  resetSignal,
  houseToggledOn,
  enableZoom,
  onAutoZoomHouseChange,
}) {
  const controlsRef = useRef();
  const { camera } = useThree();
  const animatingRef = useRef(false);
  const desiredPosRef = useRef(DEFAULT_CAMERA_POS.clone());
  const desiredTargetRef = useRef(DEFAULT_CAMERA_TARGET.clone());
  const lastZoomStateRef = useRef(false);

  useEffect(() => {
    if (selectedPlot && selectedPlacement) {
      const target = new THREE.Vector3(selectedPlacement.x, 0.3, selectedPlacement.z);
      const offset = houseToggledOn
        ? new THREE.Vector3(9.5, 11.5, 11.5)
        : new THREE.Vector3(14, 17, 17);
      desiredTargetRef.current.copy(target);
      desiredPosRef.current.copy(target).add(offset);
      animatingRef.current = true;
    }
  }, [selectedPlot?.plot_no, selectedPlacement?.x, selectedPlacement?.z, houseToggledOn]);

  useEffect(() => {
    if (resetSignal > 0) {
      desiredTargetRef.current.copy(DEFAULT_CAMERA_TARGET);
      desiredPosRef.current.copy(DEFAULT_CAMERA_POS);
      animatingRef.current = true;
    }
  }, [resetSignal]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (animatingRef.current) {
      const step = Math.min(1, delta * 4.5);
      camera.position.lerp(desiredPosRef.current, step);
      controls.target.lerp(desiredTargetRef.current, step);
      if (
        camera.position.distanceTo(desiredPosRef.current) < 0.25 &&
        controls.target.distanceTo(desiredTargetRef.current) < 0.15
      ) {
        animatingRef.current = false;
      }
    }

    controls.update();

    if (selectedPlot && selectedPlacement) {
      const plotPos = new THREE.Vector3(selectedPlacement.x, 0, selectedPlacement.z);
      const dist = camera.position.distanceTo(plotPos);
      const isClose = dist < ZOOM_HOUSE_THRESHOLD;
      if (isClose !== lastZoomStateRef.current) {
        lastZoomStateRef.current = isClose;
        onAutoZoomHouseChange(isClose);
      }
    } else if (lastZoomStateRef.current) {
      lastZoomStateRef.current = false;
      onAutoZoomHouseChange(false);
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      enableZoom={enableZoom}
      minDistance={9}
      maxDistance={125}
      minPolarAngle={0.18}
      maxPolarAngle={Math.PI / 2 - 0.08}
      onStart={() => {
        animatingRef.current = false;
      }}
    />
  );
}

export default function TownshipScene({
  plots,
  activeFilter,
  selectedPlot,
  showHouseOnSelected,
  lightingMode,
  resetSignal,
  enableZoom = true,
  isVisible = true,
  streetViewActive = false,
  activeWaypoint = STREET_WAYPOINTS[0],
  walkCommand = null,
  onSelectWaypoint,
  onSelectPlot,
  onAutoZoomHouseChange,
  onHoverPlot,
}) {
  const selectedPlacement = selectedPlot
    ? getPlotPlacement(
        selectedPlot,
        plots.findIndex((p) => p.plot_no === selectedPlot.plot_no)
      )
    : null;

  return (
    <Canvas
      shadows
      frameloop={isVisible ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [38, 46, 52], fov: 44, near: 0.2, far: 400 }}
      className="h-full w-full"
    >
      <TownshipEnvironment lightingMode={lightingMode} />
      <RoadNetwork />

      {streetViewActive &&
        STREET_WAYPOINTS.map((wp) => (
          <StreetWaypointRing
            key={wp.id}
            waypoint={wp}
            isActive={activeWaypoint?.id === wp.id}
            onSelect={onSelectWaypoint}
          />
        ))}

      {plots.map((plot, index) => {
        const placement = getPlotPlacement(plot, index);
        const isSelected = selectedPlot?.plot_no === plot.plot_no;
        const isDimmed = activeFilter !== 'All' && plot.status !== activeFilter;

        return (
          <PlotMesh
            key={plot.plot_id || plot.plot_no}
            plot={plot}
            placement={placement}
            isSelected={isSelected}
            isDimmed={isDimmed}
            showHouse={isSelected && showHouseOnSelected}
            onSelect={onSelectPlot}
            onHoverChange={onHoverPlot}
          />
        );
      })}

      {streetViewActive ? (
        <StreetWalkController
          active={streetViewActive}
          activeWaypoint={activeWaypoint}
          walkCommand={walkCommand}
          bounds={{ xMin: -58, xMax: 58, zMin: -30, zMax: 30 }}
        />
      ) : (
        <AerialCameraRig
          selectedPlot={selectedPlot}
          selectedPlacement={selectedPlacement}
          resetSignal={resetSignal}
          houseToggledOn={showHouseOnSelected}
          enableZoom={enableZoom}
          onAutoZoomHouseChange={onAutoZoomHouseChange}
        />
      )}
    </Canvas>
  );
}
