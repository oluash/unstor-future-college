import { useState, useEffect, useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { PointerLockControls } from '@react-three/drei';
import SkyDome from '@/components/three/SkyDome';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Crosshair, Heart, Zap, Wrench, ArrowLeft,
  Shield, ShieldAlert, ShieldOff, HardHat
} from 'lucide-react';
import type { TradeId } from '@/types/college';
import { BUILDINGS } from '@/data/buildings';
import { useCollegeStore } from '@/store/collegeStore';
import { Vector3, type Mesh, type PointLight } from 'three';

function FirstPersonMovement({ disabled }: { disabled: boolean }) {
  const { camera } = useThree();
  const keys = useRef<Record<string, boolean>>({});
  const forward = useRef(new Vector3());
  const side = useRef(new Vector3());
  const next = useRef(new Vector3());

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      keys.current[event.code] = true;
    };
    const up = (event: KeyboardEvent) => {
      keys.current[event.code] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useFrame((_, delta) => {
    if (disabled) return;
    camera.getWorldDirection(forward.current);
    forward.current.y = 0;
    forward.current.normalize();
    side.current.crossVectors(forward.current, camera.up).normalize();

    next.current.set(0, 0, 0);
    if (keys.current.KeyW || keys.current.ArrowUp) next.current.add(forward.current);
    if (keys.current.KeyS || keys.current.ArrowDown) next.current.sub(forward.current);
    if (keys.current.KeyA || keys.current.ArrowLeft) next.current.sub(side.current);
    if (keys.current.KeyD || keys.current.ArrowRight) next.current.add(side.current);

    if (next.current.lengthSq() > 0) {
      next.current.normalize().multiplyScalar(delta * 3.2);
      camera.position.add(next.current);
      camera.position.x = Math.max(-8.5, Math.min(8.5, camera.position.x));
      camera.position.z = Math.max(-6.5, Math.min(6.5, camera.position.z));
      camera.position.y = 1.6;
    }
  });

  return null;
}

function MovingWorkshopBeacon({ color = '#00E5FF' }: { color?: string }) {
  const beaconRef = useRef<PointLight>(null);
  const glowRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const x = Math.sin(t * 0.65) * 4.2;
    const z = Math.cos(t * 0.5) * 3.2;
    if (beaconRef.current) {
      beaconRef.current.position.set(x, 4.1 + Math.sin(t * 1.2) * 0.25, z);
      beaconRef.current.intensity = 1.1 + Math.sin(t * 2.6) * 0.25;
    }
    if (glowRef.current) {
      glowRef.current.position.set(x, 0.05, z);
      glowRef.current.scale.setScalar(1 + Math.sin(t * 3.4) * 0.18);
    }
  });

  return (
    <group>
      <pointLight ref={beaconRef} color={color} intensity={1.1} distance={8} />
      <mesh ref={glowRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.42, 0.56, 48]} />
        <meshBasicMaterial color={color} transparent opacity={0.34} />
      </mesh>
    </group>
  );
}

interface WorkshopShellProps {
  tradeId: TradeId;
  children: ReactNode;
  floorColor?: string;
  wallColor?: string;
  hasRoof?: boolean;
  hasSky?: boolean;
  fogColor?: string;
  ambientLight?: number;
  safetyGear?: string[];
  showSafetyReminder?: boolean;
}

export default function WorkshopShell({
  tradeId,
  children,
  floorColor = '#3A3A3A',
  wallColor = '#5A5A5A',
  hasRoof = true,
  hasSky = false,
  fogColor = '#D4A574',
  ambientLight = 0.5,
  safetyGear = ['Hard Hat', 'Safety Boots'],
  showSafetyReminder = true,
}: WorkshopShellProps) {
  const navigate = useNavigate();
  const [, setPointerLocked] = useState(false);
  const [showSafety, setShowSafety] = useState(showSafetyReminder);
  const [safetyStatus] = useState<'safe' | 'caution' | 'warning'>('safe');
  const [equippedTool] = useState<string | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [health] = useState(100);
  const [stamina] = useState(100);
  const settings = useCollegeStore((s) => s.settings);
  const isTouchMode = settings.deviceMode === 'phone' || settings.deviceMode === 'tablet';
  const isPresentationMode = settings.deviceMode === 'projector';

  const building = BUILDINGS.find((b) => b.tradeId === tradeId);

  // Key handlers
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowMenu(true);
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        setShowMenu((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className="h-[100dvh] w-full relative bg-[#120500] premium-page overflow-hidden" style={{ marginTop: '-3.5rem', paddingTop: '3.5rem' }}>
      {/* Safety reminder overlay */}
      <AnimatePresence>
        {showSafety && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-[#120500]/86 backdrop-blur-md flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="premium-card-strong rounded-[2rem] p-8 max-w-lg w-full shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#F5A623]/10 flex items-center justify-center">
                  <HardHat className="w-5 h-5 text-[#F5A623]" />
                </div>
                <h2 className="font-display text-xl text-[#F8F1ED]">Safety Reminder</h2>
              </div>
              <p className="text-sm text-[#A89388] mb-4">
                Before entering the <span className="text-[#C75D26] font-medium">{building?.name}</span>, ensure:
              </p>
              <ul className="space-y-2 mb-6">
                {safetyGear.map((gear) => (
                  <li key={gear} className="flex items-center gap-2 text-sm text-[#E8DDD6]">
                    <Shield className="w-4 h-4 text-[#4CAF50]" />
                    {gear}
                  </li>
                ))}
              </ul>
              <div className="flex gap-3">
                <button
                  onClick={() => { setShowSafety(false); setPointerLocked(!isTouchMode && !isPresentationMode); }}
                  className="flex-1 py-3 premium-button rounded-xl font-medium transition-colors"
                >
                  Enter Workshop
                </button>
                <button
                  onClick={() => navigate('/campus')}
                  className="px-4 py-3 border border-[#5C4235] text-[#A89388] rounded-xl hover:text-[#F8F1ED] hover:border-[#A89388] transition-colors"
                >
                  Back
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Canvas */}
      <Canvas
        shadows
        camera={{ position: [0, 1.6, 5], fov: 75, near: 0.1, far: 100 }}
        onPointerDown={() => {
          if (!showSafety && !showMenu) setPointerLocked(true);
        }}
      >
        <Physics gravity={[0, -9.81, 0]}>
          {/* Lighting */}
          <ambientLight intensity={ambientLight} color="#FFE0C0" />
          <directionalLight
            position={[5, 10, 5]}
            intensity={1}
            color="#FFF8F0"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <MovingWorkshopBeacon color="#00E5FF" />
          {hasSky && <SkyDome color="#5C87B0" />}
          <fog attach="fog" args={[fogColor, 18, settings.graphicsQuality === 'low' ? 34 : 48]} />

          {/* Floor */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.01, 0]}>
            <planeGeometry args={[30, 30]} />
            <meshStandardMaterial color={floorColor} roughness={0.72} metalness={0.12} />
          </mesh>

          {/* Walls */}
          {hasRoof && (
            <>
              <mesh position={[0, 3, -8]} castShadow receiveShadow>
                <boxGeometry args={[20, 6, 0.3]} />
                <meshStandardMaterial color={wallColor} roughness={0.85} />
              </mesh>
              <mesh position={[-10, 3, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[16, 6, 0.3]} />
                <meshStandardMaterial color={wallColor} roughness={0.85} />
              </mesh>
              <mesh position={[10, 3, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={[16, 6, 0.3]} />
                <meshStandardMaterial color={wallColor} roughness={0.85} />
              </mesh>
              {/* Ceiling */}
              <mesh position={[0, 6, 0]} receiveShadow>
                <boxGeometry args={[20, 0.2, 16]} />
                <meshStandardMaterial color="#3A3A3A" roughness={0.9} />
              </mesh>
            </>
          )}

          {/* Workshop content */}
          {children}

          {/* Player movement and mouse-look controls */}
          <FirstPersonMovement disabled={showSafety || showMenu || isTouchMode || isPresentationMode} />
          {!isTouchMode && !isPresentationMode && (
            <PointerLockControls
              onLock={() => setPointerLocked(true)}
              onUnlock={() => setPointerLocked(false)}
            />
          )}
        </Physics>
      </Canvas>

      {/* HUD Overlay */}
      {!showSafety && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Crosshair */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-10 h-10 rounded-full border border-[#F8F1ED]/15 flex items-center justify-center shadow-[0_0_28px_rgba(255,203,102,0.18)]">
                  <Crosshair className="w-5 h-5 text-[#FFCB66]/55" />
                </div>
              </div>

          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/campus')}
                  className="pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 sim-hud-panel rounded-xl text-sm text-[#D7C5BA] hover:text-[#F8F1ED]"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Campus
              </button>
              <span className="sim-hud-panel rounded-xl px-3 py-1.5 text-sm text-[#F8F1ED] font-medium">{building?.name} · {settings.deviceMode} mode</span>
            </div>

            {/* Safety status */}
            <div className={`sim-hud-panel flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs ${
              safetyStatus === 'safe' ? 'bg-[#4CAF50]/10 text-[#4CAF50]' :
              safetyStatus === 'caution' ? 'bg-[#F5A623]/10 text-[#F5A623]' :
              'bg-[#D32F2F]/10 text-[#D32F2F]'
            }`}>
              {safetyStatus === 'safe' ? <Shield className="w-3.5 h-3.5" /> :
               safetyStatus === 'caution' ? <ShieldAlert className="w-3.5 h-3.5" /> :
               <ShieldOff className="w-3.5 h-3.5" />}
              {safetyStatus === 'safe' ? 'Safe' : safetyStatus === 'caution' ? 'Caution' : 'Warning'}
            </div>
          </div>

          {/* Bottom HUD */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            {/* Health & Stamina */}
            <div className="sim-hud-panel rounded-2xl p-3 space-y-2 w-56">
              <div className="flex items-center gap-2">
                <Heart className="w-3.5 h-3.5 text-[#D32F2F]" />
                <div className="flex-1 h-2 bg-[#1D0800]/80 rounded-full overflow-hidden">
                  <div className="h-full bg-[#D32F2F] rounded-full transition-all" style={{ width: `${health}%` }} />
                </div>
                <span className="text-xs text-[#F8F1ED] w-8 text-right">{health}%</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#F5A623]" />
                <div className="flex-1 h-2 bg-[#1D0800]/80 rounded-full overflow-hidden">
                  <div className="h-full bg-[#F5A623] rounded-full transition-all" style={{ width: `${stamina}%` }} />
                </div>
                <span className="text-xs text-[#F8F1ED] w-8 text-right">{stamina}%</span>
              </div>
            </div>

            {/* Equipped tool */}
            <div className="sim-hud-panel px-4 py-2 rounded-2xl">
              <div className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-[#C75D26]" />
                <span className="text-xs text-[#F8F1ED]">{equippedTool || 'No tool equipped'}</span>
              </div>
            </div>

            {/* Controls hint */}
            <div className="sim-hud-panel rounded-2xl px-3 py-2 text-right hidden sm:block">
              <p className="text-[10px] text-[#A89388]">{isTouchMode ? 'Touch drag look | Tap interact' : isPresentationMode ? 'Projector view | Guided demo mode' : 'WASD Move | Mouse Look'}</p>
              <p className="text-[10px] text-[#A89388]">Click glowing tools | Arrow keys also move</p>
              <p className="text-[10px] text-[#A89388]">TAB Menu | AI Tutor available</p>
            </div>
          </div>
        </div>
      )}

      {/* Pause Menu */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
              className="absolute inset-0 z-40 bg-[#120500]/82 backdrop-blur-md flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="premium-card-strong rounded-[1.75rem] p-6 w-80 shadow-2xl"
            >
              <h2 className="font-display text-xl text-[#F8F1ED] text-center mb-6">Paused</h2>
              <div className="space-y-2">
                <button
                  onClick={() => setShowMenu(false)}
                  className="w-full py-3 bg-[#C75D26] text-white rounded-xl font-medium hover:bg-[#E07B3C] transition-colors"
                >
                  Resume
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="w-full py-3 bg-[#2A1A11] border border-[#5C4235] text-[#A89388] rounded-xl hover:text-[#F8F1ED] hover:border-[#A89388] transition-colors"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => navigate('/campus')}
                  className="w-full py-3 bg-[#2A1A11] border border-[#5C4235] text-[#A89388] rounded-xl hover:text-[#F8F1ED] hover:border-[#A89388] transition-colors"
                >
                  Campus Hub
                </button>
                <button
                  onClick={() => navigate('/settings')}
                  className="w-full py-3 bg-[#2A1A11] border border-[#5C4235] text-[#A89388] rounded-xl hover:text-[#F8F1ED] hover:border-[#A89388] transition-colors"
                >
                  Settings
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
