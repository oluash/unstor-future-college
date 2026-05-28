import { useState } from 'react';
import {
  Monitor, Tablet, Smartphone, Glasses, Projector,
  Volume2, Gauge, Mouse, Eye,
  LogOut, Save, User, Award, CheckCircle
} from 'lucide-react';
import { useCollegeStore } from '@/store/collegeStore';

type Section = 'device' | 'graphics' | 'audio' | 'controls' | 'profile' | 'accessibility';

export default function Settings() {
  const [section, setSection] = useState<Section>('device');
  const learner = useCollegeStore((s) => s.learner);
  const settings = useCollegeStore((s) => s.settings);
  const updateSettings = useCollegeStore((s) => s.updateSettings);
  const logout = useCollegeStore((s) => s.logout);

  const [localSettings, setLocalSettings] = useState(settings);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<typeof localSettings>) => {
    setLocalSettings((prev) => ({ ...prev, ...patch }));
    setSaved(false);
  };

  const save = () => {
    updateSettings(localSettings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const navItems: { id: Section; label: string; icon: typeof Monitor }[] = [
    { id: 'device', label: 'Device Mode', icon: Monitor },
    { id: 'graphics', label: 'Graphics', icon: Gauge },
    { id: 'audio', label: 'Audio', icon: Volume2 },
    { id: 'controls', label: 'Controls', icon: Mouse },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'accessibility', label: 'Accessibility', icon: Eye },
  ];

  const deviceModes = [
    { id: 'desktop', label: 'Desktop', icon: Monitor, desc: 'Keyboard + Mouse (WASD + Look)' },
    { id: 'tablet', label: 'Tablet', icon: Tablet, desc: 'Touch controls + On-screen joystick' },
    { id: 'phone', label: 'Phone', icon: Smartphone, desc: 'Compact touch + Gyroscope look' },
    { id: 'vr', label: 'VR Headset', icon: Glasses, desc: 'Full immersion with hand controllers' },
    { id: 'projector', label: 'Projector', icon: Projector, desc: 'Presentation mode, simplified UI' },
  ];

  const qualityLevels = ['ultra', 'high', 'medium', 'low', 'auto'];

  return (
    <div className="max-w-[1280px] mx-auto px-3 sm:px-5 py-6">
      <div className="premium-card-strong rounded-[2rem] p-5 sm:p-7 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="luxury-badge rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.18em]">Experience control room</span>
          <h1 className="mt-3 text-4xl text-shadow-soft">Settings</h1>
          <p className="text-sm text-[#D7C5BA] mt-1">Tune phone, desktop, VR-ready, projector, graphics, accessibility, and offline behavior.</p>
        </div>
        <button
          onClick={save}
          className={`px-4 py-3 rounded-2xl text-sm flex items-center gap-2 transition-colors ${
            saved ? 'bg-[#4CAF50] text-white' : 'premium-button'
          }`}
        >
          {saved ? <CheckCircle className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="grid lg:grid-cols-[15rem_1fr] gap-6">
        {/* Sidebar */}
        <div className="premium-card rounded-[1.5rem] p-2 h-fit space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm transition-colors ${
                    section === item.id ? 'bg-[#C75D26]/15 text-[#FFCB66] border border-[#D7A84E]/25' : 'text-[#A89388] hover:text-[#F8F1ED] hover:bg-[#F8F1ED]/5 border border-transparent'
                  }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
          <div className="pt-4 border-t border-[#F8F1ED]/5">
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm text-[#D32F2F] hover:bg-[#D32F2F]/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Log Out
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="premium-card-strong rounded-[1.75rem] p-5 sm:p-7 min-w-0">
          {/* Device Mode */}
          {section === 'device' && (
            <div>
              <h2 className="text-2xl text-[#F8F1ED] mb-2">Device Mode</h2>
              <p className="text-sm text-[#D7C5BA] mb-5">Choose how the interface behaves. Phone and tablet modes favor touch; projector mode simplifies the HUD; VR mode prepares the UI for headset-specific WebXR integration.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {deviceModes.map((mode) => {
                  const Icon = mode.icon;
                  return (
                    <button
                      key={mode.id}
                      onClick={() => update({ deviceMode: mode.id as typeof localSettings.deviceMode })}
                      className={`p-4 rounded-2xl border text-left transition-all hover:-translate-y-0.5 ${
                        localSettings.deviceMode === mode.id
                          ? 'border-[#D7A84E]/60 bg-[#C75D26]/14 shadow-[0_0_35px_rgba(199,93,38,0.16)]'
                          : 'border-[#F8F1ED]/10 bg-white/[0.025] hover:border-[#D7A84E]/35'
                      }`}
                    >
                      <Icon className="w-7 h-7 mb-3 text-[#FFCB66]" />
                      <p className="text-sm font-medium text-[#F8F1ED]">{mode.label}</p>
                      <p className="text-xs text-[#A89388]">{mode.desc}</p>
                    </button>
                  );
                })}
              </div>
              <div className="mt-5 rounded-2xl bg-black/20 border border-white/10 p-4 text-sm text-[#D7C5BA]">
                Current selection applies globally after saving. The campus, workshop controls, text scale, motion settings, and HUD density read this saved profile.
              </div>
            </div>
          )}

          {/* Graphics */}
          {section === 'graphics' && (
            <div>
              <h2 className="text-2xl text-[#F8F1ED] mb-2">Graphics Quality</h2>
              <p className="text-sm text-[#D7C5BA] mb-5">Ultra and high modes keep stronger shadows, glow, and 3D density. Low mode is designed for older phones and remote communities with modest devices.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {qualityLevels.map((q) => (
                  <button
                    key={q}
                    onClick={() => update({ graphicsQuality: q as typeof localSettings.graphicsQuality })}
                    className={`px-4 py-2 rounded-xl text-sm capitalize transition-colors ${
                      localSettings.graphicsQuality === q ? 'bg-[#C75D26] text-white shadow-[0_0_22px_rgba(199,93,38,0.25)]' : 'bg-black/25 border border-white/10 text-[#A89388] hover:text-[#F8F1ED]'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
              <div className="space-y-4">
                <SettingRow label="FPS Target" value={localSettings.graphicsQuality === 'low' ? '30' : '60'} />
                <SettingRow label="Shadow Quality" value={localSettings.graphicsQuality === 'low' ? 'Soft / reduced' : 'Premium'} />
                <SettingRow label="Texture Strategy" value="Offline cache ready" />
                <SettingRow label="Immersive Effects" value={localSettings.reducedMotion ? 'Reduced' : 'Glow + atmosphere'} />
              </div>
            </div>
          )}

          {/* Audio */}
          {section === 'audio' && (
            <div>
              <h2 className="text-lg font-medium text-[#F8F1ED] mb-4">Audio Settings</h2>
              <div className="space-y-6">
                <SliderSetting label="Master Volume" value={localSettings.masterVolume} onChange={(v) => update({ masterVolume: v })} />
                <SliderSetting label="SFX Volume" value={localSettings.sfxVolume} onChange={(v) => update({ sfxVolume: v })} />
                <SliderSetting label="Voice Chat" value={localSettings.voiceVolume} onChange={(v) => update({ voiceVolume: v })} />
                <ToggleSetting label="Background Music" enabled={localSettings.musicEnabled} onChange={(v) => update({ musicEnabled: v })} />
              </div>
            </div>
          )}

          {/* Controls */}
          {section === 'controls' && (
            <div>
              <h2 className="text-lg font-medium text-[#F8F1ED] mb-4">Controls</h2>
              <div className="space-y-4">
                <SliderSetting label="Mouse Sensitivity" value={localSettings.mouseSensitivity} onChange={(v) => update({ mouseSensitivity: v })} />
                <ToggleSetting label="Invert Y-Axis" enabled={localSettings.invertY} onChange={(v) => update({ invertY: v })} />
                <div className="mt-4 bg-[#1D0800] rounded-xl p-4">
                  <h3 className="text-sm font-medium text-[#F8F1ED] mb-3">Keybinds</h3>
                  {[
                    ['W A S D', 'Move'],
                    ['Mouse', 'Look Around'],
                    ['E', 'Interact / Grab'],
                    ['Q', 'Drop'],
                    ['F', 'Inspect (Zoom)'],
                    ['Space', 'Jump'],
                    ['Shift', 'Sprint'],
                    ['Tab', 'Pause / Menu'],
                    ['T', 'AI Tutor'],
                    ['1-9', 'Select Tool'],
                  ].map(([key, action]) => (
                    <div key={key} className="flex justify-between py-1.5 border-b border-[#F8F1ED]/5 last:border-0">
                      <span className="text-sm text-[#A89388]">{action}</span>
                      <kbd className="px-2 py-0.5 bg-[#2A1A11] rounded text-xs text-[#E8DDD6] font-mono border border-[#5C4235]">{key}</kbd>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Profile */}
          {section === 'profile' && learner && (
            <div>
              <h2 className="text-lg font-medium text-[#F8F1ED] mb-4">Your Profile</h2>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white" style={{ backgroundColor: learner.avatar.color }}>
                  {learner.avatar.initials}
                </div>
                <div>
                  <p className="text-xl font-medium text-[#F8F1ED]">{learner.name}</p>
                  <p className="text-sm text-[#A89388]">Level {learner.level} | Joined {learner.joinDate}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1D0800] rounded-xl p-4 text-center">
                  <Award className="w-5 h-5 text-[#F5A623] mx-auto mb-1" />
                  <p className="text-lg font-bold text-[#F8F1ED]">{learner.xp} XP</p>
                  <p className="text-xs text-[#A89388]">Total Experience</p>
                </div>
                <div className="bg-[#1D0800] rounded-xl p-4 text-center">
                  <CheckCircle className="w-5 h-5 text-[#4CAF50] mx-auto mb-1" />
                  <p className="text-lg font-bold text-[#F8F1ED]">{learner.completedCourses.length}</p>
                  <p className="text-xs text-[#A89388]">Courses Completed</p>
                </div>
              </div>
            </div>
          )}

          {/* Accessibility */}
          {section === 'accessibility' && (
            <div>
              <h2 className="text-lg font-medium text-[#F8F1ED] mb-4">Accessibility</h2>
              <div className="space-y-4">
                <ToggleSetting label="High Contrast Mode" enabled={localSettings.highContrast} onChange={(v) => update({ highContrast: v })} />
                <ToggleSetting label="Reduced Motion" enabled={localSettings.reducedMotion} onChange={(v) => update({ reducedMotion: v })} />
                <ToggleSetting label="Subtitles / Captions" enabled={localSettings.subtitles} onChange={(v) => update({ subtitles: v })} />
                <div>
                  <p className="text-sm text-[#A89388] mb-2">Text Size</p>
                  <div className="flex gap-2">
                    {(['small', 'medium', 'large'] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => update({ textSize: s })}
                        className={`px-4 py-2 rounded-lg text-sm capitalize transition-colors ${
                          localSettings.textSize === s ? 'bg-[#C75D26] text-white' : 'bg-[#1D0800] text-[#A89388]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SliderSetting({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm text-[#A89388]">{label}</span>
        <span className="text-sm text-[#F8F1ED]">{value}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-[#1D0800] rounded-full appearance-none cursor-pointer accent-[#C75D26]"
      />
    </div>
  );
}

function ToggleSetting({ label, enabled, onChange }: { label: string; enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-[#A89388]">{label}</span>
      <button
        onClick={() => onChange(!enabled)}
        className={`w-12 h-6 rounded-full transition-colors ${enabled ? 'bg-[#C75D26]' : 'bg-[#5C4235]'}`}
      >
        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${enabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
      </button>
    </div>
  );
}

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-[#F8F1ED]/5">
      <span className="text-sm text-[#A89388]">{label}</span>
      <span className="text-sm text-[#F8F1ED] font-mono">{value}</span>
    </div>
  );
}
