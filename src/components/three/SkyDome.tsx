interface SkyDomeProps {
  color?: string;
  radius?: number;
}

export default function SkyDome({ color = '#4B79A8', radius = 82 }: SkyDomeProps) {
  return (
    <mesh scale={[-1, 1, 1]} renderOrder={-1000}>
      <sphereGeometry args={[radius, 32, 16]} />
      <meshBasicMaterial color={color} side={1} depthWrite={false} fog={false} />
    </mesh>
  );
}
