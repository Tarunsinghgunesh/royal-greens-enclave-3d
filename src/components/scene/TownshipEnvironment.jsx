import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { Sky, Text } from '@react-three/drei';
import * as THREE from 'three';
import { GATE_POSITION, TOWNSHIP_BOUNDS } from '../../data/townshipLayout';
import { getConcreteTextures, getGrassTextures } from '../../utils/proceduralTextures';

const dummy = new THREE.Object3D();

function setInstanceMatrix(mesh, idx, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, rx = 0, rz = 0) {
  dummy.position.set(x, y, z);
  dummy.rotation.set(rx, ry, rz);
  dummy.scale.set(sx, sy, sz);
  dummy.updateMatrix();
  mesh.setMatrixAt(idx, dummy.matrix);
}

function InstancedPineTrees({ items }) {
  const trunkRef = useRef();
  const c1Ref = useRef();
  const c2Ref = useRef();
  const c3Ref = useRef();

  useLayoutEffect(() => {
    items.forEach(([x, z, scale], i) => {
      if (trunkRef.current) setInstanceMatrix(trunkRef.current, i, x, 0.7 * scale, z, scale, scale, scale);
      if (c1Ref.current) setInstanceMatrix(c1Ref.current, i, x, 2.05 * scale, z, scale, scale, scale);
      if (c2Ref.current) setInstanceMatrix(c2Ref.current, i, x, 3.1 * scale, z, scale, scale, scale);
      if (c3Ref.current) setInstanceMatrix(c3Ref.current, i, x, 3.95 * scale, z, scale, scale, scale);
    });
    [trunkRef, c1Ref, c2Ref, c3Ref].forEach((r) => {
      if (r.current) r.current.instanceMatrix.needsUpdate = true;
    });
  }, [items]);

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[null, null, items.length]} castShadow>
        <cylinderGeometry args={[0.16, 0.24, 1.4, 7]} />
        <meshStandardMaterial color="#5c3a1e" roughness={0.92} />
      </instancedMesh>
      <instancedMesh ref={c1Ref} args={[null, null, items.length]} castShadow receiveShadow>
        <coneGeometry args={[1.08, 2.1, 7]} />
        <meshStandardMaterial color="#245c34" roughness={0.85} />
      </instancedMesh>
      <instancedMesh ref={c2Ref} args={[null, null, items.length]} castShadow>
        <coneGeometry args={[0.8, 1.7, 7]} />
        <meshStandardMaterial color="#2f7041" roughness={0.82} />
      </instancedMesh>
      <instancedMesh ref={c3Ref} args={[null, null, items.length]} castShadow>
        <coneGeometry args={[0.5, 1.2, 7]} />
        <meshStandardMaterial color="#3c8750" roughness={0.8} />
      </instancedMesh>
    </group>
  );
}

function InstancedDeciduousTrees({ items }) {
  const trunkRef = useRef();
  const crownRef = useRef();
  const sideRef = useRef();

  useLayoutEffect(() => {
    items.forEach(([x, z, scale], i) => {
      if (trunkRef.current) setInstanceMatrix(trunkRef.current, i, x, 0.85 * scale, z, scale, scale, scale);
      if (crownRef.current) setInstanceMatrix(crownRef.current, i, x, 2.25 * scale, z, scale, scale, scale);
      if (sideRef.current) setInstanceMatrix(sideRef.current, i, x + 0.52 * scale, 1.9 * scale, z + 0.32 * scale, scale, scale, scale);
    });
    [trunkRef, crownRef, sideRef].forEach((r) => {
      if (r.current) r.current.instanceMatrix.needsUpdate = true;
    });
  }, [items]);

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[null, null, items.length]} castShadow>
        <cylinderGeometry args={[0.16, 0.26, 1.7, 7]} />
        <meshStandardMaterial color="#684323" roughness={0.92} />
      </instancedMesh>
      <instancedMesh ref={crownRef} args={[null, null, items.length]} castShadow receiveShadow>
        <icosahedronGeometry args={[1.08, 1]} />
        <meshStandardMaterial color="#357a44" roughness={0.86} flatShading />
      </instancedMesh>
      <instancedMesh ref={sideRef} args={[null, null, items.length]} castShadow>
        <icosahedronGeometry args={[0.68, 1]} />
        <meshStandardMaterial color="#469653" roughness={0.85} flatShading />
      </instancedMesh>
    </group>
  );
}

function InstancedStreetLamps({ positions, isSunset }) {
  const poleRef = useRef();
  const bulbRef = useRef();

  useLayoutEffect(() => {
    positions.forEach(([x, z], i) => {
      if (poleRef.current) setInstanceMatrix(poleRef.current, i, x, 1.45, z);
      if (bulbRef.current) setInstanceMatrix(bulbRef.current, i, x, 2.95, z);
    });
    if (poleRef.current) poleRef.current.instanceMatrix.needsUpdate = true;
    if (bulbRef.current) bulbRef.current.instanceMatrix.needsUpdate = true;
  }, [positions]);

  return (
    <group>
      <instancedMesh ref={poleRef} args={[null, null, positions.length]} castShadow>
        <cylinderGeometry args={[0.055, 0.095, 2.9, 7]} />
        <meshStandardMaterial color="#1f2937" metalness={0.65} roughness={0.35} />
      </instancedMesh>
      <instancedMesh ref={bulbRef} args={[null, null, positions.length]}>
        <sphereGeometry args={[0.18, 8, 8]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#f59e0b"
          emissiveIntensity={isSunset ? 2.4 : 0.75}
        />
      </instancedMesh>
    </group>
  );
}

function InstancedCctvPoles({ items }) {
  const mastRef = useRef();
  const camRef = useRef();
  const ledRef = useRef();

  useLayoutEffect(() => {
    items.forEach(([x, z, ry], i) => {
      const cos = Math.cos(ry);
      const sin = Math.sin(ry);
      if (mastRef.current) setInstanceMatrix(mastRef.current, i, x, 1.75, z, 1, 1, 1, ry);
      if (camRef.current) setInstanceMatrix(camRef.current, i, x + 0.42 * cos, 3.28, z - 0.42 * sin, 1, 1, 1, ry, 0, -0.35);
      if (ledRef.current) setInstanceMatrix(ledRef.current, i, x + 0.6 * cos, 3.24, z - 0.6 * sin, 1, 1, 1, ry);
    });
    [mastRef, camRef, ledRef].forEach((r) => {
      if (r.current) r.current.instanceMatrix.needsUpdate = true;
    });
  }, [items]);

  return (
    <group>
      <instancedMesh ref={mastRef} args={[null, null, items.length]}>
        <cylinderGeometry args={[0.06, 0.08, 3.5, 7]} />
        <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.28} />
      </instancedMesh>
      <instancedMesh ref={camRef} args={[null, null, items.length]}>
        <boxGeometry args={[0.34, 0.16, 0.16]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.35} />
      </instancedMesh>
      <instancedMesh ref={ledRef} args={[null, null, items.length]}>
        <sphereGeometry args={[0.05, 6, 6]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={2.4} />
      </instancedMesh>
    </group>
  );
}

function GatedEntrance({ isSunset, concreteTex }) {
  const { x, z } = GATE_POSITION;
  return (
    <group position={[x, 0, z]}>
      <mesh position={[3.5, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 8.2]} />
        <meshStandardMaterial color="#252b34" roughness={0.85} />
      </mesh>

      {[-4.3, 4.3].map((zOff, idx) => (
        <group key={idx} position={[0, 0, zOff]}>
          <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.45, 3.7, 1.45]} />
            <meshStandardMaterial
              color="#ede8df"
              map={concreteTex.map}
              bumpMap={concreteTex.bumpMap}
              bumpScale={0.04}
              roughness={0.72}
            />
          </mesh>
          <mesh position={[0, 3.82, 0]}>
            <boxGeometry args={[1.7, 0.28, 1.7]} />
            <meshStandardMaterial color="#B8860B" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh position={[0.74, 2.45, 0]}>
            <boxGeometry args={[0.12, 0.45, 0.25]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#f59e0b"
              emissiveIntensity={isSunset ? 2.4 : 0.6}
            />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 3.55, 0]} castShadow>
        <boxGeometry args={[1.05, 0.78, 9.4]} />
        <meshStandardMaterial color="#111315" roughness={0.45} metalness={0.25} />
      </mesh>
      <Text
        position={[0.55, 3.58, 0]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.42}
        fontWeight="bold"
        color="#FAF8F5"
        anchorX="center"
        anchorY="middle"
      >
        ROYAL GREENS ENCLAVE
      </Text>

      <group position={[-1.4, 0, -5.6]}>
        <mesh position={[0, 0.95, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 1.9, 1.8]} />
          <meshStandardMaterial color="#f1ede4" map={concreteTex.map} roughness={0.75} />
        </mesh>
        <mesh position={[0, 1.98, 0]}>
          <boxGeometry args={[2.5, 0.2, 2.1]} />
          <meshStandardMaterial color="#1B4332" roughness={0.5} />
        </mesh>
      </group>

      <mesh position={[0, 0.7, -1.9]}>
        <boxGeometry args={[0.14, 0.14, 3.5]} />
        <meshStandardMaterial color="#B8860B" metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.7, 1.9]}>
        <boxGeometry args={[0.14, 0.14, 3.5]} />
        <meshStandardMaterial color="#FAF8F5" roughness={0.4} />
      </mesh>
    </group>
  );
}

function PerimeterWalls({ concreteTex }) {
  const { xMin, xMax, zMin, zMax } = TOWNSHIP_BOUNDS;
  const width = xMax - xMin;
  const depth = zMax - zMin;
  const xMid = (xMin + xMax) / 2;
  const zMid = (zMin + zMax) / 2;
  const wallHeight = 1.3;
  const wallThick = 0.45;
  const northEastSegLen = -30.5 - zMin;
  const southEastSegLen = zMax - -21.5;

  const pillars = useMemo(() => {
    const pts = [];
    for (let x = xMin; x <= xMax; x += 12) {
      pts.push([x, zMin], [x, zMax]);
    }
    for (let z = zMin + 10; z < zMax; z += 12) {
      pts.push([xMin, z]);
      if (z < -31 || z > -21) pts.push([xMax, z]);
    }
    return pts;
  }, [xMin, xMax, zMin, zMax]);

  const pillarRef = useRef();
  useLayoutEffect(() => {
    pillars.forEach(([px, pz], idx) => {
      if (pillarRef.current) setInstanceMatrix(pillarRef.current, idx, px, 0.8, pz);
    });
    if (pillarRef.current) pillarRef.current.instanceMatrix.needsUpdate = true;
  }, [pillars]);

  return (
    <group>
      <mesh position={[xMid, wallHeight / 2, zMin]} receiveShadow>
        <boxGeometry args={[width, wallHeight, wallThick]} />
        <meshStandardMaterial color="#e8e4dc" map={concreteTex.map} roughness={0.85} />
      </mesh>
      <mesh position={[xMid, wallHeight / 2, zMax]} receiveShadow>
        <boxGeometry args={[width, wallHeight, wallThick]} />
        <meshStandardMaterial color="#e8e4dc" map={concreteTex.map} roughness={0.85} />
      </mesh>
      <mesh position={[xMin, wallHeight / 2, zMid]} receiveShadow>
        <boxGeometry args={[wallThick, wallHeight, depth]} />
        <meshStandardMaterial color="#e8e4dc" map={concreteTex.map} roughness={0.85} />
      </mesh>
      {northEastSegLen > 0 && (
        <mesh position={[xMax, wallHeight / 2, zMin + northEastSegLen / 2]} receiveShadow>
          <boxGeometry args={[wallThick, wallHeight, northEastSegLen]} />
          <meshStandardMaterial color="#e8e4dc" map={concreteTex.map} roughness={0.85} />
        </mesh>
      )}
      <mesh position={[xMax, wallHeight / 2, -21.5 + southEastSegLen / 2]} receiveShadow>
        <boxGeometry args={[wallThick, wallHeight, southEastSegLen]} />
        <meshStandardMaterial color="#e8e4dc" map={concreteTex.map} roughness={0.85} />
      </mesh>

      <instancedMesh ref={pillarRef} args={[null, null, pillars.length]}>
        <boxGeometry args={[0.74, 1.6, 0.74]} />
        <meshStandardMaterial color="#d8d2c7" map={concreteTex.map} roughness={0.8} />
      </instancedMesh>
    </group>
  );
}

export default function TownshipEnvironment({ lightingMode = 'day' }) {
  const isSunset = lightingMode === 'sunset';
  const grassTex = useMemo(() => getGrassTextures(22, 22), []);
  const lawnTex = useMemo(() => getGrassTextures(12, 8), []);
  const concreteTex = useMemo(() => getConcreteTextures(4, 2), []);

  const { pineTrees, decTrees } = useMemo(() => {
    const pines = [
      [-68, -38, 1.15], [-38, -38, 1.2], [-2, -38, 1.25], [34, -38, 1.15],
      [68, -38, 1.2], [-50, 41, 1.2], [-14, 41, 1.15], [22, 41, 1.2],
      [58, 41, 1.15], [-69, -20, 1.15], [-69, 12, 1.2], [70, 4, 1.2],
      [-45, -7, 0.85], [-45, 17, 0.8], [-15, 22, 0.88], [26, 22, 0.82],
    ];
    const decs = [
      [-54, -39, 1.05], [-20, -39, 1.1], [16, -39, 1.0], [50, -39, 1.1],
      [-68, 40, 1.1], [-32, 40, 1.05], [4, 40, 1.15], [40, 40, 1.05],
      [69, 39, 1.1], [-70, -4, 1.1], [-70, 26, 1.05], [69, -12, 1.1],
      [69, 20, 1.1], [-45, -1, 0.8], [-45, 11, 0.82], [-23, 22, 0.85],
      [40, 21, 0.8], [58, -14, 0.85],
    ];
    return { pineTrees: pines, decTrees: decs };
  }, []);

  const lamps = useMemo(
    () => [
      [-48, -21.6], [-24, -21.6], [0, -21.6], [24, -21.6], [48, -21.6],
      [-30, 8.4], [-4, 8.4], [22, 8.4], [48, 8.4],
    ],
    []
  );

  const cctvPoles = useMemo(
    () => [
      [58, -21, -Math.PI * 0.75],
      [-60, -21, -Math.PI * 0.25],
      [-60, 32, Math.PI * 0.25],
      [58, 32, Math.PI * 0.75],
    ],
    []
  );

  return (
    <group>
      <color attach="background" args={[isSunset ? '#2c1e2e' : '#cbe6fa']} />
      <fog
        attach="fog"
        args={[isSunset ? '#f59e8b' : '#dceefb', isSunset ? 110 : 145, isSunset ? 245 : 295]}
      />
      <Sky
        distance={4500}
        sunPosition={isSunset ? [95, 10, -35] : [65, 85, 45]}
        inclination={isSunset ? 0.49 : 0.25}
        azimuth={isSunset ? 0.15 : 0.25}
        turbidity={isSunset ? 10 : 3.2}
        rayleigh={isSunset ? 3.2 : 0.8}
      />

      <hemisphereLight
        args={[
          isSunset ? '#fdba74' : '#e0f2fe',
          isSunset ? '#1e293b' : '#365314',
          isSunset ? 0.78 : 0.94,
        ]}
      />
      <ambientLight intensity={isSunset ? 0.24 : 0.34} />
      <directionalLight
        position={isSunset ? [95, 32, -25] : [65, 92, 55]}
        intensity={isSunset ? 2.4 : 2.15}
        color={isSunset ? '#fb923c' : '#fff8e7'}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-75}
        shadow-camera-right={75}
        shadow-camera-top={55}
        shadow-camera-bottom={-55}
        shadow-camera-near={10}
        shadow-camera-far={200}
        shadow-bias={-0.0005}
      />

      {/* Surrounding Grass Terrain */}
      <mesh position={[0, -0.08, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[420, 420]} />
        <meshStandardMaterial
          color={isSunset ? '#3b662f' : '#ffffff'}
          map={grassTex.map}
          bumpMap={grassTex.bumpMap}
          bumpScale={0.07}
          roughness={0.95}
        />
      </mesh>

      {/* Manicured Township Lawn */}
      <mesh position={[0.5, -0.04, 0.75]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[125, 67.5]} />
        <meshStandardMaterial
          color={isSunset ? '#497d3b' : '#dcfce7'}
          map={lawnTex.map}
          bumpMap={lawnTex.bumpMap}
          bumpScale={0.04}
          roughness={0.92}
        />
      </mesh>

      <PerimeterWalls concreteTex={concreteTex} />
      <GatedEntrance isSunset={isSunset} concreteTex={concreteTex} />

      <InstancedPineTrees items={pineTrees} />
      <InstancedDeciduousTrees items={decTrees} />
      <InstancedStreetLamps positions={lamps} isSunset={isSunset} />
      <InstancedCctvPoles items={cctvPoles} />
    </group>
  );
}
