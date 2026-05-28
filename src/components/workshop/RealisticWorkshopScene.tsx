import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group, Mesh } from 'three';
import type { WorkshopAssetDef, WorkshopRealismPack } from '@/types/college';

interface RealisticWorkshopSceneProps {
  pack: WorkshopRealismPack;
  activeAssetId?: string | null;
  onAssetSelect?: (asset: WorkshopAssetDef) => void;
}

const toArray = (v: { x: number; y: number; z: number }): [number, number, number] => [v.x, v.y, v.z];

function AssetMaterial({ asset, active = false }: { asset: WorkshopAssetDef; active?: boolean }) {
  return (
    <meshStandardMaterial
      color={active ? asset.accentColor || asset.color : asset.color}
      emissive={active ? asset.accentColor || asset.color : '#000000'}
      emissiveIntensity={active ? 0.28 : 0.04}
      metalness={asset.metallic ?? 0.18}
      roughness={asset.roughness ?? 0.52}
    />
  );
}

function LabelPlate({ asset, active }: { asset: WorkshopAssetDef; active: boolean }) {
  return (
    <group position={[asset.position.x, asset.position.y + asset.size.y + 0.24, asset.position.z]}>
      <mesh castShadow>
        <boxGeometry args={[Math.max(0.85, asset.name.length * 0.055), 0.08, 0.04]} />
        <meshStandardMaterial
          color={active ? asset.accentColor || '#FFCB66' : '#111827'}
          emissive={active ? asset.accentColor || '#FFCB66' : '#000000'}
          emissiveIntensity={active ? 0.55 : 0.06}
          metalness={0.12}
          roughness={0.42}
        />
      </mesh>
    </group>
  );
}

function ToolDetail({ asset, active }: { asset: WorkshopAssetDef; active?: boolean }) {
  const accent = asset.accentColor || '#FFCB66';

  if (asset.shape === 'pipe') {
    return (
      <group rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[asset.size.y, asset.size.y, asset.size.x, 24]} />
          <AssetMaterial asset={asset} active={active} />
        </mesh>
        <mesh position={[0, 0, asset.size.x * 0.34]} castShadow>
          <torusGeometry args={[asset.size.y * 1.45, asset.size.y * 0.24, 12, 28]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={active ? 0.22 : 0.08} metalness={0.4} roughness={0.35} />
        </mesh>
      </group>
    );
  }

  if (asset.shape === 'screen' || asset.category === 'digital' || asset.category === 'measuring') {
    return (
      <group>
        <mesh castShadow receiveShadow>
          <boxGeometry args={toArray(asset.size)} />
          <AssetMaterial asset={asset} active={active} />
        </mesh>
        <mesh position={[0, 0.02, asset.size.z / 2 + 0.012]}>
          <boxGeometry args={[asset.size.x * 0.72, asset.size.y * 0.5, 0.015]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={active ? 0.6 : 0.28} roughness={0.18} />
        </mesh>
      </group>
    );
  }

  if (asset.shape === 'rack') {
    return (
      <group>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[asset.size.x, asset.size.y, asset.size.z * 0.18]} />
          <AssetMaterial asset={asset} active={active} />
        </mesh>
        {[0.28, 0.54, 0.8].map((ratio) => (
          <mesh key={ratio} position={[0, asset.size.y * (ratio - 0.5), asset.size.z * 0.1]} castShadow>
            <boxGeometry args={[asset.size.x * 0.9, 0.055, asset.size.z * 0.9]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={active ? 0.2 : 0.04} metalness={0.22} roughness={0.42} />
          </mesh>
        ))}
      </group>
    );
  }

  if (asset.shape === 'bench') {
    return (
      <group>
        <mesh castShadow receiveShadow>
          <boxGeometry args={toArray(asset.size)} />
          <AssetMaterial asset={asset} active={active} />
        </mesh>
        {[-0.42, 0.42].map((x) => [-0.35, 0.35].map((z) => (
          <mesh key={`${x}-${z}`} position={[x * asset.size.x, -asset.size.y * 0.75, z * asset.size.z]} castShadow>
            <boxGeometry args={[0.08, asset.size.y * 1.2, 0.08]} />
            <meshStandardMaterial color={asset.accentColor || '#6B7280'} metalness={0.35} roughness={0.5} />
          </mesh>
        )))}
      </group>
    );
  }

  if (asset.shape === 'cylinder' || asset.shape === 'glassware' || asset.shape === 'plant') {
    return (
      <group>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[asset.size.x / 2, asset.size.z / 2, asset.size.y, 28]} />
          <AssetMaterial asset={asset} active={active} />
        </mesh>
        <mesh position={[0, asset.size.y * 0.5, 0]} castShadow>
          <sphereGeometry args={[Math.max(asset.size.x, asset.size.z) * 0.22, 18, 18]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={active ? 0.28 : 0.14} metalness={0.12} roughness={0.38} />
        </mesh>
      </group>
    );
  }

  if (asset.shape === 'tool') {
    return (
      <group>
        <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[asset.size.y * 0.35, asset.size.y * 0.35, asset.size.x, 18]} />
          <AssetMaterial asset={asset} active={active} />
        </mesh>
        <mesh position={[asset.size.x * 0.36, 0, 0]} castShadow>
          <boxGeometry args={[asset.size.x * 0.24, asset.size.y * 1.2, asset.size.z * 1.2]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={active ? 0.18 : 0.04} metalness={0.32} roughness={0.4} />
        </mesh>
      </group>
    );
  }

  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={toArray(asset.size)} />
        <AssetMaterial asset={asset} active={active} />
      </mesh>
      {asset.accentColor && (
        <mesh position={[0, asset.size.y * 0.35, asset.size.z / 2 + 0.012]}>
          <boxGeometry args={[asset.size.x * 0.58, asset.size.y * 0.08, 0.02]} />
          <meshStandardMaterial color={asset.accentColor} emissive={asset.accentColor} emissiveIntensity={active ? 0.34 : 0.2} />
        </mesh>
      )}
    </group>
  );
}

function WorkshopAsset({ asset, active, onSelect }: { asset: WorkshopAssetDef; active: boolean; onSelect?: (asset: WorkshopAssetDef) => void }) {
  const groupRef = useRef<Group>(null);
  const pulseRef = useRef<Mesh>(null);
  const rotation = asset.rotation ? toArray(asset.rotation) : [0, 0, 0] as [number, number, number];
  const accent = asset.accentColor || '#FFCB66';
  const isSmallTool = asset.shape === 'tool' || asset.category === 'measuring' || asset.category === 'digital';

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = asset.position.y + (active ? Math.sin(t * 3.4) * 0.06 : Math.sin(t * 1.2 + asset.position.x) * 0.012);
      if (active || isSmallTool) {
        groupRef.current.rotation.y = rotation[1] + Math.sin(t * (active ? 1.45 : 0.55) + asset.position.z) * (active ? 0.12 : 0.025);
      }
    }
    if (pulseRef.current) {
      const scale = 1 + Math.sin(t * 4.5) * 0.12;
      pulseRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group
      ref={groupRef}
      position={toArray(asset.position)}
      rotation={rotation}
      onPointerDown={(event) => {
        event.stopPropagation();
        if (asset.interactive) onSelect?.(asset);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = asset.interactive ? 'pointer' : 'default';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default';
      }}
    >
      {(active || asset.interactive) && (
        <mesh ref={pulseRef} position={[0, -asset.size.y * 0.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[Math.max(asset.size.x, asset.size.z) * 0.58, Math.max(asset.size.x, asset.size.z) * 0.76, 64]} />
          <meshBasicMaterial color={active ? accent : '#4CC9F0'} transparent opacity={active ? 0.58 : 0.22} />
        </mesh>
      )}
      {active && (
        <pointLight color={accent} intensity={1.2} distance={4} position={[0, asset.size.y + 0.55, 0]} />
      )}
      <ToolDetail asset={asset} active={active} />
      <LabelPlate asset={asset} active={active} />
    </group>
  );
}

function HazardZone({ pack }: { pack: WorkshopRealismPack }) {
  const groupRef = useRef<Group>(null);
  const hazardPositions = useMemo(() => pack.hazards.flatMap((hazard) =>
    hazard.triggeredByAssetIds
      .map((id) => pack.assets.find((asset) => asset.id === id))
      .filter((asset): asset is WorkshopAssetDef => Boolean(asset))
      .map((asset) => ({ hazard, asset }))
  ), [pack]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;
    groupRef.current.children.forEach((child, index) => {
      child.scale.setScalar(1 + Math.sin(t * 2.8 + index) * 0.08);
    });
  });

  return (
    <group ref={groupRef}>
      {hazardPositions.map(({ hazard, asset }) => (
        <mesh key={`${hazard.id}-${asset.id}`} position={[asset.position.x, 0.025, asset.position.z]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[Math.max(asset.size.x, asset.size.z) * 0.65, Math.max(asset.size.x, asset.size.z) * 0.82, 48]} />
          <meshBasicMaterial color={pack.palette.hazard} transparent opacity={hazard.severity === 'critical' ? 0.48 : 0.3} />
        </mesh>
      ))}
    </group>
  );
}

function WorkshopEnergyRig({ pack }: { pack: WorkshopRealismPack }) {
  const rigRef = useRef<Group>(null);
  const accent = pack.palette.accent;

  useFrame(({ clock }) => {
    if (!rigRef.current) return;
    const t = clock.elapsedTime;
    rigRef.current.rotation.y = Math.sin(t * 0.22) * 0.08;
    rigRef.current.position.x = Math.sin(t * 0.34) * 0.24;
  });

  return (
    <group ref={rigRef}>
      <pointLight color={accent} intensity={1.15} distance={8} position={[-3.4, 3.4, -2.4]} />
      <pointLight color="#4CC9F0" intensity={0.8} distance={7} position={[3.6, 2.8, 2.4]} />
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.2, 4.28, 96]} />
        <meshBasicMaterial color={accent} transparent opacity={0.28} />
      </mesh>
      {[-3.2, 0, 3.2].map((x) => (
        <mesh key={x} position={[x, 0.055, -3.4]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.6, 0.035]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.34} />
        </mesh>
      ))}
    </group>
  );
}

export default function RealisticWorkshopScene({ pack, activeAssetId, onAssetSelect }: RealisticWorkshopSceneProps) {
  return (
    <group>
      <WorkshopEnergyRig pack={pack} />
      <mesh position={[0, 0.03, -3.7]} receiveShadow>
        <boxGeometry args={[8.5, 0.08, 0.15]} />
        <meshStandardMaterial color={pack.palette.accent} emissive={pack.palette.accent} emissiveIntensity={0.18} roughness={0.35} />
      </mesh>
      <mesh position={[0, 2.7, -4.2]} castShadow>
        <boxGeometry args={[6.6, 0.18, 0.1]} />
        <meshStandardMaterial color={pack.palette.accent} emissive={pack.palette.accent} emissiveIntensity={0.16} metalness={0.2} roughness={0.35} />
      </mesh>
      <HazardZone pack={pack} />
      {pack.assets.map((asset) => (
        <WorkshopAsset key={asset.id} asset={asset} active={asset.id === activeAssetId} onSelect={onAssetSelect} />
      ))}
    </group>
  );
}
