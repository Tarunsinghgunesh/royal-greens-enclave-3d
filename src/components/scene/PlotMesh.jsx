import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Text } from '@react-three/drei';
import * as THREE from 'three';
import CutawayHouse3D from './CutawayHouse3D';
import { getConcreteTextures, getGrassTextures } from '../../utils/proceduralTextures';

const STATUS_COLORS = {
  'Open Plot': {
    fill: '#10B981',
    hover: '#34D399',
    label: 'Available',
  },
  Reserved: {
    fill: '#F59E0B',
    hover: '#FBBF24',
    label: 'Reserved',
  },
  'Sold Out': {
    fill: '#EF4444',
    hover: '#F87171',
    label: 'Sold Out',
  },
};

export default function PlotMesh({
  plot,
  placement,
  isSelected,
  isDimmed,
  showHouse,
  onSelect,
  onHoverChange,
}) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);

  const grassTex = useMemo(() => getGrassTextures(2, 2), []);
  const stoneTex = useMemo(() => getConcreteTextures(2, 1), []);

  const palette = STATUS_COLORS[plot.status] || STATUS_COLORS['Open Plot'];
  const baseHeight = 0.24;

  const borderGeometry = useMemo(() => {
    const box = new THREE.BoxGeometry(placement.width, baseHeight + 0.1, placement.depth);
    return new THREE.EdgesGeometry(box);
  }, [placement.width, placement.depth]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetY = isSelected ? 0.28 : hovered ? 0.36 : 0;
    groupRef.current.position.y +=
      (targetY - groupRef.current.position.y) * Math.min(1, delta * 11);
  });

  const handlePointerOver = (e) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
    onHoverChange?.(plot);
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = 'auto';
    onHoverChange?.(null);
  };

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect(plot, placement);
  };

  const overlayColor = hovered || isSelected ? palette.hover : palette.fill;
  const glassOpacity = isDimmed ? 0.16 : hovered || isSelected ? 0.68 : 0.5;

  return (
    <group ref={groupRef} position={[placement.x, 0, placement.z]}>
      {/* Sculpted Travertine Stone Plinth Base */}
      <mesh position={[0, baseHeight * 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[placement.width - 0.1, baseHeight * 0.84, placement.depth - 0.1]} />
        <meshStandardMaterial
          color="#ebe6dc"
          map={stoneTex.map}
          bumpMap={stoneTex.bumpMap}
          bumpScale={0.025}
          roughness={0.75}
        />
      </mesh>

      {/* Lush Natural Grass Lawn inside Parcel */}
      <mesh position={[0, baseHeight * 0.86, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[placement.width - 0.36, placement.depth - 0.36]} />
        <meshStandardMaterial
          color="#bbf7d0"
          map={grassTex.map}
          bumpMap={grassTex.bumpMap}
          bumpScale={0.04}
          roughness={0.92}
        />
      </mesh>

      {/* Architectural Translucent Glass-Lens Status Overlay */}
      <mesh
        position={[0, baseHeight + 0.02, 0]}
        receiveShadow
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <boxGeometry args={[placement.width - 0.28, 0.05, placement.depth - 0.28]} />
        <meshPhysicalMaterial
          color={overlayColor}
          roughness={0.14}
          metalness={0.08}
          clearcoat={0.85}
          clearcoatRoughness={0.12}
          transparent
          opacity={glassOpacity}
        />
      </mesh>

      {/* Crisp Architectural White Perimeter Coping */}
      <mesh position={[0, baseHeight + 0.05, -placement.depth / 2 + 0.16]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[placement.width - 0.14, 0.15]} />
        <meshBasicMaterial color="#FAF8F5" transparent={isDimmed} opacity={isDimmed ? 0.35 : 0.96} />
      </mesh>
      <mesh position={[0, baseHeight + 0.05, placement.depth / 2 - 0.16]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[placement.width - 0.14, 0.15]} />
        <meshBasicMaterial color="#FAF8F5" transparent={isDimmed} opacity={isDimmed ? 0.35 : 0.96} />
      </mesh>
      <mesh position={[-placement.width / 2 + 0.16, baseHeight + 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.15, placement.depth - 0.14]} />
        <meshBasicMaterial color="#FAF8F5" transparent={isDimmed} opacity={isDimmed ? 0.35 : 0.96} />
      </mesh>
      <mesh position={[placement.width / 2 - 0.16, baseHeight + 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.15, placement.depth - 0.14]} />
        <meshBasicMaterial color="#FAF8F5" transparent={isDimmed} opacity={isDimmed ? 0.35 : 0.96} />
      </mesh>

      {/* Subtle Corner Demarcation Bollard Uplights */}
      {[
        [-placement.width / 2 + 0.24, -placement.depth / 2 + 0.24],
        [placement.width / 2 - 0.24, placement.depth / 2 - 0.24],
      ].map(([bx, bz], idx) => (
        <mesh key={idx} position={[bx, baseHeight + 0.09, bz]}>
          <cylinderGeometry args={[0.06, 0.07, 0.12, 8]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#D4AF37"
            emissiveIntensity={isSelected ? 1.8 : 0.5}
          />
        </mesh>
      ))}

      {isSelected && (
        <lineSegments position={[0, baseHeight / 2 + 0.04, 0]} geometry={borderGeometry}>
          <lineBasicMaterial color="#D4AF37" />
        </lineSegments>
      )}

      {/* Crisp Serial Plot Number (1..32) */}
      {!showHouse && (
        <Text
          position={[0, baseHeight + 0.065, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={Math.min(placement.width, placement.depth) * 0.34}
          fontWeight="bold"
          color="#FFFFFF"
          outlineWidth={0.045}
          outlineColor="#090D16"
          fillOpacity={isDimmed ? 0.35 : 1}
          anchorX="center"
          anchorY="middle"
        >
          {plot.plot_no}
        </Text>
      )}

      {hovered && (
        <Html
          position={[0, showHouse ? 2.6 : 1.38, 0]}
          center
          distanceFactor={42}
          style={{ pointerEvents: 'none' }}
        >
          <div className="whitespace-nowrap rounded-full bg-[#090D16]/95 px-3.5 py-1.5 text-xs font-semibold text-[#F7F5F0] shadow-xl ring-1 ring-[#D4AF37]/40 backdrop-blur-md">
            Plot {plot.plot_no} • {palette.label} • {plot.dimensionsCompact}
          </div>
        </Html>
      )}

      <CutawayHouse3D
        placement={placement}
        facing={plot.facing}
        visible={Boolean(isSelected && showHouse)}
      />
    </group>
  );
}
