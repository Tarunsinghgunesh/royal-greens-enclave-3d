import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * First-person 360° Street View camera controller supporting:
 * - Drag-to-look 360° panoramic rotation
 * - W/A/S/D and Arrow keys for forward/backward/turn movement
 * - On-screen HUD directional controls (walkCommand)
 * - Smooth waypoint glide when clicking glowing ground rings
 */
export default function StreetWalkController({
  active,
  activeWaypoint,
  walkCommand,
  bounds = { xMin: -58, xMax: 58, zMin: -30, zMax: 30 },
}) {
  const { camera, gl } = useThree();
  const posRef = useRef(new THREE.Vector3(48, 1.15, -26));
  const yawRef = useRef(Math.PI / 2);
  const pitchRef = useRef(0.02);
  const keysRef = useRef({});
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const targetPosRef = useRef(null);
  const targetYawRef = useRef(null);

  // Sync camera to newly selected waypoint
  useEffect(() => {
    if (!active || !activeWaypoint) return;
    const wpPos = new THREE.Vector3(...activeWaypoint.pos);
    const look = new THREE.Vector3(...activeWaypoint.lookAt);
    const dir = look.clone().sub(wpPos);
    const desiredYaw = Math.atan2(-dir.x, -dir.z);

    targetPosRef.current = wpPos;
    targetYawRef.current = desiredYaw;
  }, [active, activeWaypoint?.id]);

  // Keyboard W/A/S/D + Arrow keys
  useEffect(() => {
    if (!active) return undefined;
    const onKeyDown = (e) => {
      keysRef.current[e.code] = true;
    };
    const onKeyUp = (e) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      keysRef.current = {};
    };
  }, [active]);

  // Drag-to-look 360° on canvas
  useEffect(() => {
    if (!active) return undefined;
    const dom = gl.domElement;

    const onDown = (e) => {
      draggingRef.current = true;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    };
    const onMove = (e) => {
      if (!draggingRef.current) return;
      targetYawRef.current = null;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };

      yawRef.current += dx * 0.0045;
      pitchRef.current = Math.max(
        -0.42,
        Math.min(0.55, pitchRef.current + dy * 0.0035)
      );
    };
    const onUp = () => {
      draggingRef.current = false;
    };

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [active, gl.domElement]);

  useFrame((_, delta) => {
    if (!active) return;
    const dt = Math.min(0.05, delta);

    // Smooth glide to clicked waypoint
    if (targetPosRef.current) {
      posRef.current.lerp(targetPosRef.current, Math.min(1, dt * 6));
      if (posRef.current.distanceTo(targetPosRef.current) < 0.08) {
        targetPosRef.current = null;
      }
    }
    if (targetYawRef.current !== null) {
      let diff = targetYawRef.current - yawRef.current;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      yawRef.current += diff * Math.min(1, dt * 6);
      if (Math.abs(diff) < 0.02) targetYawRef.current = null;
    }

    const keys = keysRef.current;
    const moveForward =
      keys.KeyW || keys.ArrowUp || walkCommand === 'forward';
    const moveBack =
      keys.KeyS || keys.ArrowDown || walkCommand === 'back';
    const turnLeft =
      keys.KeyA || keys.ArrowLeft || walkCommand === 'left';
    const turnRight =
      keys.KeyD || keys.ArrowRight || walkCommand === 'right';

    if (moveForward || moveBack || turnLeft || turnRight) {
      targetPosRef.current = null;
      targetYawRef.current = null;
    }

    if (turnLeft) yawRef.current += 1.65 * dt;
    if (turnRight) yawRef.current -= 1.65 * dt;

    const speed = 11.5 * dt;
    const fx = -Math.sin(yawRef.current);
    const fz = -Math.cos(yawRef.current);

    if (moveForward) {
      posRef.current.x += fx * speed;
      posRef.current.z += fz * speed;
    }
    if (moveBack) {
      posRef.current.x -= fx * speed;
      posRef.current.z -= fz * speed;
    }

    // Clamp cleanly inside estate bounds
    posRef.current.x = Math.max(bounds.xMin, Math.min(bounds.xMax, posRef.current.x));
    posRef.current.z = Math.max(bounds.zMin, Math.min(bounds.zMax, posRef.current.z));

    camera.position.copy(posRef.current);
    const lookTarget = new THREE.Vector3(
      posRef.current.x - Math.sin(yawRef.current) * 6 * Math.cos(pitchRef.current),
      posRef.current.y + Math.sin(pitchRef.current) * 5,
      posRef.current.z - Math.cos(yawRef.current) * 6 * Math.cos(pitchRef.current)
    );
    camera.lookAt(lookTarget);
  });

  return null;
}
