'use client';

import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, Group, AdditiveBlending } from 'three';

/* ─── Floating Particles ─── */
function Particles({ sliderPosition, reducedMotion }: { sliderPosition: React.RefObject<number>; reducedMotion: boolean }) {
  const meshRef = useRef<Points>(null);
  const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 60 : 150;

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
      vel[i * 3] = (Math.random() - 0.5) * 0.003;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.003;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }
    return [pos, vel];
  }, [count]);

  const sizes = useMemo(() => {
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      s[i] = Math.random() * 2.5 + 0.5;
    }
    return s;
  }, [count]);

  useFrame(() => {
    if (!meshRef.current || reducedMotion) return;
    const posAttr = meshRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;
    const slider = sliderPosition.current ?? 0.5;
    const speed = 0.6 + slider * 0.8; // More energetic as slider moves right

    for (let i = 0; i < count; i++) {
      arr[i * 3] += velocities[i * 3] * speed;
      arr[i * 3 + 1] += velocities[i * 3 + 1] * speed;
      arr[i * 3 + 2] += velocities[i * 3 + 2] * speed;

      // Wrap around boundaries
      if (Math.abs(arr[i * 3]) > 5) velocities[i * 3] *= -1;
      if (Math.abs(arr[i * 3 + 1]) > 3) velocities[i * 3 + 1] *= -1;
      if (Math.abs(arr[i * 3 + 2]) > 2) velocities[i * 3 + 2] *= -1;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#B6FF00"
        transparent
        opacity={0.35}
        sizeAttenuation
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ─── Floating Wireframe Shapes ─── */
function FloatingShapes({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<Group>(null);
  const elapsed = useRef(0);

  const shapes = useMemo(() => [
    { position: [-3.5, 1.5, -1.5] as [number, number, number], geometry: 'octahedron', scale: 0.35, speed: 0.3 },
    { position: [3.8, -1.2, -2] as [number, number, number], geometry: 'icosahedron', scale: 0.25, speed: 0.4 },
    { position: [-2, -2, -1] as [number, number, number], geometry: 'tetrahedron', scale: 0.3, speed: 0.35 },
    { position: [4, 2, -2.5] as [number, number, number], geometry: 'dodecahedron', scale: 0.2, speed: 0.45 },
  ], []);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;
    elapsed.current += delta;
    const t = elapsed.current;
    group.current.children.forEach((child, i) => {
      const shape = shapes[i];
      child.rotation.x = t * shape.speed * 0.5;
      child.rotation.y = t * shape.speed * 0.3;
      child.position.y = shape.position[1] + Math.sin(t * shape.speed + i) * 0.15;
    });
  });

  return (
    <group ref={group}>
      {shapes.map((shape, i) => (
        <mesh key={i} position={shape.position} scale={shape.scale}>
          {shape.geometry === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
          {shape.geometry === 'icosahedron' && <icosahedronGeometry args={[1, 0]} />}
          {shape.geometry === 'tetrahedron' && <tetrahedronGeometry args={[1, 0]} />}
          {shape.geometry === 'dodecahedron' && <dodecahedronGeometry args={[1, 0]} />}
          <meshBasicMaterial
            color="#00DC82"
            wireframe
            transparent
            opacity={0.08}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ─── Scene Content ─── */
function SceneContent({ sliderPosition, reducedMotion }: { sliderPosition: React.RefObject<number>; reducedMotion: boolean }) {
  return (
    <>
      <ambientLight intensity={0.1} />
      <Particles sliderPosition={sliderPosition} reducedMotion={reducedMotion} />
      <FloatingShapes reducedMotion={reducedMotion} />
    </>
  );
}

/* ─── Main Exported Component ─── */
export function TransformationScene({ sliderPosition }: { sliderPosition: React.RefObject<number> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // IntersectionObserver — pause canvas when out of viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (hasError) return null; // Graceful fallback

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      {isVisible && (
        <ErrorBoundary onError={() => setHasError(true)}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5], fov: 45 }}
            style={{ background: 'transparent' }}
            gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
            frameloop={reducedMotion ? 'demand' : 'always'}
          >
            <SceneContent sliderPosition={sliderPosition} reducedMotion={reducedMotion} />
          </Canvas>
        </ErrorBoundary>
      )}
    </div>
  );
}

/* ─── Simple Error Boundary ─── */
class ErrorBoundary extends React.Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default TransformationScene;
