import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck, Clock, Trophy, AlertTriangle, Play, Eye } from 'lucide-react';
import { EXAMS } from '@/data/exams';

type FilterTab = 'all' | 'upcoming' | 'available' | 'completed';

export default function Exams() {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [selectedExam, setSelectedExam] = useState<string | null>(null);

  const filtered = filter === 'all' ? EXAMS : EXAMS.filter((e) => e.status === filter);
  const completed = EXAMS.filter((e) => e.status === 'completed');
  const avgScore = completed.length > 0 ? Math.round(completed.reduce((s, e) => s + (e.score || 0), 0) / completed.length) : 0;
  const passed = completed.filter((e) => (e.score || 0) >= e.passingScore).length;

  const statusConfig = {
    upcoming: { color: '#F5A623', label: 'Upcoming', bg: '#F5A62315' },
    available: { color: '#4CAF50', label: 'Available', bg: '#4CAF5015' },
    in_progress: { color: '#4A90E2', label: 'In Progress', bg: '#4A90E215' },
    completed: { color: '#4CAF50', label: 'Completed', bg: '#4CAF5015' },
    missed: { color: '#D32F2F', label: 'Missed', bg: '#D32F2F15' },
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-6">
      <h1 className="font-display text-3xl text-[#F8F1ED] mb-6">Examinations</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard icon={ClipboardCheck} label="Total Exams" value={EXAMS.length} color="#C75D26" />
        <StatCard icon={Trophy} label="Passed" value={`${passed}/${completed.length}`} color="#4CAF50" />
        <StatCard icon={Trophy} label="Avg Score" value={`${avgScore}%`} color="#4A90E2" />
        <StatCard icon={AlertTriangle} label="Upcoming" value={EXAMS.filter((e) => e.status === 'upcoming').length} color="#F5A623" />
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        {(['all', 'upcoming', 'available', 'completed'] as FilterTab[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm capitalize transition-colors ${
              filter === f ? 'bg-[#C75D26] text-white' : 'bg-[#2A1A11] text-[#A89388] hover:text-[#F8F1ED]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Exam Cards */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.map((exam, i) => {
            const status = statusConfig[exam.status];
            return (
              <motion.div
                key={exam.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-[#2A1A11] border border-[#F8F1ED]/5 rounded-xl p-5 hover:border-[#C75D26]/20 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-base font-medium text-[#F8F1ED]">{exam.title}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: status.bg, color: status.color }}>
                        {status.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-[#A89388]">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{exam.duration} min</span>
                      <span>Pass: {exam.passingScore}%</span>
                      <span>{new Date(exam.date).toLocaleDateString()}</span>
                      <span className="capitalize px-1.5 py-0.5 rounded bg-[#F8F1ED]/5">{exam.type}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {exam.score !== undefined && (
                      <div className="text-center">
                        <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                          exam.score >= exam.passingScore ? 'border-[#4CAF50] text-[#4CAF50]' : 'border-[#D32F2F] text-[#D32F2F]'
                        }`}>
                          {exam.score}%
                        </div>
                      </div>
                    )}
                    {exam.status === 'available' && (
                      <button className="px-4 py-2 bg-[#C75D26] hover:bg-[#E07B3C] text-white rounded-lg text-sm flex items-center gap-1.5 transition-colors">
                        <Play className="w-3.5 h-3.5" /> Start
                      </button>
                    )}
                    {exam.status === 'upcoming' && (
                      <span className="text-xs text-[#F5A623] flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Upcoming
                      </span>
                    )}
                  </div>
                </div>

                {/* Expandable Details */}
                <button
                  onClick={() => setSelectedExam(selectedExam === exam.id ? null : exam.id)}
                  className="mt-3 text-xs text-[#C75D26] hover:text-[#E07B3C] flex items-center gap-1"
                >
                  <Eye className="w-3 h-3" /> {selectedExam === exam.id ? 'Hide' : 'View'} Details
                </button>

                <AnimatePresence>
                  {selectedExam === exam.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 pt-3 border-t border-[#F8F1ED]/5 space-y-2">
                        {exam.questions.map((q, qi) => (
                          <div key={q.id} className="flex items-start gap-2 text-sm">
                            <span className="text-[#5C4235] shrink-0">Q{qi + 1}.</span>
                            <span className="text-[#E8DDD6]">{q.text}</span>
                            <span className="text-xs text-[#A89388] shrink-0 ml-auto">{q.points}pts</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: typeof Trophy; label: string; value: number | string; color: string }) {
  return (
    <div className="bg-[#2A1A11] border border-[#F8F1ED]/5 rounded-xl p-4">
      <Icon className="w-5 h-5 mb-2" style={{ color }} />
      <p className="text-2xl font-bold" style={{ color }}>{value}</p>
      <p className="text-xs text-[#A89388]">{label}</p>
    </div>
  );
}
