import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { getConcreteTextures, getWoodTextures } from '../../utils/proceduralTextures';

export function getHouseOrientation(placement, facing = 'East') {
  const f = facing.toLowerCase();
  if (f.includes('north')) {
    return { rotationY: Math.PI, localW: placement.width, localD: placement.depth };
  }
  if (f.includes('east')) {
    return { rotationY: Math.PI / 2, localW: placement.depth, localD: placement.width };
  }
  if (f.includes('west')) {
    return { rotationY: -Math.PI / 2, localW: placement.depth, localD: placement.width };
  }
  return { rotationY: 0, localW: placement.width, localD: placement.depth };
}

function PlasterWall({ position, size, concreteTex, hasSpotlight = false }) {
  const [w, h, d] = size;
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial
          color="#F8FAFC"
          map={concreteTex.map}
          bumpMap={concreteTex.bumpMap}
          bumpScale={0.015}
          roughness={0.86}
        />
      </mesh>
      {/* Clean Architectural Cutaway Coping */}
      <mesh position={[0, h / 2 + 0.018, 0]}>
        <boxGeometry args={[w + 0.015, 0.036, d + 0.015]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>
      {/* Recessed Ceiling Spotlight Disc */}
      {hasSpotlight && (
        <mesh position={[0, h / 2 - 0.08, d / 2 + 0.06]}>
          <cylinderGeometry args={[0.07, 0.07, 0.02, 10]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#fbbf24"
            emissiveIntensity={1.6}
          />
        </mesh>
      )}
    </group>
  );
}

function RoomLabel({ position, text }) {
  return (
    <group position={position}>
      <Text
        position={[0, 0.04, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.23}
        fontWeight="bold"
        color="#0F172A"
        anchorX="center"
        anchorY="middle"
      >
        {text}
      </Text>
      <Text
        position={[0, 1.42, 0]}
        rotation={[-0.35, 0, 0]}
        fontSize={0.2}
        fontWeight="bold"
        color="#FAF8F5"
        outlineWidth={0.03}
        outlineColor="#090D16"
        anchorX="center"
        anchorY="middle"
      >
        {text}
      </Text>
    </group>
  );
}

export default function CutawayHouse3D({ placement, facing, visible }) {
  const groupRef = useRef();
  const animProgress = useRef(0);

  const woodTex = useMemo(() => getWoodTextures(2, 2), []);
  const marbleTex = useMemo(() => getConcreteTextures(3, 3), []);

  const { rotationY, localW, localD } = getHouseOrientation(placement, facing);

  const padX = Math.max(0.35, localW * 0.08);
  const padZFront = Math.max(0.55, localD * 0.14);
  const padZBack = Math.max(0.32, localD * 0.07);

  const houseW = Math.max(3.6, localW - padX * 2);
  const houseD = Math.max(4.4, localD - padZFront - padZBack);
  const houseCenterZ = (padZBack - padZFront) / 2;

  const wallH = 1.2;
  const wallT = 0.13;

  useFrame((_, delta) => {
    const target = visible ? 1 : 0;
    animProgress.current += (target - animProgress.current) * Math.min(1, delta * 7.5);
    const t = animProgress.current;
    if (groupRef.current) {
      groupRef.current.visible = t > 0.01;
      const eased = 1 - Math.pow(1 - t, 3);
      groupRef.current.position.y = 0.22 + (1 - eased) * -1.4;
      groupRef.current.scale.set(1, Math.max(0.02, eased), 1);
    }
  });

  const halfW = houseW / 2;
  const halfD = houseD / 2;
  const midZ = 0.08 * houseD;
  const splitX = -0.05 * houseW;

  return (
    <group
      ref={groupRef}
      position={[0, 0.22, 0]}
      rotation={[0, rotationY, 0]}
      visible={false}
    >
      <group position={[0, 0, houseCenterZ]}>
        {/* Warm Interior Recessed Spotlight Glow */}
        <pointLight position={[0, 1.55, 0]} intensity={1.35} distance={7.5} color="#fde68a" />

        {/* Architectural Travertine Plinth */}
        <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
          <boxGeometry args={[houseW + 0.26, 0.12, houseD + 0.26]} />
          <meshStandardMaterial
            color="#e7e3da"
            map={marbleTex.map}
            bumpMap={marbleTex.bumpMap}
            bumpScale={0.015}
            roughness={0.78}
          />
        </mesh>

        {/* Compound Boundary Wall with Front Driveway Gap */}
        <mesh position={[0, 0.24, -localD / 2 + 0.2]} castShadow>
          <boxGeometry args={[localW - 0.3, 0.36, 0.12]} />
          <meshStandardMaterial color="#e7e3da" map={marbleTex.map} roughness={0.85} />
        </mesh>
        <mesh position={[-localW / 2 + 0.2, 0.24, 0]} castShadow>
          <boxGeometry args={[0.12, 0.36, localD - 0.3]} />
          <meshStandardMaterial color="#e7e3da" map={marbleTex.map} roughness={0.85} />
        </mesh>
        <mesh position={[localW / 2 - 0.2, 0.24, 0]} castShadow>
          <boxGeometry args={[0.12, 0.36, localD - 0.3]} />
          <meshStandardMaterial color="#e7e3da" map={marbleTex.map} roughness={0.85} />
        </mesh>

        {/* Covered Car Parking Porch */}
        <group position={[halfW - 0.85, 0.06, halfD + 0.45]}>
          <mesh position={[0, 0.02, 0]} receiveShadow>
            <boxGeometry args={[1.65, 0.04, 1.4]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.85} />
          </mesh>
          <mesh position={[0, 1.05, 0]} castShadow>
            <boxGeometry args={[1.7, 0.07, 1.45]} />
            <meshStandardMaterial color="#8b5a2b" map={woodTex.map} roughness={0.62} />
          </mesh>
          <mesh position={[0.76, 0.52, 0.62]} castShadow>
            <boxGeometry args={[0.07, 1.04, 0.07]} />
            <meshStandardMaterial color="#090D16" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[-0.76, 0.52, 0.62]} castShadow>
            <boxGeometry args={[0.07, 1.04, 0.07]} />
            <meshStandardMaterial color="#090D16" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.24, 0.04]} castShadow>
            <boxGeometry args={[0.85, 0.32, 1.15]} />
            <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.32} />
          </mesh>
          <mesh position={[0, 0.44, 0]} castShadow>
            <boxGeometry args={[0.72, 0.2, 0.65]} />
            <meshStandardMaterial color="#334155" roughness={0.18} />
          </mesh>
        </group>

        {/* Front Veranda with Glass Railing & Brushed Steel Top Rail */}
        <mesh position={[splitX - houseW * 0.12, 0.03, halfD + 0.34]} receiveShadow>
          <boxGeometry args={[1.25, 0.06, 0.48]} />
          <meshStandardMaterial color="#d6d3cb" roughness={0.75} />
        </mesh>
        <mesh position={[-halfW * 0.42, 0.34, halfD + 0.32]}>
          <boxGeometry args={[houseW * 0.48, 0.38, 0.04]} />
          <meshStandardMaterial color="#bae6fd" transparent opacity={0.42} roughness={0.1} metalness={0.2} />
        </mesh>
        <mesh position={[-halfW * 0.42, 0.54, halfD + 0.32]}>
          <boxGeometry args={[houseW * 0.5, 0.04, 0.06]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* === ARCHITECTURAL FLOORING ZONES === */}
        {/* LIVING: Carrara Marble Tiles */}
        <mesh position={[(-halfW + splitX) / 2, 0.13, (midZ + halfD) / 2]} receiveShadow>
          <boxGeometry args={[splitX + halfW - 0.04, 0.03, halfD - midZ - 0.04]} />
          <meshStandardMaterial color="#f5f2eb" map={marbleTex.map} roughness={0.35} />
        </mesh>
        {/* DINING: Warm Travertine */}
        <mesh position={[(splitX + halfW) / 2, 0.13, (0.0 + halfD) / 2]} receiveShadow>
          <boxGeometry args={[halfW - splitX - 0.04, 0.03, halfD - 0.04]} />
          <meshStandardMaterial color="#eee7da" map={marbleTex.map} roughness={0.4} />
        </mesh>
        {/* KITCHEN: Slate Ceramic */}
        <mesh position={[(splitX + halfW * 0.35) / 2, 0.13, (-halfD + 0.0) / 2]} receiveShadow>
          <boxGeometry args={[halfW * 0.35 - splitX - 0.04, 0.03, halfD - 0.04]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.45} />
        </mesh>
        {/* BATHROOM: Cool Porcelain */}
        <mesh position={[(halfW * 0.35 + halfW) / 2, 0.13, (-halfD + 0.0) / 2]} receiveShadow>
          <boxGeometry args={[halfW * 0.65 - 0.04, 0.03, halfD - 0.04]} />
          <meshStandardMaterial color="#e0f2fe" roughness={0.3} />
        </mesh>
        {/* MASTER BEDROOM: Warm Oak Wooden Flooring */}
        <mesh position={[(-halfW + splitX) / 2, 0.13, (-halfD + midZ) / 2]} receiveShadow>
          <boxGeometry args={[splitX + halfW - 0.04, 0.03, midZ + halfD - 0.04]} />
          <meshStandardMaterial
            color="#d8b68c"
            map={woodTex.map}
            bumpMap={woodTex.bumpMap}
            bumpScale={0.02}
            roughness={0.62}
          />
        </mesh>

        {/* === MATTE PLASTER ARCHITECTURAL WALLS WITH RECESSED SPOTLIGHTS === */}
        <PlasterWall position={[0, wallH / 2 + 0.12, -halfD]} size={[houseW, wallH, wallT]} concreteTex={marbleTex} hasSpotlight />
        <PlasterWall position={[-halfW, wallH / 2 + 0.12, 0]} size={[wallT, wallH, houseD]} concreteTex={marbleTex} hasSpotlight />
        <PlasterWall position={[halfW, wallH / 2 + 0.12, 0]} size={[wallT, wallH, houseD]} concreteTex={marbleTex} />
        {/* Low Front Cutaway Wall with Glazed Window Band */}
        <PlasterWall position={[-halfW * 0.62, 0.38 + 0.12, halfD]} size={[houseW * 0.72, 0.76, wallT]} concreteTex={marbleTex} />
        <PlasterWall position={[halfW * 0.58, 0.38 + 0.12, halfD]} size={[houseW * 0.8, 0.76, wallT]} concreteTex={marbleTex} />

        {/* Interior Partitions */}
        <PlasterWall position={[(-halfW + splitX) / 2 - 0.25, wallH / 2 + 0.12, midZ]} size={[splitX + halfW - 0.7, wallH * 0.92, wallT * 0.85]} concreteTex={marbleTex} hasSpotlight />
        <PlasterWall position={[splitX, wallH / 2 + 0.12, -halfD * 0.48]} size={[wallT * 0.85, wallH * 0.92, halfD * 0.96]} concreteTex={marbleTex} />
        <PlasterWall position={[halfW * 0.35, wallH / 2 + 0.12, -halfD * 0.48]} size={[wallT * 0.85, wallH * 0.92, halfD * 0.96]} concreteTex={marbleTex} />
        <PlasterWall position={[halfW * 0.55, wallH / 2 + 0.12, 0.0]} size={[halfW * 0.85, wallH * 0.92, wallT * 0.85]} concreteTex={marbleTex} />

        {/* Roof Parapet Framing Rear Terrace Garden */}
        <group position={[-halfW * 0.45, wallH + 0.15, -halfD * 0.45]}>
          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[houseW * 0.48, 0.07, houseD * 0.44]} />
            <meshStandardMaterial color="#e5e1d8" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.06, 0]}>
            <boxGeometry args={[houseW * 0.38, 0.05, houseD * 0.34]} />
            <meshStandardMaterial color="#2f6f44" roughness={0.9} />
          </mesh>
          {/* Low Parapet Trim */}
          <mesh position={[0, 0.14, houseD * 0.21]}>
            <boxGeometry args={[houseW * 0.48, 0.18, 0.06]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.8} />
          </mesh>
        </group>

        {/* === REALISTIC SCALED FURNITURE === */}
        {/* Living: Linen Sectional Sofa, Walnut Coffee Table, Wool Rug */}
        <group position={[(-halfW + splitX) / 2, 0.14, (midZ + halfD) / 2]}>
          <mesh position={[0.1, 0.01, 0]} receiveShadow>
            <boxGeometry args={[1.45, 0.02, 1.05]} />
            <meshStandardMaterial color="#d6d3cb" roughness={0.95} />
          </mesh>
          <mesh position={[-0.42, 0.16, -0.15]} castShadow>
            <boxGeometry args={[0.48, 0.28, 1.25]} />
            <meshStandardMaterial color="#475569" roughness={0.85} />
          </mesh>
          <mesh position={[-0.6, 0.28, -0.15]} castShadow>
            <boxGeometry args={[0.14, 0.36, 1.25]} />
            <meshStandardMaterial color="#334155" roughness={0.85} />
          </mesh>
          <mesh position={[-0.48, 0.33, -0.42]} castShadow>
            <boxGeometry args={[0.14, 0.15, 0.22]} />
            <meshStandardMaterial color="#D4AF37" roughness={0.75} />
          </mesh>
          <mesh position={[0.18, 0.14, -0.1]} castShadow>
            <boxGeometry args={[0.45, 0.16, 0.72]} />
            <meshStandardMaterial color="#7c532e" map={woodTex.map} roughness={0.5} />
          </mesh>
        </group>

        {/* Dining Table + Chairs */}
        <group position={[(splitX + halfW) / 2, 0.14, (0.0 + halfD) / 2]}>
          <mesh position={[0, 0.26, 0]} castShadow>
            <boxGeometry args={[0.92, 0.05, 0.62]} />
            <meshStandardMaterial color="#6b4423" map={woodTex.map} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.13, 0]} castShadow>
            <boxGeometry args={[0.18, 0.24, 0.18]} />
            <meshStandardMaterial color="#1e293b" roughness={0.5} />
          </mesh>
          {[[-0.3, 0.44], [0.3, 0.44], [-0.3, -0.44], [0.3, -0.44]].map(([cx, cz], idx) => (
            <mesh key={idx} position={[cx, 0.18, cz]} castShadow>
              <boxGeometry args={[0.24, 0.26, 0.22]} />
              <meshStandardMaterial color="#b08968" roughness={0.75} />
            </mesh>
          ))}
        </group>

        {/* Kitchen Counter & Stainless Fridge */}
        <group position={[(splitX + halfW * 0.35) / 2, 0.14, -halfD * 0.52]}>
          <mesh position={[0, 0.24, -halfD * 0.34]} castShadow>
            <boxGeometry args={[Math.max(1.1, halfW * 0.35 - splitX - 0.35), 0.46, 0.42]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.48, -halfD * 0.34]} castShadow>
            <boxGeometry args={[Math.max(1.12, halfW * 0.35 - splitX - 0.33), 0.05, 0.45]} />
            <meshStandardMaterial color="#0F172A" roughness={0.25} />
          </mesh>
          <mesh position={[0.45, 0.46, 0.25]} castShadow>
            <boxGeometry args={[0.38, 0.9, 0.38]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.6} roughness={0.25} />
          </mesh>
        </group>

        {/* Master Suite: King Bed, Linen Duvet, Wardrobe */}
        <group position={[(-halfW + splitX) / 2, 0.14, (-halfD + midZ) / 2]}>
          <mesh position={[0, 0.13, -0.1]} castShadow>
            <boxGeometry args={[1.15, 0.22, 1.38]} />
            <meshStandardMaterial color="#6b4423" map={woodTex.map} roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.24, 0.02]} castShadow>
            <boxGeometry args={[1.05, 0.12, 1.15]} />
            <meshStandardMaterial color="#FAF8F5" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.255, 0.22]} castShadow>
            <boxGeometry args={[1.06, 0.13, 0.72]} />
            <meshStandardMaterial color="#64748b" roughness={0.85} />
          </mesh>
          {[-0.26, 0.26].map((px, idx) => (
            <mesh key={idx} position={[px, 0.32, -0.4]} castShadow>
              <boxGeometry args={[0.36, 0.09, 0.22]} />
              <meshStandardMaterial color="#ffffff" roughness={0.9} />
            </mesh>
          ))}
          <mesh position={[0, 0.42, -0.74]} castShadow>
            <boxGeometry args={[1.18, 0.56, 0.08]} />
            <meshStandardMaterial color="#3f2714" roughness={0.6} />
          </mesh>
          <mesh position={[-halfW * 0.34, 0.48, 0.35]} castShadow>
            <boxGeometry args={[0.38, 0.92, 0.85]} />
            <meshStandardMaterial color="#8b5a2b" map={woodTex.map} roughness={0.65} />
          </mesh>
        </group>

        {/* Bathroom Vanity & Glass Shower */}
        <group position={[(halfW * 0.35 + halfW) / 2, 0.14, -halfD * 0.5]}>
          <mesh position={[0.1, 0.24, -halfD * 0.32]} castShadow>
            <boxGeometry args={[0.55, 0.45, 0.32]} />
            <meshStandardMaterial color="#FAF8F5" roughness={0.3} />
          </mesh>
          <mesh position={[-0.22, 0.16, 0.1]} castShadow>
            <cylinderGeometry args={[0.14, 0.12, 0.3, 12]} />
            <meshStandardMaterial color="#ffffff" roughness={0.2} />
          </mesh>
          <mesh position={[0.18, 0.45, 0.25]}>
            <boxGeometry args={[0.04, 0.86, 0.65]} />
            <meshStandardMaterial color="#bae6fd" transparent opacity={0.35} roughness={0.1} />
          </mesh>
        </group>

        {/* Room Labels */}
        <RoomLabel position={[(-halfW + splitX) / 2, 0.14, (midZ + halfD) / 2 + 0.55]} text="LIVING" />
        <RoomLabel position={[(splitX + halfW) / 2, 0.14, (0.0 + halfD) / 2 + 0.5]} text="DINING" />
        <RoomLabel position={[(splitX + halfW * 0.35) / 2, 0.14, -halfD * 0.45]} text="KITCHEN" />
        <RoomLabel position={[(-halfW + splitX) / 2, 0.14, (-halfD + midZ) / 2 + 0.55]} text="MASTER" />
        <RoomLabel position={[(halfW * 0.35 + halfW) / 2, 0.14, -halfD * 0.42]} text="BATH" />
      </group>
    </group>
  );
}
