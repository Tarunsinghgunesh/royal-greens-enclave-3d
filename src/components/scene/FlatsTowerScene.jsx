import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls, Sky, Text } from '@react-three/drei';
import * as THREE from 'three';
import CutawayHouse3D from './CutawayHouse3D';
import StreetWalkController from './StreetWalkController';
import {
  getConcreteTextures,
  getGrassTextures,
  getPaverTextures,
  getWaterBumpTexture,
  getWoodTextures,
} from '../../utils/proceduralTextures';

const DEFAULT_POS = new THREE.Vector3(24, 21, 30);
const DEFAULT_TARGET = new THREE.Vector3(0, 6.5, 0);

export const TOWER_STREET_WAYPOINTS = [
  { id: 'podium-center', label: 'Sky Towers Podium', pos: [0, 1.35, 13], lookAt: [0, 4.5, 0] },
  { id: 'tower-a', label: 'Tower A Promenade', pos: [-9.5, 1.35, 11], lookAt: [-9.5, 5.5, 0] },
  { id: 'tower-b', label: 'Tower B Promenade', pos: [9.5, 1.35, 11], lookAt: [9.5, 5.5, 0] },
  { id: 'clubhouse', label: 'Clubhouse Terrace', pos: [0, 1.35, 1.5], lookAt: [0, 2.0, -7] },
];

function TowerWaypointRing({ waypoint, isActive, onSelect }) {
  const ringRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      const pulse = 1 + Math.sin(clock.getElapsedTime() * 3) * 0.08;
      ringRef.current.scale.set(pulse, pulse, 1);
    }
  });

  return (
    <group position={[waypoint.pos[0], 0.2, waypoint.pos[2]]}>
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
        <ringGeometry args={[0.85, 1.35, 32]} />
        <meshBasicMaterial
          color={isActive ? '#10B981' : hovered ? '#F4D06F' : '#D4AF37'}
          transparent
          opacity={0.94}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0.65, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.28, 0.45, 8]} />
        <meshStandardMaterial
          color={isActive ? '#10B981' : '#D4AF37'}
          emissive={isActive ? '#10B981' : '#D4AF37'}
          emissiveIntensity={0.85}
        />
      </mesh>
      <Html position={[0, 1.25, 0]} center style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-full bg-[#090D16]/90 px-3 py-1 text-[10px] font-bold text-[#D4AF37] shadow-lg ring-1 ring-[#D4AF37]/40">
          {isActive ? `At: ${waypoint.label}` : `Walk → ${waypoint.label}`}
        </div>
      </Html>
    </group>
  );
}

const STATUS_STYLE = {
  Available: { fill: '#10B981', hover: '#34D399' },
  Reserved: { fill: '#F59E0B', hover: '#FBBF24' },
  'Sold Out': { fill: '#EF4444', hover: '#F87171' },
};

function TowerStructure({ towerLabel, x, concreteTex, woodTex }) {
  return (
    <group position={[x, 0, 0]}>
      {/* Ground Double-Height Lobby Stilt Base */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.8, 1.5, 7.8]} />
        <meshStandardMaterial
          color="#1f2937"
          map={concreteTex.map}
          bumpMap={concreteTex.bumpMap}
          bumpScale={0.03}
          roughness={0.55}
        />
      </mesh>

      {/* Central Elevator & Staircase Concrete Core */}
      <mesh position={[0, 7.75, -0.3]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 14.2, 6.8]} />
        <meshStandardMaterial
          color="#d6d3cb"
          map={concreteTex.map}
          bumpMap={concreteTex.bumpMap}
          bumpScale={0.04}
          roughness={0.65}
        />
      </mesh>

      {/* Vertical Wood-Cladding Architectural Louvers on Flanking Cores */}
      {[-5.6, 5.6].map((lx, idx) => (
        <mesh key={idx} position={[lx, 7.75, 0]} castShadow>
          <boxGeometry args={[0.32, 13.8, 6.4]} />
          <meshStandardMaterial
            color="#d6b08c"
            map={woodTex.map}
            bumpMap={woodTex.bumpMap}
            bumpScale={0.04}
            roughness={0.7}
          />
        </mesh>
      ))}

      {/* Rooftop Sky-Lounge Pergola & Warm Uplights */}
      <mesh position={[0, 14.85, 0]} castShadow>
        <boxGeometry args={[12.2, 0.55, 8.2]} />
        <meshStandardMaterial color="#111315" roughness={0.45} />
      </mesh>
      {[-4.2, -2.1, 0, 2.1, 4.2].map((bx, idx) => (
        <mesh key={idx} position={[bx, 15.55, 0]} castShadow>
          <boxGeometry args={[0.25, 0.16, 6.2]} />
          <meshStandardMaterial
            color="#a47148"
            map={woodTex.map}
            roughness={0.65}
          />
        </mesh>
      ))}
      <mesh position={[0, 15.22, 0]}>
        <boxGeometry args={[9.4, 0.25, 5.4]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#f59e0b"
          emissiveIntensity={0.45}
          roughness={0.4}
        />
      </mesh>

      <Text
        position={[0, 15.9, 3.3]}
        fontSize={0.75}
        fontWeight="bold"
        color="#FAF8F5"
        outlineWidth={0.04}
        outlineColor="#111315"
        anchorX="center"
        anchorY="middle"
      >
        {towerLabel}
      </Text>
    </group>
  );
}

function FlatUnitMesh({ unit, isSelected, isDimmed, concreteTex, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const palette = STATUS_STYLE[unit.status] || STATUS_STYLE.Available;
  const color = hovered || isSelected ? palette.hover : palette.fill;

  return (
    <group position={[unit.x, unit.y + 0.9, unit.z]}>
      {/* Textured Concrete Structural Shell */}
      <mesh
        castShadow
        receiveShadow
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
          onSelect(unit);
        }}
      >
        <boxGeometry args={[4.75, 1.84, 6.5]} />
        <meshStandardMaterial
          color="#ebe6dc"
          map={concreteTex.map}
          bumpMap={concreteTex.bumpMap}
          bumpScale={0.03}
          roughness={0.7}
        />
      </mesh>

      {/* Double-Glazed Curtain-Wall Architectural Glass Facade */}
      <mesh position={[0, 0, 0.05]}>
        <boxGeometry args={[4.82, 1.72, 6.58]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.12}
          metalness={0.18}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
          transparent
          opacity={isDimmed ? 0.16 : hovered || isSelected ? 0.62 : 0.44}
        />
      </mesh>

      {/* Aluminum Curtain-Wall Vertical Mullions */}
      {[-1.6, 0, 1.6].map((mx, idx) => (
        <mesh key={idx} position={[mx, 0, 3.35]}>
          <boxGeometry args={[0.07, 1.82, 0.08]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}

      {/* Warm Interior Window Glow */}
      <mesh position={[0, 0.06, 3.31]}>
        <planeGeometry args={[3.9, 1.05]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#fbbf24"
          emissiveIntensity={0.38}
          roughness={0.25}
        />
      </mesh>

      {/* Floor Slab Separator */}
      <mesh position={[0, -0.96, 0]}>
        <boxGeometry args={[5.05, 0.16, 7.1]} />
        <meshStandardMaterial color="#FAF8F5" roughness={0.7} />
      </mesh>

      {/* Recessed Glass Balcony + Brushed Steel Railing */}
      <mesh position={[0, -0.22, 3.68]}>
        <boxGeometry args={[4.25, 0.62, 0.56]} />
        <meshStandardMaterial
          color="#bae6fd"
          transparent
          opacity={isDimmed ? 0.2 : 0.45}
          roughness={0.12}
          metalness={0.28}
        />
      </mesh>
      <mesh position={[0, 0.11, 3.96]}>
        <boxGeometry args={[4.3, 0.06, 0.06]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Unit Code Badge */}
      <Text
        position={[0, 0.48, 3.38]}
        fontSize={0.44}
        fontWeight="bold"
        color="#ffffff"
        outlineWidth={0.035}
        outlineColor="#111315"
        anchorX="center"
        anchorY="middle"
      >
        {unit.unit_no}
      </Text>

      {isSelected && (
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[5.08, 2.02, 7.08]} />
          <meshBasicMaterial color="#FAF8F5" wireframe />
        </mesh>
      )}

      {hovered && (
        <Html position={[0, 1.5, 3.8]} center distanceFactor={36} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded-full bg-[#111315]/95 px-3.5 py-1.5 text-xs font-semibold text-[#FAF8F5] shadow-xl ring-1 ring-white/15 backdrop-blur-md">
            Unit {unit.unit_no} • {unit.status} • {unit.bhk} • {unit.areaSqFtDisplay}
          </div>
        </Html>
      )}
    </group>
  );
}

function PodiumPool({ waterBump }) {
  useFrame((_, delta) => {
    if (waterBump) {
      waterBump.offset.x += delta * 0.04;
      waterBump.offset.y += delta * 0.025;
    }
  });

  return (
    <mesh position={[0, 0.14, 7.6]} receiveShadow>
      <boxGeometry args={[10.5, 0.14, 5.2]} />
      <meshStandardMaterial
        color="#0ea5e9"
        bumpMap={waterBump}
        bumpScale={0.04}
        roughness={0.14}
        metalness={0.32}
      />
    </mesh>
  );
}

function CoveredParkingBays({ x }) {
  return (
    <group position={[x, 0.14, 7.6]}>
      {/* Shaded Steel & Glass Parking Canopy */}
      <mesh position={[0, 1.45, 0]} castShadow>
        <boxGeometry args={[7.4, 0.1, 4.4]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.35} />
      </mesh>
      {[-3.4, 0, 3.4].map((px, idx) => (
        <mesh key={idx} position={[px, 0.72, -1.9]} castShadow>
          <cylinderGeometry args={[0.08, 0.1, 1.44, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.7} />
        </mesh>
      ))}
      {/* Parking Bay Stripes + Parked Cars */}
      {[-2.2, 0, 2.2].map((cx, idx) => (
        <group key={idx} position={[cx, 0.05, 0]}>
          <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.65, 3.4]} />
            <meshStandardMaterial color="#334155" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.25, 0]} castShadow>
            <boxGeometry args={[1.1, 0.36, 2.05]} />
            <meshStandardMaterial
              color={idx === 0 ? '#FAF8F5' : idx === 1 ? '#0F172A' : '#64748b'}
              metalness={0.45}
              roughness={0.32}
            />
          </mesh>
          <mesh position={[0, 0.5, -0.1]}>
            <boxGeometry args={[0.92, 0.22, 1.1]} />
            <meshStandardMaterial color="#1e293b" roughness={0.2} />
          </mesh>
        </group>
      ))}
      <Text
        position={[0, 0.06, 2.55]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.44}
        fontWeight="bold"
        color="#334155"
        anchorX="center"
        anchorY="middle"
      >
        COVERED CAR PARKING
      </Text>
    </group>
  );
}

function TowerCctvPole({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 3.6, 8]} />
        <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0.28, 3.4, 0]}>
        <boxGeometry args={[0.45, 0.14, 0.14]} />
        <meshStandardMaterial color="#FAF8F5" roughness={0.35} />
      </mesh>
      <mesh position={[0.52, 3.38, 0]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={2.5} />
      </mesh>
    </group>
  );
}

function FlatsAerialRig({ selectedUnit, resetSignal, enableZoom }) {
  const controlsRef = useRef();
  const { camera } = useThree();
  const animating = useRef(false);
  const desiredPos = useRef(DEFAULT_POS.clone());
  const desiredTarget = useRef(DEFAULT_TARGET.clone());

  useEffect(() => {
    if (selectedUnit) {
      const target = new THREE.Vector3(selectedUnit.x, selectedUnit.y + 0.8, 1.2);
      desiredTarget.current.copy(target);
      desiredPos.current.copy(target).add(new THREE.Vector3(9.5, 5.5, 14.5));
      animating.current = true;
    }
  }, [selectedUnit?.unit_no]);

  useEffect(() => {
    if (resetSignal > 0) {
      desiredTarget.current.copy(DEFAULT_TARGET);
      desiredPos.current.copy(DEFAULT_POS);
      animating.current = true;
    }
  }, [resetSignal]);

  useFrame((_, delta) => {
    if (!controlsRef.current) return;
    if (animating.current) {
      const step = Math.min(1, delta * 4.5);
      camera.position.lerp(desiredPos.current, step);
      controlsRef.current.target.lerp(desiredTarget.current, step);
      if (
        camera.position.distanceTo(desiredPos.current) < 0.25 &&
        controlsRef.current.target.distanceTo(desiredTarget.current) < 0.15
      ) {
        animating.current = false;
      }
    }
    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      enableZoom={enableZoom}
      minDistance={10}
      maxDistance={75}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI / 2 - 0.08}
      onStart={() => {
        animating.current = false;
      }}
    />
  );
}

export default function FlatsTowerScene({
  units,
  activeFilter,
  selectedUnit,
  showCutawayFlat,
  lightingMode,
  resetSignal,
  enableZoom,
  isVisible = true,
  streetViewActive = false,
  activeWaypoint = TOWER_STREET_WAYPOINTS[0],
  walkCommand = null,
  onSelectWaypoint,
  onSelectUnit,
}) {
  const isSunset = lightingMode === 'sunset';
  const concreteTex = useMemo(() => getConcreteTextures(3, 2), []);
  const woodTex = useMemo(() => getWoodTextures(1, 3), []);
  const paverTex = useMemo(() => getPaverTextures(8, 5), []);
  const grassTex = useMemo(() => getGrassTextures(16, 16), []);
  const waterBump = useMemo(() => getWaterBumpTexture(), []);

  return (
    <Canvas
      shadows
      frameloop={isVisible ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [24, 21, 30], fov: 42, near: 0.5, far: 300 }}
      className="h-full w-full"
    >
      <color attach="background" args={[isSunset ? '#2c1e2e' : '#cbe6ff']} />
      <Sky
        distance={4500}
        sunPosition={isSunset ? [75, 10, -25] : [55, 70, 40]}
        turbidity={isSunset ? 9 : 3}
        rayleigh={isSunset ? 3 : 0.8}
      />

      <hemisphereLight
        args={[
          isSunset ? '#fdba74' : '#e0f2fe',
          isSunset ? '#1e293b' : '#365314',
          isSunset ? 0.78 : 0.95,
        ]}
      />
      <ambientLight intensity={0.35} />
      <directionalLight
        position={isSunset ? [70, 26, -18] : [45, 65, 38]}
        intensity={2.1}
        color={isSunset ? '#fb923c' : '#fff8eb'}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      {/* Surrounding Grass */}
      <mesh position={[0, -0.25, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial
          color={isSunset ? '#3a6830' : '#ffffff'}
          map={grassTex.map}
          bumpMap={grassTex.bumpMap}
          bumpScale={0.07}
          roughness={0.95}
        />
      </mesh>

      {/* Landscaped Podium Deck with Interlocking Pavers */}
      <mesh position={[0, -0.05, 1.5]} receiveShadow>
        <boxGeometry args={[36, 0.35, 22]} />
        <meshStandardMaterial
          color="#ebe6dc"
          map={paverTex.map}
          bumpMap={paverTex.bumpMap}
          bumpScale={0.03}
          roughness={0.78}
        />
      </mesh>

      <PodiumPool waterBump={waterBump} />

      {/* Ground-Floor Covered Car Parking Bays */}
      <CoveredParkingBays x={-11.5} />
      <CoveredParkingBays x={11.5} />

      {/* Podium Clubhouse Lounge Pavilion */}
      <group position={[0, 0.14, -7.2]}>
        <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[9.2, 2.3, 4.2]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.15, 2.14]}>
          <planeGeometry args={[7.8, 1.65]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#f59e0b"
            emissiveIntensity={0.6}
            roughness={0.2}
          />
        </mesh>
        <Text
          position={[0, 2.55, 2.0]}
          fontSize={0.48}
          fontWeight="bold"
          color="#C59B27"
          anchorX="center"
          anchorY="middle"
        >
          RESIDENTS CLUBHOUSE
        </Text>
      </group>

      {/* Podium Corner CCTV Poles */}
      <TowerCctvPole position={[-17, 0.14, 11]} />
      <TowerCctvPole position={[17, 0.14, 11]} />

      {streetViewActive &&
        TOWER_STREET_WAYPOINTS.map((wp) => (
          <TowerWaypointRing
            key={wp.id}
            waypoint={wp}
            isActive={activeWaypoint?.id === wp.id}
            onSelect={onSelectWaypoint}
          />
        ))}

      <Text
        position={[0, 0.24, 10.9]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.55}
        fontWeight="bold"
        color="#111315"
        anchorX="center"
        anchorY="middle"
      >
        CLUBHOUSE POOL &amp; SKY PODIUM
      </Text>

      <TowerStructure
        towerLabel="TOWER A"
        x={-9.5}
        concreteTex={concreteTex}
        woodTex={woodTex}
      />
      <TowerStructure
        towerLabel="TOWER B"
        x={9.5}
        concreteTex={concreteTex}
        woodTex={woodTex}
      />

      {units.map((unit) => {
        const isSelected = selectedUnit?.unit_no === unit.unit_no;
        const isDimmed = activeFilter !== 'All' && unit.status !== activeFilter;
        return (
          <FlatUnitMesh
            key={unit.unit_id}
            unit={unit}
            isSelected={isSelected}
            isDimmed={isDimmed}
            concreteTex={concreteTex}
            onSelect={onSelectUnit}
          />
        );
      })}

      {selectedUnit && showCutawayFlat && (
        <group position={[0, 0.15, 7.6]}>
          <CutawayHouse3D
            placement={{ width: 8.6, depth: 6.4 }}
            facing="South"
            visible={true}
          />
          <Text
            position={[0, 2.35, 3.6]}
            fontSize={0.42}
            fontWeight="bold"
            color="#ffffff"
            outlineWidth={0.04}
            outlineColor="#111315"
            anchorX="center"
            anchorY="middle"
          >
            {`UNIT ${selectedUnit.unit_no} — 3D CUTAWAY`}
          </Text>
        </group>
      )}

      {streetViewActive ? (
        <StreetWalkController
          active={streetViewActive}
          activeWaypoint={activeWaypoint}
          walkCommand={walkCommand}
          bounds={{ xMin: -22, xMax: 22, zMin: -12, zMax: 16 }}
        />
      ) : (
        <FlatsAerialRig
          selectedUnit={selectedUnit}
          resetSignal={resetSignal}
          enableZoom={enableZoom}
        />
      )}
    </Canvas>
  );
}
