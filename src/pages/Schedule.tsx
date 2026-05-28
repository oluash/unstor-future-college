import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, CheckCircle, Circle } from 'lucide-react';
import { SCHEDULE_EVENTS, getTodayEvents } from '@/data/scheduleEvents';
import type { ScheduleEvent } from '@/types/college';

type ViewMode = 'day' | 'week' | 'list';

export default function Schedule() {
  const [view, setView] = useState<ViewMode>('week');
  const [filter, setFilter] = useState<string>('all');

  const filtered = filter === 'all'
    ? SCHEDULE_EVENTS
    : SCHEDULE_EVENTS.filter((e) => e.type === filter);

  const eventColors: Record<string, string> = {
    class: '#C75D26',
    practical: '#4A90E2',
    exam: '#D32F2F',
    assignment: '#F5A623',
    feedback: '#9C27B0',
  };

  const todayEvents = getTodayEvents();

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl text-[#F8F1ED]">Class Schedule</h1>
        <div className="flex gap-2">
          {(['week', 'day', 'list'] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-lg text-sm capitalize transition-colors ${
                view === v ? 'bg-[#C75D26] text-white' : 'bg-[#2A1A11] text-[#A89388] hover:text-[#F8F1ED]'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {['all', 'class', 'practical', 'exam', 'assignment', 'feedback'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-xs capitalize whitespace-nowrap transition-colors ${
              filter === f ? 'bg-[#C75D26] text-white' : 'bg-[#2A1A11] text-[#A89388]'
            }`}
          >
            {f === 'all' ? 'All Events' : f}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {view === 'list' && (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-2"
          >
            {filtered.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()).map((event, i) => (
              <EventRow key={event.id} event={event} color={eventColors[event.type]} index={i} />
            ))}
          </motion.div>
        )}

        {(view === 'week' || view === 'day') && (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-[#2A1A11] border border-[#F8F1ED]/5 rounded-xl overflow-hidden"
          >
            <div className="grid grid-cols-[100px_1fr] divide-y divide-[#F8F1ED]/5">
              {Array.from({ length: 10 }).map((_, hour) => {
                const h = hour + 7; // 7am to 5pm
                const hourEvents = filtered.filter((e) => {
                  const start = new Date(e.startTime).getHours();
                  return start === h;
                });
                return (
                  <div key={h} className="contents">
                    <div className="py-3 px-4 text-xs text-[#A89388] border-r border-[#F8F1ED]/5">
                      {h}:00
                    </div>
                    <div className="py-2 px-4 min-h-[60px]">
                      {hourEvents.map((e) => (
                        <div
                          key={e.id}
                          className="p-2 rounded-lg mb-1 text-sm"
                          style={{ backgroundColor: `${eventColors[e.type]}15`, borderLeft: `3px solid ${eventColors[e.type]}` }}
                        >
                          <p className="font-medium text-[#F8F1ED]">{e.title}</p>
                          <p className="text-xs text-[#A89388]">{e.location}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Today summary */}
      <div className="mt-6 bg-[#2A1A11] border border-[#F8F1ED]/5 rounded-xl p-4">
        <h3 className="text-sm font-medium text-[#F8F1ED] mb-3">Today&apos;s Summary</h3>
        {todayEvents.length === 0 ? (
          <p className="text-sm text-[#A89388]">No classes today. Free study day!</p>
        ) : (
          <div className="space-y-2">
            {todayEvents.map((e) => (
              <div key={e.id} className="flex items-center gap-3">
                <Circle className="w-3 h-3 text-[#C75D26]" />
                <span className="text-sm text-[#E8DDD6]">{e.title}</span>
                <span className="text-xs text-[#5C4235] ml-auto">
                  {new Date(e.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function EventRow({ event, color, index }: { event: ScheduleEvent; color: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03 }}
      className="flex items-center gap-4 bg-[#2A1A11] border border-[#F8F1ED]/5 rounded-xl p-4 hover:border-[#C75D26]/20 transition-colors"
    >
      <div className="w-1 h-10 rounded-full shrink-0" style={{ backgroundColor: color }} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[#F8F1ED] truncate">{event.title}</p>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-xs text-[#A89388] flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {new Date(event.startTime).toLocaleDateString([], { month: 'short', day: 'numeric' })}
            {' '}
            {new Date(event.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <span className="text-xs text-[#A89388] flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {event.location}
          </span>
        </div>
      </div>
      <span className="text-xs px-2 py-1 rounded-full shrink-0" style={{ backgroundColor: `${color}15`, color }}>
        {event.type}
      </span>
      {event.completed ? <CheckCircle className="w-4 h-4 text-[#4CAF50] shrink-0" /> : <Circle className="w-4 h-4 text-[#5C4235] shrink-0" />}
    </motion.div>
  );
}
