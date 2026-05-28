import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen, Wrench, ClipboardCheck, Calendar, Bell,
  TrendingUp, Award, Clock, AlertTriangle, ChevronRight,
  MapPin, Zap, HardHat, Wifi, WifiOff, Sparkles
} from 'lucide-react';
import { useCollegeStore } from '@/store/collegeStore';
import { getTodayEvents, getUpcomingEvents } from '@/data/scheduleEvents';
import { EXAMS } from '@/data/exams';
import { flagshipLessonPacks } from '@/data/lessonPacks';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } }
};
const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 }
};

const accentByType: Record<string, string> = {
  exam: '#D32F2F',
  practical: '#4A90E2',
  assignment: '#F5A623',
  feedback: '#9C27B0',
  class: '#C75D26'
};

export default function Dashboard() {
  const learner = useCollegeStore((s) => s.learner);
  const notifications = useCollegeStore((s) => s.notifications);
  const settings = useCollegeStore((s) => s.settings);
  const lessonProgress = useCollegeStore((s) => s.lessonProgress);
  const syncQueue = useCollegeStore((s) => s.syncQueue);
  const assessmentEvidence = useCollegeStore((s) => s.assessmentEvidence);
  const learnerEvents = useCollegeStore((s) => s.learnerEvents);
  const flagshipLesson = flagshipLessonPacks[0];
  const flagshipProgress = lessonProgress[flagshipLesson.id];
  const workshopEvents = learnerEvents.filter((event) => event.lessonId.startsWith('workshop-'));
  const workshopEvidence = assessmentEvidence.filter((item) => item.lessonId.startsWith('workshop-'));
  const completedWorkshopMissions = workshopEvents.filter((event) => event.type === 'workshop_mission_completed').length;
  const recentWorkshopMission = workshopEvents.find((event) => event.type === 'workshop_mission_completed' || event.type === 'step_completed');
  const workshopSafetyEvents = workshopEvents.filter((event) => event.type === 'safety_triggered').length;
  const unreadCount = notifications.filter((n) => !n.read).length;
  const todayEvents = getTodayEvents();
  const upcomingEvents = getUpcomingEvents(7);
  const upcomingExams = EXAMS.filter((e) => e.status === 'upcoming' || e.status === 'available');
  const isOnline = typeof navigator === 'undefined' ? true : navigator.onLine;
  const lessonPercent = Math.round(((flagshipProgress?.completedStepIds.length ?? 0) / flagshipLesson.steps.length) * 100);
  const hasEvidence = assessmentEvidence.some((item) => item.lessonId === flagshipLesson.id);

  const quickActions = [
    { label: 'Flagship Lesson', icon: Wrench, path: '/lessons', color: '#C75D26', desc: `${lessonPercent}% complete • offline simulator MVP` },
    { label: 'Workshop Tools', icon: HardHat, path: '/workshop-directory', color: '#F5A623', desc: `${completedWorkshopMissions} guided missions • ${workshopEvidence.length} evidence records` },
    { label: 'Study Plan', icon: Calendar, path: '/schedule', color: '#4A90E2', desc: "Today's classes and deadlines" },
    { label: 'Assessment', icon: ClipboardCheck, path: '/exams', color: '#4CAF50', desc: `${upcomingExams.length} exams ready or upcoming` },
    { label: 'Ask Tutor', icon: BookOpen, path: '/messages', color: '#9C27B0', desc: 'Collaborate with AI, tutors, and peers' },
  ];

  const stats = [
    { label: 'Learner Level', value: `Lv.${learner?.level || 1}`, icon: Award, color: '#F5A623' },
    { label: 'Experience', value: `${learner?.xp || 0} XP`, icon: TrendingUp, color: '#4CAF50' },
    { label: 'Lesson MVP', value: `${lessonPercent}%`, icon: Zap, color: '#4A90E2' },
    { label: 'Workshop Evidence', value: `${workshopEvidence.length}`, icon: ClipboardCheck, color: '#9C27B0' },
    { label: 'Sync Queue', value: `${syncQueue.length} items`, icon: Clock, color: '#C75D26' },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="max-w-[1480px] mx-auto px-3 sm:px-5 py-6 space-y-6"
    >
      <motion.section variants={itemVariants} className="premium-card-strong rounded-[2rem] overflow-hidden relative">
        <div className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_15%_20%,rgba(255,203,102,0.32),transparent_25%),radial-gradient(circle_at_85%_10%,rgba(74,144,226,0.22),transparent_25%)]" />
        <div className="relative p-5 sm:p-8 grid lg:grid-cols-[1.45fr_0.8fr] gap-6 items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="luxury-badge rounded-full px-3 py-1 text-xs font-semibold tracking-[0.18em] uppercase">UNSTOR Virtual College</span>
              <span className="offline-pill rounded-full px-3 py-1 text-xs flex items-center gap-1.5">
                {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
                {isOnline ? 'Online sync ready' : 'Offline learning active'}
              </span>
              <span className="rounded-full px-3 py-1 text-xs bg-white/5 border border-white/10 text-[#E8DDD6] capitalize">{settings.deviceMode} mode</span>
            </div>
            <h1 className="text-4xl sm:text-6xl text-shadow-soft leading-[0.95]">
              Welcome back, {learner?.name || 'Learner'}.
            </h1>
            <p className="mt-4 max-w-2xl text-[#D7C5BA] text-sm sm:text-base leading-7">
              Your campus is designed for practical skills, remote access, and real employment readiness. Continue your workshop practice, revise lessons offline, and sync progress whenever internet returns.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/lessons" className="premium-button rounded-2xl px-5 py-3 text-sm font-semibold flex items-center gap-2">
                Start flagship lesson <ChevronRight className="w-4 h-4" />
              </Link>
              <Link to="/settings" className="rounded-2xl px-5 py-3 text-sm font-semibold border border-white/10 bg-white/5 text-[#F8F1ED] hover:border-[#D7A84E]/40 transition-colors">
                Tune graphics & device
              </Link>
            </div>
          </div>
          <div className="premium-card rounded-[1.5rem] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#A89388]">Mission pulse</p>
                <h2 className="text-2xl">Today&apos;s Readiness</h2>
              </div>
              <Sparkles className="w-8 h-8 text-[#D7A84E]" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <PulseMetric label="Safety" value={workshopSafetyEvents === 0 ? '100%' : `${Math.max(0, 100 - workshopSafetyEvents * 8)}%`} color={workshopSafetyEvents === 0 ? '#4CAF50' : '#F5A623'} />
              <PulseMetric label="Lesson" value={`${lessonPercent}%`} color="#4A90E2" />
              <PulseMetric label="Evidence" value={hasEvidence || workshopEvidence.length > 0 ? 'Ready' : 'Open'} color={hasEvidence || workshopEvidence.length > 0 ? '#4CAF50' : '#D7A84E'} />
            </div>
            <div className="rounded-2xl bg-black/20 border border-white/10 p-4 flex items-start gap-3">
              <HardHat className="w-5 h-5 text-[#4CAF50] mt-0.5" />
              <p className="text-sm text-[#D7C5BA]">Guided workshop missions are now live across the realism packs. {recentWorkshopMission ? `Latest activity: ${recentWorkshopMission.label}.` : 'Open Workshop Tools to complete practical steps and capture evidence offline.'}</p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section variants={itemVariants} className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Link to="/workshop-directory" className="premium-card-strong group relative overflow-hidden rounded-[1.75rem] p-5 sm:p-6 transition-all hover:-translate-y-1 hover:border-cyan-200/40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_25%,rgba(0,229,255,0.26),transparent_28%),radial-gradient(circle_at_72%_55%,rgba(255,43,214,0.22),transparent_30%),linear-gradient(135deg,rgba(255,203,102,0.16),transparent_42%)]" />
          <div className="relative grid gap-5 sm:grid-cols-[0.95fr_1.05fr] items-center">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-cyan-100">Live skills simulator</p>
              <h2 className="mt-2 text-3xl sm:text-4xl leading-tight">Enter a moving workshop, choose tools, and complete practical steps.</h2>
              <p className="mt-3 text-sm leading-7 text-[#D7C5BA]">The upgraded workshop now has animated lighting, glowing equipment targets, keyboard movement, clickable tool feedback, and mission evidence capture.</p>
            </div>
            <div className="relative h-44 overflow-hidden rounded-[1.4rem] border border-white/10 bg-slate-950/60 shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
              <motion.div className="absolute left-5 top-5 h-20 w-20 rounded-full bg-cyan-300/30 blur-2xl" animate={{ x: [0, 210, 80, 0], y: [0, 28, 88, 0] }} transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }} />
              <motion.div className="absolute right-8 top-8 h-16 w-16 rounded-full bg-fuchsia-400/30 blur-2xl" animate={{ x: [0, -160, -60, 0], y: [0, 68, 18, 0] }} transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }} />
              <div className="absolute inset-x-6 bottom-8 grid grid-cols-4 gap-3">
                {['PPE', 'Tool', 'Safety', 'Evidence'].map((label, index) => (
                  <motion.div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-3 text-center text-[10px] font-black uppercase tracking-[0.14em] text-white" animate={{ y: [0, -8, 0], borderColor: ['rgba(255,255,255,0.12)', 'rgba(103,232,249,0.5)', 'rgba(255,255,255,0.12)'] }} transition={{ duration: 2.8, repeat: Infinity, delay: index * 0.22 }}>
                    {label}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Link>

        <div className="premium-card rounded-[1.75rem] p-5 sm:p-6">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#FFCB66]">Premium learning loop</p>
          <div className="mt-4 space-y-3">
            {['Move through the workshop with WASD or arrow keys', 'Tap glowing assets to inspect tools and PPE', 'Complete guided steps to unlock evidence records'].map((step, index) => (
              <div key={step} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#00E5FF] via-[#FF2BD6] to-[#FFCB66] text-xs font-black text-slate-950">{index + 1}</span>
                <p className="text-sm text-[#E8DDD6]">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="premium-card rounded-2xl p-4 sm:p-5 group hover:-translate-y-0.5 transition-transform">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] text-[#A89388] uppercase tracking-[0.18em]">{stat.label}</span>
                <Icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold" style={{ color: stat.color }}>{stat.value}</p>
            </div>
          );
        })}
      </motion.section>

      <div className="grid grid-cols-1 xl:grid-cols-[0.75fr_1.25fr] gap-6">
        <motion.section variants={itemVariants} className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl">Action Deck</h2>
            {unreadCount > 0 && (
              <span className="rounded-full bg-[#D32F2F]/10 border border-[#D32F2F]/25 px-3 py-1 text-xs text-[#ff8a8a] flex items-center gap-1.5">
                <Bell className="w-3.5 h-3.5" /> {unreadCount} new
              </span>
            )}
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-1 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  to={action.path}
                  className="premium-card rounded-2xl p-4 flex items-center gap-4 hover:border-[#D7A84E]/35 transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center border" style={{ color: action.color, backgroundColor: `${action.color}18`, borderColor: `${action.color}35` }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#F8F1ED]">{action.label}</p>
                    <p className="text-xs text-[#A89388] truncate">{action.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#5C4235] group-hover:text-[#D7A84E] transition-colors" />
                </Link>
              );
            })}
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="premium-card rounded-[1.75rem] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#A89388]">College timetable</p>
              <h2 className="text-2xl">Today&apos;s Schedule</h2>
            </div>
            <Link to="/schedule" className="text-sm text-[#D7A84E] hover:text-[#FFCB66]">View all</Link>
          </div>

          {todayEvents.length === 0 ? (
            <div className="rounded-2xl bg-black/20 border border-white/10 p-8 text-center">
              <Clock className="w-10 h-10 text-[#5C4235] mx-auto mb-3" />
              <p className="text-[#E8DDD6] font-medium">No classes scheduled for today</p>
              <p className="text-xs text-[#A89388] mt-1">Use this time for workshop practice or exam revision.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayEvents.map((event, i) => {
                const accent = accentByType[event.type] || '#C75D26';
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="rounded-2xl border border-white/10 bg-black/18 p-4 flex gap-4"
                  >
                    <div className="w-1.5 rounded-full" style={{ backgroundColor: accent, boxShadow: `0 0 18px ${accent}` }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold text-[#F8F1ED] truncate">{event.title}</p>
                        <span className="text-[11px] px-2 py-1 rounded-full capitalize" style={{ color: accent, backgroundColor: `${accent}18` }}>{event.type}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-[#A89388]">
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{new Date(event.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(event.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{event.location}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-white/10">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-[#F5A623]" />
              <h3 className="text-sm text-[#E8DDD6] font-semibold uppercase tracking-[0.16em]">Upcoming this week</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {upcomingEvents.slice(0, 4).map((event) => (
                <div key={event.id} className="rounded-xl bg-white/[0.035] border border-white/10 px-3 py-2 flex items-center gap-3 text-sm">
                  <span className="text-[11px] text-[#A89388] w-16 shrink-0">
                    {new Date(event.startTime).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
                  </span>
                  <span className="text-[#E8DDD6] flex-1 truncate">{event.title}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>

      <motion.section variants={itemVariants}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-2xl">Course Progress</h2>
          <span className="text-xs text-[#A89388]">Designed for offline continuity</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { name: 'Electrical Installation', level: 'Level 2', progress: Math.min(100, 65 + workshopEvidence.filter((item) => item.trade === 'electrical').length * 10), trade: 'electrical' as const },
            { name: 'Plumbing Systems', level: 'Level 1', progress: Math.min(100, Math.max(40, lessonPercent, 40 + workshopEvidence.filter((item) => item.trade === 'plumbing').length * 10)), trade: 'plumbing' as const },
            { name: 'ICT Hardware', level: 'Level 1', progress: Math.min(100, 80 + workshopEvidence.filter((item) => item.trade === 'ict').length * 10), trade: 'ict' as const },
          ].map((course) => (
            <Link to={`/workshop/${course.trade}`} key={course.name} className="premium-card rounded-2xl p-5 hover:border-[#D7A84E]/35 transition-colors block">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-[#F8F1ED]">{course.name}</p>
                <span className="text-xs text-[#A89388]">{course.level}</span>
              </div>
              <div className="w-full h-2.5 bg-black/35 rounded-full overflow-hidden border border-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-[#C75D26] via-[#F5A623] to-[#4CAF50]"
                />
              </div>
              <p className="text-xs text-[#A89388] mt-2">{course.progress}% complete</p>
            </Link>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}

function PulseMetric({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-3 text-center">
      <p className="text-xl font-extrabold" style={{ color }}>{value}</p>
      <p className="text-[10px] uppercase tracking-[0.14em] text-[#A89388] mt-1">{label}</p>
    </div>
  );
}
