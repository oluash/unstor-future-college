import { Text } from '@react-three/drei';
import WorkshopShell from '@/components/workshop/WorkshopShell';

export default function OutdoorYard() {
  return (
    <WorkshopShell
      tradeId="outdoor"
      floorColor="#5C4A3A"
      wallColor="#7A6B5D"
      hasSky={true}
      fogColor="#8A7B6D"
      ambientLight={0.8}
      safetyGear={['Sun Hat', 'Comfortable Shoes', 'Water Bottle']}
    >
      {/* Benches */}
      {[-5, 0, 5].map((x) => (
        <group key={x} position={[x, 0.25, 3]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.5, 0.05, 0.4]} />
            <meshStandardMaterial color="#8B7355" roughness={0.8} />
          </mesh>
          {[-0.6, 0.6].map((bx) => (
            <mesh key={bx} position={[bx, -0.2, 0]} castShadow>
              <boxGeometry args={[0.08, 0.4, 0.35]} />
              <meshStandardMaterial color="#6B5344" />
            </mesh>
          ))}
        </group>
      ))}
      {/* Trees */}
      {[-6, -2, 3, 7].map((x, i) => (
        <group key={x} position={[x, 0, -2 + i]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.1, 0.15, 2.5, 8]} />
            <meshStandardMaterial color="#5C4033" roughness={0.9} />
          </mesh>
          <mesh position={[0, 2, 0]}>
            <sphereGeometry args={[1 + Math.random() * 0.5, 8, 6]} />
            <meshStandardMaterial color={`hsl(${100 + i * 20}, 50%, 30%)`} roughness={0.8} />
          </mesh>
        </group>
      ))}
      {/* Rocks */}
      {[-3, 2, 5].map((x, i) => (
        <mesh key={x} position={[x, 0.1, 0]} castShadow>
          <dodecahedronGeometry args={[0.2 + i * 0.1, 0]} />
          <meshStandardMaterial color="#7A7A7A" roughness={0.95} />
        </mesh>
      ))}
      {/* Pathway markers to workshops */}
      {[
        { pos: [-5, 0, -6] as [number,number,number], label: 'Construction', color: '#D2691E' },
        { pos: [0, 0, -6] as [number,number,number], label: 'Electrical', color: '#DAA520' },
        { pos: [5, 0, -6] as [number,number,number], label: 'Mechanic', color: '#4A4A4A' },
      ].map((sign) => (
        <group key={sign.label} position={sign.pos}>
          <mesh castShadow>
            <cylinderGeometry args={[0.03, 0.03, 1.2, 6]} />
            <meshStandardMaterial color="#8B7355" />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <boxGeometry args={[0.6, 0.3, 0.02]} />
            <meshStandardMaterial color={sign.color} />
          </mesh>
          <Text position={[0, 0.7, 0.02]} fontSize={0.05} color="#FFF">
            {sign.label}
          </Text>
        </group>
      ))}
      {/* Water fountain */}
      <group position={[0, 0.5, 5]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.3, 0.35, 0.8, 16]} />
          <meshStandardMaterial color="#C0C0C0" metalness={0.7} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.15, 0.05, 0.3, 12]} />
          <meshStandardMaterial color="#87CEEB" transparent opacity={0.4} />
        </mesh>
      </group>
      {/* Notice board */}
      <group position={[6, 1, 5]}>
        <mesh castShadow>
          <boxGeometry args={[1.2, 0.8, 0.05]} />
          <meshStandardMaterial color="#8B7355" />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[1.1, 0.7, 0.01]} />
          <meshStandardMaterial color="#F5F0E0" />
        </mesh>
        <Text position={[0, 0.2, 0.04]} fontSize={0.04} color="#333">
          Campus Notice Board
        </Text>
        <Text position={[0, -0.1, 0.04]} fontSize={0.025} color="#555">
          Practical exam next week!
        </Text>
      </group>
    </WorkshopShell>
  );
}
