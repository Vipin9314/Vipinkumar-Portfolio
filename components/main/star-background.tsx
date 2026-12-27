"use client";

import { Points, PointMaterial } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as random from "maath/random";
import { useState, useRef, Suspense, useEffect } from "react";
import type { Group, Points as PointsType } from "three";

const StarLayer = ({
  count,
  radius,
  color,
  size,
  speedX,
  speedY,
}: {
  count: number;
  radius: number;
  color: string;
  size: number;
  speedX: number;
  speedY: number;
}) => {
  const ref = useRef<PointsType | null>(null);
  const [positions] = useState(
    () =>
      random.inSphere(new Float32Array(count * 3), {
        radius,
      }) as Float32Array
  );

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * speedX;
      ref.current.rotation.y -= delta * speedY;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color={color}
        size={size}
        sizeAttenuation
        depthWrite={false}
        opacity={0.9}
      />
    </Points>
  );
};

const InteractiveSpaceField = () => {
  const groupRef = useRef<Group | null>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;
    const targetX = mouse.current.y * 0.08;
    const targetY = mouse.current.x * 0.08;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * Math.min(delta * 2.5, 1);
    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * Math.min(delta * 2.5, 1);
  });

  return (
    <group ref={groupRef} rotation={[0, 0, Math.PI / 4]}>
      {/* Main deep-space white starfield */}
      <StarLayer
        count={1200}
        radius={1.4}
        color="#ffffff"
        size={0.0026}
        speedX={0.04}
        speedY={0.03}
      />
      {/* Subtle sapphire/cyan accent stars */}
      <StarLayer
        count={450}
        radius={1.3}
        color="#7dd3fc"
        size={0.0032}
        speedX={0.025}
        speedY={0.045}
      />
      {/* Subtle warm gold distant stars */}
      <StarLayer
        count={220}
        radius={1.25}
        color="#fcd34d"
        size={0.0034}
        speedX={0.018}
        speedY={0.028}
      />
    </group>
  );
};

export const StarsCanvas = () => (
  <div
    aria-hidden="true"
    className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#040712]"
  >
    {/* Cosmic nebula glow orbs */}
    <div className="animate-orb-1 absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full bg-blue-600/20 blur-[130px]" />
    <div className="animate-orb-2 absolute top-[35%] -right-32 w-[520px] h-[520px] rounded-full bg-indigo-500/18 blur-[140px]" />
    <div className="animate-orb-3 absolute bottom-[-12%] left-[22%] w-[460px] h-[460px] rounded-full bg-amber-500/10 blur-[140px]" />

    {/* 3D Interactive Starfield */}
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <InteractiveSpaceField />
      </Suspense>
    </Canvas>

    {/* Subtle shooting stars */}
    <span className="shooting-star shooting-star-1" />
    <span className="shooting-star shooting-star-2" />
    <span className="shooting-star shooting-star-3" />

    {/* Subtle twinkling dust halo */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.12),transparent_55%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(3,5,14,0.68)_100%)]" />
  </div>
);
