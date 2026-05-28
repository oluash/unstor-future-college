import { useMemo } from 'react';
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
      emissiveIntensity={active ? 0.18 : 0.02}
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
          emissiveIntensity={active ? 0.35 : 0.04}
          metalness={0.12}
          roughness={0.42}
        />
      </mesh>
    </group>
  );
}

function ToolDetail({ asset }: { asset: WorkshopAssetDef }) {
  const accent = asset.accentColor || '#FFCB66';

  if (asset.shape === 'pipe') {
    return (
      <group rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[asset.size.y, asset.size.y, asset.size.x, 24]} />
          <meshStandardMaterial color={asset.color} metalness={asset.metallic ?? 0.2} roughness={asset.roughness ?? 0.42} />
        </mesh>
        <mesh position={[0, 0, asset.size.x * 0.34]} castShadow>
          <torusGeometry args={[asset.size.y * 1.45, asset.size.y * 0.24, 12, 28]} />
          <meshStandardMaterial color={accent} metalness={0.4} roughness={0.35} />
        </mesh>
      </group>
    );
  }

  if (asset.shape === 'screen' || asset.category === 'digital' || asset.category === 'measuring') {
    return (
      <group>
        <mesh castShadow receiveShadow>
          <boxGeometry args={toArray(asset.size)} />
          <AssetMaterial asset={asset} />
        </mesh>
        <mesh position={[0, 0.02, asset.size.z / 2 + 0.012]}>
          <boxGeometry args={[asset.size.x * 0.72, asset.size.y * 0.5, 0.015]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.25} roughness={0.18} />
        </mesh>
      </group>
    );
  }

  if (asset.shape === 'rack') {
    return (
      <group>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[asset.size.x, asset.size.y, asset.size.z * 0.18]} />
          <AssetMaterial asset={asset} />
        </mesh>
        {[0.28, 0.54, 0.8].map((ratio) => (
          <mesh key={ratio} position={[0, asset.size.y * (ratio - 0.5), asset.size.z * 0.1]} castShadow>
            <boxGeometry args={[asset.size.x * 0.9, 0.055, asset.size.z * 0.9]} />
            <meshStandardMaterial color={accent} metalness={0.22} roughness={0.42} />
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
          <AssetMaterial asset={asset} />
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
          <AssetMaterial asset={asset} />
        </mesh>
        <mesh position={[0, asset.size.y * 0.5, 0]} castShadow>
          <sphereGeometry args={[Math.max(asset.size.x, asset.size.z) * 0.22, 18, 18]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.12} metalness={0.12} roughness={0.38} />
        </mesh>
      </group>
    );
  }

  if (asset.shape === 'tool') {
    return (
      <group>
        <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[asset.size.y * 0.35, asset.size.y * 0.35, asset.size.x, 18]} />
          <AssetMaterial asset={asset} />
        </mesh>
        <mesh position={[asset.size.x * 0.36, 0, 0]} castShadow>
          <boxGeometry args={[asset.size.x * 0.24, asset.size.y * 1.2, asset.size.z * 1.2]} />
          <meshStandardMaterial color={accent} metalness={0.32} roughness={0.4} />
        </mesh>
      </group>
    );
  }

  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={toArray(asset.size)} />
        <AssetMaterial asset={asset} />
      </mesh>
      {asset.accentColor && (
        <mesh position={[0, asset.size.y * 0.35, asset.size.z / 2 + 0.012]}>
          <boxGeometry args={[asset.size.x * 0.58, asset.size.y * 0.08, 0.02]} />
          <meshStandardMaterial color={asset.accentColor} emissive={asset.accentColor} emissiveIntensity={0.18} />
        </mesh>
      )}
    </group>
  );
}

function WorkshopAsset({ asset, active, onSelect }: { asset: WorkshopAssetDef; active: boolean; onSelect?: (asset: WorkshopAssetDef) => void }) {
  const rotation = asset.rotation ? toArray(asset.rotation) : [0, 0, 0] as [number, number, number];

  return (
    <group
      position={toArray(asset.position)}
      rotation={rotation}
      onPointerDown={(event) => {
        event.stopPropagation();
        if (asset.interactive) onSelect?.(asset);
      }}
    >
      {active && (
        <mesh position={[0, -asset.size.y * 0.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[Math.max(asset.size.x, asset.size.z) * 0.58, Math.max(asset.size.x, asset.size.z) * 0.72, 48]} />
          <meshBasicMaterial color={asset.accentColor || '#FFCB66'} transparent opacity={0.45} />
        </mesh>
      )}
      <ToolDetail asset={asset} />
      <LabelPlate asset={asset} active={active} />
    </group>
  );
}

function HazardZone({ pack }: { pack: WorkshopRealismPack }) {
  const hazardPositions = useMemo(() => pack.hazards.flatMap((hazard) =>
    hazard.triggeredByAssetIds
      .map((id) => pack.assets.find((asset) => asset.id === id))
      .filter((asset): asset is WorkshopAssetDef => Boolean(asset))
      .map((asset) => ({ hazard, asset }))
  ), [pack]);

  return (
    <>
      {hazardPositions.map(({ hazard, asset }) => (
        <mesh key={`${hazard.id}-${asset.id}`} position={[asset.position.x, 0.025, asset.position.z]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[Math.max(asset.size.x, asset.size.z) * 0.65, Math.max(asset.size.x, asset.size.z) * 0.82, 48]} />
          <meshBasicMaterial color={pack.palette.hazard} transparent opacity={hazard.severity === 'critical' ? 0.42 : 0.24} />
        </mesh>
      ))}
    </>
  );
}

export default function RealisticWorkshopScene({ pack, activeAssetId, onAssetSelect }: RealisticWorkshopSceneProps) {
  return (
    <group>
      <mesh position={[0, 0.03, -3.7]} receiveShadow>
        <boxGeometry args={[8.5, 0.08, 0.15]} />
        <meshStandardMaterial color={pack.palette.accent} emissive={pack.palette.accent} emissiveIntensity={0.12} roughness={0.35} />
      </mesh>
      <mesh position={[0, 2.7, -4.2]} castShadow>
        <boxGeometry args={[6.6, 0.18, 0.1]} />
        <meshStandardMaterial color={pack.palette.accent} emissive={pack.palette.accent} emissiveIntensity={0.1} metalness={0.2} roughness={0.35} />
      </mesh>
      <HazardZone pack={pack} />
      {pack.assets.map((asset) => (
        <WorkshopAsset key={asset.id} asset={asset} active={asset.id === activeAssetId} onSelect={onAssetSelect} />
      ))}
    </group>
  );
}
