import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import * as THREE from 'three';
import {
  getAsphaltTextures,
  getConcreteTextures,
  getGrassTextures,
  getWoodTextures,
} from '../../utils/proceduralTextures';

function DriftingCloud({ position, scale = 1, speed = 0.28 }) {
  const ref = useRef();
  const baseX = position[0];

  useFrame(({ clock }) => {
    if (ref.current) {
      const t = clock.getElapsedTime();
      ref.current.position.x = baseX + Math.sin(t * speed * 0.15) * 14;
      ref.current.position.y = position[1] + Math.cos(t * 0.3) * 0.35;
    }
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      {[
        [0, 0, 0, 3.2],
        [2.4, -0.3, 0.4, 2.3],
        [-2.2, -0.2, -0.3, 2.5],
        [0.8, 0.6, -0.5, 2.1],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 12, 12]} />
          <meshStandardMaterial
            color="#fff7ed"
            transparent
            opacity={0.42}
            roughness={1}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function SwayingTree({ position, scale = 1, phase = 0 }) {
  const crownRef = useRef();
  useFrame(({ clock }) => {
    if (crownRef.current) {
      const t = clock.getElapsedTime() + phase;
      crownRef.current.rotation.z = Math.sin(t * 1.1) * 0.04;
      crownRef.current.rotation.x = Math.cos(t * 0.9) * 0.025;
    }
  });

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.22, 1.8, 7]} />
        <meshStandardMaterial color="#5c3a1e" roughness={0.9} />
      </mesh>
      <group ref={crownRef} position={[0, 1.6, 0]}>
        <mesh position={[0, 0.85, 0]} castShadow>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial color="#1B4332" roughness={0.85} flatShading />
        </mesh>
        <mesh position={[0.55, 0.45, 0.3]} castShadow>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshStandardMaterial color="#2d6a4f" roughness={0.85} flatShading />
        </mesh>
      </group>
    </group>
  );
}

function HeroTower({ position, floors = 7, concreteTex, woodTex }) {
  return (
    <group position={position}>
      {/* Main Structural Core */}
      <mesh position={[0, floors * 0.95, 0]} castShadow receiveShadow>
        <boxGeometry args={[7.2, floors * 1.9, 5.4]} />
        <meshStandardMaterial
          color="#d6d0c4"
          map={concreteTex.map}
          bumpMap={concreteTex.bumpMap}
          bumpScale={0.03}
          roughness={0.65}
        />
      </mesh>
      {/* Wood Louver Side Accents */}
      {[-3.7, 3.7].map((lx, idx) => (
        <mesh key={idx} position={[lx, floors * 0.95, 0]}>
          <boxGeometry args={[0.25, floors * 1.85, 4.8]} />
          <meshStandardMaterial color="#b48356" map={woodTex.map} roughness={0.68} />
        </mesh>
      ))}
      {/* Glowing Golden-Hour Floor Windows */}
      {Array.from({ length: floors }).map((_, idx) => (
        <group key={idx} position={[0, 1.4 + idx * 1.85, 0]}>
          <mesh position={[0, 0, 2.74]}>
            <planeGeometry args={[5.8, 0.88]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#f59e0b"
              emissiveIntensity={0.75}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, -0.58, 0]}>
            <boxGeometry args={[7.7, 0.14, 6.0]} />
            <meshStandardMaterial color="#FAF8F5" roughness={0.7} />
          </mesh>
        </group>
      ))}
      {/* Rooftop Pergola */}
      <mesh position={[0, floors * 1.9 + 0.3, 0]}>
        <boxGeometry args={[7.8, 0.4, 5.9]} />
        <meshStandardMaterial color="#111315" roughness={0.5} />
      </mesh>
    </group>
  );
}

function DroneFlyoverRig({ mouseRef, scrollProgressRef }) {
  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime() * 0.085;
    const mx = mouseRef.current.x * 2.8;
    const my = mouseRef.current.y * 1.6;
    const scrollShift = (scrollProgressRef.current || 0) * 8;

    const radius = 38;
    const camX = Math.sin(t) * radius + mx;
    const camZ = Math.cos(t) * radius + 4 + scrollShift;
    const camY = 17.5 + Math.sin(t * 1.5) * 1.6 - my;

    camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.04);
    camera.lookAt(0, 3.5, -2);
  });

  return null;
}

function HeroWorld() {
  const grassTex = useMemo(() => getGrassTextures(16, 16), []);
  const asphaltTex = useMemo(() => getAsphaltTextures(10, 2), []);
  const concreteTex = useMemo(() => getConcreteTextures(3, 2), []);
  const woodTex = useMemo(() => getWoodTextures(1, 3), []);

  const plotPositions = useMemo(() => {
    const arr = [];
    for (let row = 0; row < 3; row += 1) {
      for (let col = 0; col < 6; col += 1) {
        arr.push({
          x: -18 + col * 7.2,
          z: 8 + row * 6.5,
          color: (row + col) % 4 === 0 ? '#F59E0B' : (row + col) % 5 === 0 ? '#EF4444' : '#10B981',
        });
      }
    }
    return arr;
  }, []);

  const trees = useMemo(
    () => [
      [-26, 4, 1.1],
      [-14, 4, 0.95],
      [-2, 4, 1.05],
      [10, 4, 1.0],
      [22, 4, 1.15],
      [-24, -14, 1.2],
      [24, -14, 1.2],
      [-28, 18, 1.1],
      [28, 18, 1.1],
    ],
    []
  );

  return (
    <>
      <color attach="background" args={['#1d1724']} />
      <fog attach="fog" args={['#3b2a33', 38, 125]} />

      <Sky
        distance={4500}
        sunPosition={[85, 7.5, -35]}
        inclination={0.495}
        azimuth={0.14}
        turbidity={11}
        rayleigh={3.4}
      />

      <hemisphereLight args={['#fdba74', '#1B4332', 0.72]} />
      <ambientLight intensity={0.28} />
      <directionalLight
        position={[75, 24, -28]}
        intensity={2.4}
        color="#fb923c"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Golden Hour Grass Terrain */}
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[260, 260]} />
        <meshStandardMaterial
          color="#467a38"
          map={grassTex.map}
          bumpMap={grassTex.bumpMap}
          bumpScale={0.07}
          roughness={0.95}
        />
      </mesh>

      {/* Main 40FT Asphalt Boulevard */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[92, 6.2]} />
        <meshStandardMaterial
          color="#ffffff"
          map={asphaltTex.map}
          bumpMap={asphaltTex.bumpMap}
          bumpScale={0.03}
          roughness={0.86}
        />
      </mesh>

      {/* Plotted Parcels */}
      {plotPositions.map((p, idx) => (
        <group key={idx} position={[p.x, 0.14, p.z]}>
          <mesh receiveShadow castShadow>
            <boxGeometry args={[5.8, 0.24, 4.8]} />
            <meshStandardMaterial
              color={p.color}
              transparent
              opacity={0.76}
              roughness={0.28}
            />
          </mesh>
        </group>
      ))}

      {/* Twin High-Rise Towers */}
      <HeroTower
        position={[-10, 0, -14]}
        floors={7}
        concreteTex={concreteTex}
        woodTex={woodTex}
      />
      <HeroTower
        position={[10, 0, -14]}
        floors={6}
        concreteTex={concreteTex}
        woodTex={woodTex}
      />

      {/* Glowing Streetlamps */}
      {[-22, -11, 0, 11, 22].map((lx, idx) => (
        <group key={idx} position={[lx, 0, -3.4]}>
          <mesh position={[0, 1.4, 0]}>
            <cylinderGeometry args={[0.05, 0.08, 2.8, 6]} />
            <meshStandardMaterial color="#1f2937" />
          </mesh>
          <mesh position={[0, 2.85, 0]}>
            <sphereGeometry args={[0.18, 8, 8]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#f59e0b"
              emissiveIntensity={2.5}
            />
          </mesh>
        </group>
      ))}

      {/* Swaying Trees */}
      {trees.map(([tx, tz, sc], idx) => (
        <SwayingTree key={idx} position={[tx, 0, tz]} scale={sc} phase={idx * 0.8} />
      ))}

      {/* Drifting Clouds */}
      <DriftingCloud position={[-22, 22, -26]} scale={1.4} speed={0.32} />
      <DriftingCloud position={[16, 25, -34]} scale={1.7} speed={0.22} />
      <DriftingCloud position={[2, 20, -18]} scale={1.1} speed={0.38} />
    </>
  );
}

export default function HeroWalkthrough3D({ scrollProgressRef }) {
  const mouseRef = useRef({ x: 0, y: 0 });

  return (
    <div
      className="absolute inset-0 h-full w-full"
      onMouseMove={(e) => {
        mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
      }}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [24, 18, 36], fov: 44, near: 0.5, far: 250 }}
      >
        <HeroWorld />
        <DroneFlyoverRig mouseRef={mouseRef} scrollProgressRef={scrollProgressRef} />
      </Canvas>
    </div>
  );
}
