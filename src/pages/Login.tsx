import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight } from 'lucide-react';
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
    <div className="min-h-[100dvh] bg-[#1D0800] flex items-center justify-center relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#C75D26]/10"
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
        className="w-full max-w-md mx-4"
      >
        {/* Card */}
        <div className="bg-[#2A1A11] border border-[#C75D26]/20 rounded-2xl p-8 shadow-2xl">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <GraduationCap className="w-10 h-10 text-[#C75D26]" />
          </div>
          <h1 className="font-display text-3xl text-center text-[#F8F1ED] mb-1">UNSTOR</h1>
          <p className="text-center text-[#A89388] text-sm mb-8">Virtual Vocational College</p>

          {/* Name Input */}
          <div className="mb-6">
            <label className="block text-sm text-[#A89388] mb-2">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full bg-[#1D0800] border border-[#5C4235] rounded-xl px-4 py-3 text-[#F8F1ED] placeholder-[#5C4235] focus:outline-none focus:border-[#C75D26] transition-colors"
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
                      ? 'ring-3 ring-[#C75D26] ring-offset-2 ring-offset-[#2A1A11] scale-110'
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
            className="w-full bg-[#C75D26] hover:bg-[#E07B3C] disabled:bg-[#5C4235] disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            Enter Campus
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          <p className="text-center text-[#5C4235] text-xs mt-4">
            Empowering Africa&apos;s Workforce Through World-Class Vocational Training
          </p>
        </div>
      </motion.div>
    </div>
  );
}
