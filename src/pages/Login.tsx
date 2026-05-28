import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { useCollegeStore } from '@/store/collegeStore';
import { AVATARS } from '@/data/avatars';

export default function Login() {
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const navigate = useNavigate();
  const login = useCollegeStore((s) => s.login);

  const handleLogin = () => {
    if (name.trim().length < 2 || !selectedAvatar) return;
    const avatar = AVATARS.find((a) => a.id === selectedAvatar)!;
    login(name.trim(), avatar);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[100dvh] bg-[#070014] flex items-center justify-center relative overflow-hidden premium-page">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-[#00E5FF]/30 via-[#FF4D8D]/20 to-[#FFD166]/30 blur-[1px]"
            style={{
              width: 4 + Math.random() * 8,
              height: 4 + Math.random() * 8,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-5xl mx-4 grid lg:grid-cols-[1.05fr_0.95fr] gap-6 items-center"
      >
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="hidden lg:block premium-card-strong rounded-[2rem] p-9 relative overflow-hidden"
        >
          <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#00E5FF]/20 blur-3xl" />
          <div className="absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-[#FF4D8D]/20 blur-3xl" />
          <div className="relative">
            <span className="luxury-badge inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Premium Offline Vocational Campus
            </span>
            <h2 className="font-display text-5xl leading-tight text-[#FFF4E2] mb-4">Train like you are already inside the workshop.</h2>
            <p className="text-[#B7A8CE] leading-relaxed mb-7">Colourful 3D bays, guided missions, safety evidence, tutor support, and offline-ready lesson packs for practical African vocational training.</p>
            <div className="grid grid-cols-3 gap-3">
              {[['11', 'Trade bays'], ['3D', 'Workshop mode'], ['Offline', 'Learning pack']].map(([value, label]) => (
                <div key={label} className="premium-card rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#FFD166]">{value}</div>
                  <div className="text-xs text-[#B7A8CE] mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Card */}
        <div className="premium-card-strong border border-[#FFD166]/30 rounded-[2rem] p-8 shadow-2xl interactive-glow">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-[#00E5FF] via-[#B517FF] to-[#FF6B35] flex items-center justify-center shadow-[0_0_42px_rgba(0,229,255,0.32)]">
              <GraduationCap className="w-9 h-9 text-white" />
            </div>
          </div>
          <h1 className="font-display text-4xl text-center text-[#FFF4E2] mb-1">UNSTOR</h1>
          <p className="text-center text-[#B7A8CE] text-sm mb-3">Virtual Vocational College</p>
          <div className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-[#06D6A0]/30 bg-[#06D6A0]/10 px-3 py-1 text-xs text-[#9AF5DC]">
            <ShieldCheck className="w-3.5 h-3.5" /> Offline-first practical training
          </div>

          {/* Name Input */}
          <div className="mb-6">
            <label className="block text-sm text-[#A89388] mb-2">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full bg-[#070014]/70 border border-[#FFD166]/20 rounded-xl px-4 py-3 text-[#F8F1ED] placeholder-[#7C6C96] focus:outline-none focus:border-[#00E5FF] focus:shadow-[0_0_28px_rgba(0,229,255,0.18)] transition-all"
            />
            {name.length > 0 && name.length < 2 && (
              <p className="text-[#D32F2F] text-xs mt-1">Name must be at least 2 characters</p>
            )}
          </div>

          {/* Avatar Selection */}
          <div className="mb-8">
            <label className="block text-sm text-[#A89388] mb-3">Choose Your Avatar</label>
            <div className="flex justify-center gap-3 flex-wrap">
              {AVATARS.map((avatar) => (
                <motion.button
                  key={avatar.id}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedAvatar(avatar.id)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white transition-all ${
                    selectedAvatar === avatar.id
                      ? 'ring-3 ring-[#00E5FF] ring-offset-2 ring-offset-[#070014] scale-110 shadow-[0_0_26px_rgba(0,229,255,0.45)]'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: avatar.color }}
                >
                  {avatar.initials}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Enter Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            disabled={name.trim().length < 2 || !selectedAvatar}
            className="w-full premium-button disabled:bg-[#49315F] disabled:opacity-55 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all"
          >
            Enter Campus
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          <p className="text-center text-[#B7A8CE]/70 text-xs mt-4">
            Empowering Africa&apos;s Workforce Through World-Class Vocational Training
          </p>
        </div>
      </motion.div>
    </div>
  );
}
