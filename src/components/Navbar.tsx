import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, MapPin, Calendar, ClipboardCheck,
  MessageSquare, Settings, Bell, Menu, X, GraduationCap, BookOpenCheck, Wrench
} from 'lucide-react';
import { useCollegeStore } from '@/store/collegeStore';

const navLinks = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Campus', path: '/campus', icon: MapPin },
  { label: 'Lessons', path: '/lessons', icon: BookOpenCheck },
  { label: 'Workshops', path: '/workshops', icon: Wrench },
  { label: 'Schedule', path: '/schedule', icon: Calendar },
  { label: 'Exams', path: '/exams', icon: ClipboardCheck },
  { label: 'Messages', path: '/messages', icon: MessageSquare },
];

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const learner = useCollegeStore((s) => s.learner);
  const notifications = useCollegeStore((s) => s.notifications);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-near-black/95 backdrop-blur-md border-b border-[#C75D26]/20">
      <div className="max-w-[1440px] mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2 shrink-0">
          <GraduationCap className="w-6 h-6 text-[#C75D26]" />
          <span className="font-display text-lg text-[#F8F1ED] tracking-wide">UNSTOR</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname.startsWith(link.path);
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'text-[#C75D26] bg-[#C75D26]/10'
                    : 'text-[#A89388] hover:text-[#F8F1ED] hover:bg-[#F8F1ED]/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#C75D26] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-lg text-[#A89388] hover:text-[#F8F1ED] hover:bg-[#F8F1ED]/5 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#D32F2F] rounded-full text-[10px] flex items-center justify-center text-white font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Settings */}
          <Link
            to="/settings"
            className="hidden md:flex p-2 rounded-lg text-[#A89388] hover:text-[#F8F1ED] hover:bg-[#F8F1ED]/5 transition-colors"
          >
            <Settings className="w-5 h-5" />
          </Link>

          {/* Avatar */}
          {learner && (
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
              style={{ backgroundColor: learner.avatar.color }}
            >
              {learner.avatar.initials}
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-[#A89388] hover:text-[#F8F1ED]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-near-black border-t border-[#C75D26]/20 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => {
                const isActive = location.pathname.startsWith(link.path);
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      isActive ? 'text-[#C75D26] bg-[#C75D26]/10' : 'text-[#A89388]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                );
              })}
              <Link
                to="/settings"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-[#A89388]"
              >
                <Settings className="w-4 h-4" />
                Settings
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification Dropdown */}
      <AnimatePresence>
        {notifOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-4 top-14 w-80 bg-deep-oak border border-[#C75D26]/20 rounded-xl shadow-2xl overflow-hidden z-50"
          >
            <div className="px-4 py-3 border-b border-[#C75D26]/20">
              <h3 className="font-display text-[#F8F1ED]">Notifications</h3>
            </div>
            <div className="max-h-72 overflow-y-auto">
              {notifications.slice(0, 6).map((n) => (
                <div
                  key={n.id}
                  className={`px-4 py-3 border-b border-[#F8F1ED]/5 hover:bg-[#F8F1ED]/5 transition-colors ${
                    !n.read ? 'border-l-2 border-l-[#C75D26]' : ''
                  }`}
                >
                  <p className="text-sm font-medium text-[#F8F1ED]">{n.title}</p>
                  <p className="text-xs text-[#A89388] mt-0.5">{n.message}</p>
                  <p className="text-[10px] text-[#5C4235] mt-1">{n.timestamp}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
