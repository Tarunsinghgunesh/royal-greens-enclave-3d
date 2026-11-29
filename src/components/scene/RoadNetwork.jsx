import React, { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import {
  ROADS,
  CENTRAL_PARK,
  POCKET_PARK_WEST,
  POCKET_PARK_EAST,
} from '../../data/townshipLayout';
import {
  getAsphaltTextures,
  getGrassTextures,
  getPaverTextures,
  getWaterBumpTexture,
} from '../../utils/proceduralTextures';

function DashedLine({ start, end, axis, count }) {
  const dashes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i += 1) {
      const t = (i + 0.5) / count;
      arr.push(start + (end - start) * t);
    }
    return arr;
  }, [start, end, count]);

  return (
    <group>
      {dashes.map((pos, idx) => (
        <mesh
          key={idx}
          position={axis === 'x' ? [pos, 0.032, 0] : [0, 0.032, pos]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={axis === 'x' ? [1.6, 0.16] : [0.16, 1.6]} />
          <meshBasicMaterial color="#FAF8F5" transparent opacity={0.92} />
        </mesh>
      ))}
    </group>
  );
}

function PalmTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.3, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.18, 2.6, 8]} />
        <meshStandardMaterial color="#7c532e" roughness={0.9} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.75, 2.65, Math.sin(angle) * 0.75]}
            rotation={[0.35 * Math.sin(angle), -angle, -0.35 * Math.cos(angle)]}
            castShadow
          >
            <boxGeometry args={[1.4, 0.07, 0.42]} />
            <meshStandardMaterial color="#1B4332" roughness={0.78} />
          </mesh>
        );
      })}
    </group>
  );
}

function ParkBench({ position, rotationY = 0 }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[1.3, 0.1, 0.48]} />
        <meshStandardMaterial color="#8b5a2b" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.54, -0.18]} castShadow>
        <boxGeometry args={[1.3, 0.35, 0.08]} />
        <meshStandardMaterial color="#8b5a2b" roughness={0.7} />
      </mesh>
      {[-0.5, 0.5].map((x, idx) => (
        <mesh key={idx} position={[x, 0.14, 0]} castShadow>
          <boxGeometry args={[0.1, 0.28, 0.44]} />
          <meshStandardMaterial color="#1f2937" roughness={0.45} metalness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function FloweringShrub({ position, bloomColor = '#f43f5e' }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <icosahedronGeometry args={[0.38, 1]} />
        <meshStandardMaterial color="#15803d" roughness={0.88} flatShading />
      </mesh>
      {[
        [0.18, 0.38, 0.12],
        [-0.16, 0.34, -0.1],
        [0.05, 0.44, -0.14],
      ].map(([bx, by, bz], idx) => (
        <mesh key={idx} position={[bx, by, bz]}>
          <sphereGeometry args={[0.08, 6, 6]} />
          <meshStandardMaterial color={bloomColor} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function VisitorParkingBay({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.024, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[7.4, 2.3]} />
        <meshStandardMaterial color="#1f2937" roughness={0.85} />
      </mesh>
      {[-3.5, -1.75, 0, 1.75, 3.5].map((x, idx) => (
        <mesh key={idx} position={[x, 0.032, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.09, 2.0]} />
          <meshBasicMaterial color="#FAF8F5" />
        </mesh>
      ))}
      {/* Parked Visitor Cars */}
      {[-2.6, 0.85].map((cx, idx) => (
        <group key={idx} position={[cx, 0.26, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.15, 0.38, 1.75]} />
            <meshStandardMaterial
              color={idx === 0 ? '#cbd5e1' : '#1e293b'}
              metalness={0.45}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, 0.26, -0.05]} castShadow>
            <boxGeometry args={[0.98, 0.26, 1.02]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} />
          </mesh>
        </group>
      ))}
      <Text
        position={[2.6, 0.036, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.55}
        fontWeight="bold"
        color="#C59B27"
        anchorX="center"
        anchorY="middle"
      >
        P
      </Text>
    </group>
  );
}

function CentralLandscapedPark({ paverTex, grassTex, waterBump }) {
  const { x, z, width, depth } = CENTRAL_PARK;
  const radius = Math.min(width, depth) * 0.36;

  useFrame((_, delta) => {
    if (waterBump) {
      waterBump.offset.x += delta * 0.05;
      waterBump.offset.y += delta * 0.03;
    }
  });

  return (
    <group position={[x, 0, z]}>
      {/* Interlocking Paver Border */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[width, 0.1, depth]} />
        <meshStandardMaterial
          color="#ebe6dc"
          map={paverTex.map}
          bumpMap={paverTex.bumpMap}
          bumpScale={0.03}
          roughness={0.82}
        />
      </mesh>
      {/* Lush Textured Park Lawn */}
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[width - 0.7, 0.1, depth - 0.7]} />
        <meshStandardMaterial
          color="#a7f3d0"
          map={grassTex.map}
          bumpMap={grassTex.bumpMap}
          bumpScale={0.04}
          roughness={0.9}
        />
      </mesh>

      {/* Circular Paved Walkway */}
      <mesh position={[0, 0.115, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[radius - 1.35, radius, 40]} />
        <meshStandardMaterial
          color="#e5dfd3"
          map={paverTex.map}
          bumpMap={paverTex.bumpMap}
          bumpScale={0.03}
          roughness={0.84}
        />
      </mesh>

      {/* Cross Paved Paths */}
      <mesh position={[0, 0.114, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[width - 0.8, 1.3]} />
        <meshStandardMaterial color="#e5dfd3" map={paverTex.map} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.114, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.3, depth - 0.8]} />
        <meshStandardMaterial color="#e5dfd3" map={paverTex.map} roughness={0.85} />
      </mesh>

      {/* Central Stone Plaza & Shimmering Fountain */}
      <mesh position={[0, 0.14, 0]} receiveShadow>
        <cylinderGeometry args={[2.5, 2.6, 0.14, 24]} />
        <meshStandardMaterial color="#d6d3d1" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.3, 0]} receiveShadow>
        <cylinderGeometry args={[1.45, 1.6, 0.28, 24]} />
        <meshStandardMaterial
          color="#0ea5e9"
          bumpMap={waterBump}
          bumpScale={0.035}
          roughness={0.14}
          metalness={0.28}
        />
      </mesh>
      <mesh position={[0, 0.65, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.48, 0.7, 12]} />
        <meshStandardMaterial color="#FAF8F5" roughness={0.55} />
      </mesh>

      <ParkBench position={[0, 0.11, radius + 0.75]} rotationY={Math.PI} />
      <ParkBench position={[0, 0.11, -(radius + 0.75)]} rotationY={0} />
      <ParkBench position={[radius + 0.75, 0.11, 0]} rotationY={-Math.PI / 2} />
      <ParkBench position={[-(radius + 0.75), 0.11, 0]} rotationY={Math.PI / 2} />

      <PalmTree position={[-width * 0.35, 0.1, -depth * 0.35]} scale={1.05} />
      <PalmTree position={[width * 0.35, 0.1, -depth * 0.35]} scale={1.0} />
      <PalmTree position={[-width * 0.35, 0.1, depth * 0.35]} scale={1.0} />
      <PalmTree position={[width * 0.35, 0.1, depth * 0.35]} scale={1.08} />

      <FloweringShrub position={[-radius * 0.72, 0.1, -radius * 0.72]} bloomColor="#f43f5e" />
      <FloweringShrub position={[radius * 0.72, 0.1, -radius * 0.72]} bloomColor="#f59e0b" />
      <FloweringShrub position={[-radius * 0.72, 0.1, radius * 0.72]} bloomColor="#ec4899" />
      <FloweringShrub position={[radius * 0.72, 0.1, radius * 0.72]} bloomColor="#fb923c" />

      <Text
        position={[0, 0.18, radius + 2.1]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.72}
        fontWeight="bold"
        color="#1B4332"
        anchorX="center"
        anchorY="middle"
      >
        CENTRAL PARK
      </Text>
    </group>
  );
}

function PocketPark({ bounds, label, paverTex, grassTex }) {
  const { x, z, width, depth } = bounds;
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <boxGeometry args={[width, 0.08, depth]} />
        <meshStandardMaterial color="#e5dfd3" map={paverTex.map} roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[width - 0.5, 0.08, depth - 0.5]} />
        <meshStandardMaterial color="#bbf7d0" map={grassTex.map} roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.095, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[Math.min(width, depth) * 0.25, 24]} />
        <meshStandardMaterial color="#e7e5e4" map={paverTex.map} roughness={0.85} />
      </mesh>
      <PalmTree position={[-width * 0.28, 0.08, -depth * 0.25]} scale={0.9} />
      <PalmTree position={[width * 0.28, 0.08, depth * 0.25]} scale={0.85} />
      <ParkBench position={[0, 0.09, Math.min(width, depth) * 0.28]} rotationY={Math.PI} />
      <Text
        position={[0, 0.12, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.55}
        fontWeight="bold"
        color="#1B4332"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
}

export default function RoadNetwork() {
  const asphaltTex = useMemo(() => getAsphaltTextures(6, 2), []);
  const paverTex = useMemo(() => getPaverTextures(8, 2), []);
  const grassTex = useMemo(() => getGrassTextures(4, 4), []);
  const waterBump = useMemo(() => getWaterBumpTexture(), []);

  return (
    <group>
      {ROADS.map((road) => {
        const isEW = road.orientation === 'ew';
        const length = isEW ? road.width : road.depth;
        const breadth = isEW ? road.depth : road.width;
        const dashCount = Math.max(4, Math.floor(length / 3.4));

        return (
          <group key={road.id} position={[road.x, 0, road.z]}>
            {/* Interlocking Paver Footpath & Concrete Curb Base */}
            <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry
                args={[road.width + (isEW ? 0.45 : 0.72), road.depth + (isEW ? 0.72 : 0.45)]}
              />
              <meshStandardMaterial
                color="#e5e7eb"
                map={paverTex.map}
                bumpMap={paverTex.bumpMap}
                bumpScale={0.025}
                roughness={0.82}
              />
            </mesh>

            {/* Procedural Textured Dark Asphalt Surface */}
            <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[road.width, road.depth]} />
              <meshStandardMaterial
                color="#ffffff"
                map={asphaltTex.map}
                bumpMap={asphaltTex.bumpMap}
                bumpScale={0.035}
                roughness={0.88}
              />
            </mesh>

            {/* Center Dashed Lane Marking */}
            <DashedLine
              start={-length / 2 + 2}
              end={length / 2 - 2}
              axis={isEW ? 'x' : 'z'}
              count={dashCount}
            />

            {/* Painted Road-Width Labels directly on Asphalt */}
            {road.labelPositions.map((offset, idx) => (
              <Text
                key={idx}
                position={
                  isEW
                    ? [offset, 0.036, breadth * 0.25]
                    : [breadth * 0.24, 0.036, offset]
                }
                rotation={[-Math.PI / 2, 0, isEW ? 0 : Math.PI / 2]}
                fontSize={road.widthFeet >= 40 ? 1.05 : 0.72}
                fontWeight="bold"
                letterSpacing={0.08}
                color="#FAF8F5"
                fillOpacity={0.88}
                anchorX="center"
                anchorY="middle"
              >
                {road.label}
              </Text>
            ))}
          </group>
        );
      })}

      <CentralLandscapedPark
        paverTex={paverTex}
        grassTex={grassTex}
        waterBump={waterBump}
      />
      <PocketPark
        bounds={POCKET_PARK_WEST}
        label="GREEN LAWN"
        paverTex={paverTex}
        grassTex={grassTex}
      />
      <PocketPark
        bounds={POCKET_PARK_EAST}
        label="AMENITY PARK"
        paverTex={paverTex}
        grassTex={grassTex}
      />

      {/* Dedicated Visitor Parking Bays */}
      <VisitorParkingBay position={[4.5, 0, -31.2]} />
      <VisitorParkingBay position={[36, 0, -31.2]} />
      <VisitorParkingBay position={[4.5, 0, 1.0]} />

      {/* VIP Palm-Lined 40 FT Main Boulevard */}
      {[-52, -38, -24, -10, 12, 26, 40, 52].map((px, idx) => (
        <group key={`blvd-palm-${idx}`}>
          <PalmTree position={[px, 0.02, -30.5]} scale={0.92} />
          {idx % 2 === 0 && <PalmTree position={[px + 3, 0.02, -21.4]} scale={0.86} />}
        </group>
      ))}
    </group>
  );
}
