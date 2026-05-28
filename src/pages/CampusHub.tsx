import { Suspense, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html } from '@react-three/drei';
import { motion } from 'framer-motion';
import SkyDome from '@/components/three/SkyDome';
import * as THREE from 'three';
import { BUILDINGS } from '@/data/buildings';
import type { BuildingDef } from '@/data/buildings';

function Building({ building, onClick }: { building: BuildingDef; onClick: () => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (groupRef.current && hovered) {
      groupRef.current.rotation.y += delta * 0.18;
    }
  });

  const roofHeight = Math.max(0.35, building.size[1] * 0.16);

  return (
    <group ref={groupRef} position={building.position}>
      <mesh
        position={[0, building.size[1] / 2, 0]}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        <boxGeometry args={building.size} />
        <meshStandardMaterial
          color={hovered ? building.hoverColor : building.color}
          roughness={0.58}
          metalness={0.18}
          emissive={hovered ? building.hoverColor : '#000000'}
          emissiveIntensity={hovered ? 0.08 : 0}
        />
      </mesh>

      <mesh position={[0, building.size[1] + roofHeight / 2, 0]} castShadow>
        <coneGeometry args={[Math.max(building.size[0], building.size[2]) * 0.72, roofHeight, 4]} />
        <meshStandardMaterial color="#3A1A0D" roughness={0.5} metalness={0.1} />
      </mesh>

      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[Math.max(building.size[0], building.size[2]) * 0.82, 40]} />
        <meshStandardMaterial color={building.hoverColor} transparent opacity={hovered ? 0.28 : 0.12} emissive={building.hoverColor} emissiveIntensity={hovered ? 0.18 : 0.05} />
      </mesh>

      {[-0.32, 0, 0.32].map((offset) => (
        <mesh key={offset} position={[offset * building.size[0], building.size[1] * 0.56, building.size[2] / 2 + 0.012]}>
          <boxGeometry args={[0.28, 0.5, 0.025]} />
          <meshStandardMaterial color="#FFCB66" emissive="#FFCB66" emissiveIntensity={0.35} roughness={0.35} />
        </mesh>
      ))}

      <Text
        position={[0, building.size[1] + roofHeight + 0.55, 0]}
        fontSize={0.28}
        color="#F8F1ED"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.012}
        outlineColor="#120500"
      >
        {building.name}
      </Text>

      <Html position={[0, building.size[1] + roofHeight + 1.02, 0]} center>
        <div className={`pointer-events-none rounded-full border px-3 py-1 text-[10px] font-semibold shadow-2xl backdrop-blur transition-all ${
          hovered ? 'scale-110 border-[#D7A84E]/50 bg-[#C75D26]/90 text-white' : 'border-white/10 bg-[#120500]/80 text-[#E8DDD6]'
        }`}>
          {building.studentsOnline} learners online
        </div>
      </Html>
    </group>
  );
}

function Ground() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[74, 74]} />
        <meshStandardMaterial color="#203B1E" roughness={0.94} metalness={0.02} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <ringGeometry args={[12.8, 13.4, 96]} />
        <meshStandardMaterial color="#6E4B1D" roughness={0.78} metalness={0.06} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} receiveShadow>
        <circleGeometry args={[5, 80]} />
        <meshStandardMaterial color="#9E4A1E" roughness={0.72} metalness={0.08} />
      </mesh>
      {Array.from({ length: 12 }).map((_, index) => {
        const angle = (index / 12) * Math.PI * 2;
        return (
          <mesh key={index} rotation={[-Math.PI / 2, 0, angle]} position={[Math.cos(angle) * 8.8, 0.018, Math.sin(angle) * 8.8]} receiveShadow>
            <boxGeometry args={[0.42, 5.2, 0.035]} />
            <meshStandardMaterial color="#8B6914" roughness={0.88} />
          </mesh>
        );
      })}
    </group>
  );
}

function CampusMonument() {
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.6, 2.1, 0.8, 48]} />
        <meshStandardMaterial color="#3D2B21" roughness={0.46} metalness={0.18} />
      </mesh>
      <mesh position={[0, 2.05, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.55, 2.7, 24]} />
        <meshStandardMaterial color="#D7A84E" roughness={0.32} metalness={0.68} emissive="#9E4A1E" emissiveIntensity={0.06} />
      </mesh>
      <mesh position={[0, 3.7, 0]} castShadow>
        <octahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial color="#FFCB66" roughness={0.24} metalness={0.72} emissive="#FFCB66" emissiveIntensity={0.22} />
      </mesh>
      <pointLight position={[0, 4.2, 0]} intensity={1.8} distance={15} color="#FFCB66" />
    </group>
  );
}

function AtmosphereParticles() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 420;
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 8 + Math.random() * 28;
      const angle = Math.random() * Math.PI * 2;
      values[i * 3] = Math.cos(angle) * radius;
      values[i * 3 + 1] = Math.random() * 9 + 0.5;
      values[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return values;
  }, []);

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.018;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#FFCB66" size={0.035} transparent opacity={0.38} depthWrite={false} />
    </points>
  );
}

function Scene({ onBuildingClick }: { onBuildingClick: (tradeId: string) => void }) {
  return (
    <>
      <color attach="background" args={["#120500"]} />
      <fog attach="fog" args={['#5C2E16', 22, 62]} />
      <ambientLight intensity={0.45} color="#FFE0C0" />
      <directionalLight position={[10, 16, 8]} intensity={1.7} color="#FFF0D0" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      <hemisphereLight args={['#87CEEB', '#2D5016', 0.45]} />
      <SkyDome color="#6A8FB5" radius={96} />

      <Ground />
      <AtmosphereParticles />
      <CampusMonument />

      {BUILDINGS.map((building) => (
        <Building key={building.tradeId} building={building} onClick={() => onBuildingClick(building.tradeId)} />
      ))}
    </>
  );
}

export default function CampusHub() {
  const navigate = useNavigate();

  return (
    <div className="h-[calc(100dvh-3.5rem)] relative overflow-hidden rounded-none sm:rounded-[2rem] premium-card-strong my-0 sm:my-4">
      <Canvas camera={{ position: [0, 15, 23], fov: 56 }} shadows dpr={[1, 1.8]}>
        <Suspense fallback={null}>
          <Scene onBuildingClick={(id) => navigate(`/workshop/${id}`)} />
          <OrbitControls
            enableDamping
            dampingFactor={0.08}
            maxPolarAngle={Math.PI / 2.12}
            minDistance={8}
            maxDistance={34}
            target={[0, 0.8, 0]}
          />
        </Suspense>
      </Canvas>

      <div className="absolute top-4 left-4 right-4 pointer-events-none flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="sim-hud-panel rounded-2xl px-4 py-3 max-w-md">
          <span className="luxury-badge rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.18em]">Immersive campus map</span>
          <h1 className="mt-2 text-3xl text-shadow-soft">Virtual Campus</h1>
          <p className="text-sm text-[#D7C5BA] mt-1">Select a workshop building to resume practical skill training.</p>
        </div>
        <div className="sim-hud-panel rounded-2xl px-4 py-3 text-right hidden sm:block">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#A89388]">Graphics target</p>
          <p className="text-[#FFCB66] text-sm font-semibold">Premium simulator preview</p>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none]">
          {BUILDINGS.map((b) => (
            <motion.button
              key={b.tradeId}
              whileHover={{ y: -5, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/workshop/${b.tradeId}`)}
              className="shrink-0 sim-hud-panel rounded-2xl p-4 text-left hover:border-[#D7A84E]/40 transition-colors min-w-[230px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-2xl border flex items-center justify-center" style={{ backgroundColor: `${b.color}22`, borderColor: `${b.hoverColor}55` }}>
                  <div className="w-3.5 h-3.5 rounded-full shadow-[0_0_18px_currentColor]" style={{ color: b.hoverColor, backgroundColor: b.hoverColor }} />
                </div>
                <div>
                  <span className="text-sm font-semibold text-[#F8F1ED] block">{b.name}</span>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#4CAF50]">{b.studentsOnline} online</span>
                </div>
              </div>
              <p className="text-xs text-[#CDBAB0] line-clamp-2">{b.description}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
