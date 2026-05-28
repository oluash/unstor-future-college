import type { ScheduleEvent } from '@/types/college';

export const SCHEDULE_EVENTS: ScheduleEvent[] = [
  { id: 's1', title: 'Electrical Safety & Wiring Fundamentals', type: 'class', trade: 'electrical', startTime: '2025-05-28T08:00:00', endTime: '2025-05-28T10:00:00', location: 'Electrical Workshop', description: 'Learn lock-out/tag-out procedures and basic wiring', completed: false },
  { id: 's2', title: 'Pipe Fitting Practical', type: 'practical', trade: 'plumbing', startTime: '2025-05-28T10:30:00', endTime: '2025-05-28T12:30:00', location: 'Plumbing Workshop', description: 'Hands-on PVC and copper pipe joining', completed: false },
  { id: 's3', title: 'Lunch Break', type: 'class', trade: 'catering', startTime: '2025-05-28T12:30:00', endTime: '2025-05-28T13:30:00', location: 'Common Area', description: 'Rest and refresh', completed: false },
  { id: 's4', title: 'Circuit Board Diagnosis', type: 'practical', trade: 'ict', startTime: '2025-05-28T14:00:00', endTime: '2025-05-28T16:00:00', location: 'ICT Lab', description: 'Troubleshoot faulty circuits using multimeter', completed: false },
  { id: 's5', title: 'Bricklaying Techniques', type: 'class', trade: 'construction', startTime: '2025-05-29T08:00:00', endTime: '2025-05-29T11:00:00', location: 'Construction Site', description: 'Learn stretcher bond and English bond patterns', completed: false },
  { id: 's6', title: 'Fashion Design: Pattern Making', type: 'class', trade: 'fashion', startTime: '2025-05-29T09:00:00', endTime: '2025-05-29T12:00:00', location: 'Fashion Studio', description: 'Create bodice and sleeve patterns', completed: false },
  { id: 's7', title: 'MIG Welding Certification', type: 'exam', trade: 'welding', startTime: '2025-05-29T14:00:00', endTime: '2025-05-29T16:00:00', location: 'Welding Workshop', description: 'Practical welding test — butt joint and fillet weld', completed: false },
  { id: 's8', title: 'Soil Testing & pH Analysis', type: 'practical', trade: 'agriculture', startTime: '2025-05-30T08:00:00', endTime: '2025-05-30T10:00:00', location: 'Agriculture Farm', description: 'Test soil samples and adjust pH levels', completed: false },
  { id: 's9', title: 'Joinery: Dovetail Joint', type: 'practical', trade: 'carpentry', startTime: '2025-05-30T10:30:00', endTime: '2025-05-30T13:00:00', location: 'Carpentry Workshop', description: 'Hand-cut dovetail joint using chisel and saw', completed: false },
  { id: 's10', title: 'Engine Diagnostics with OBD', type: 'class', trade: 'mechanic', startTime: '2025-05-30T14:00:00', endTime: '2025-05-30T16:00:00', location: 'Mechanic Garage', description: 'Use OBD scanner to read fault codes', completed: false },
  { id: 's11', title: 'Herbal Extraction Methods', type: 'class', trade: 'herbal', startTime: '2025-06-02T09:00:00', endTime: '2025-06-02T11:00:00', location: 'Herbal Lab', description: 'Steam distillation and cold pressing techniques', completed: false },
  { id: 's12', title: 'Food Safety & Hygiene Exam', type: 'exam', trade: 'catering', startTime: '2025-06-02T14:00:00', endTime: '2025-06-02T15:30:00', location: 'Catering Kitchen', description: 'Theory exam on HACCP principles', completed: false },
  { id: 's13', title: 'Assignment: Wire a 3-Pin Socket', type: 'assignment', trade: 'electrical', startTime: '2025-05-28T08:00:00', endTime: '2025-06-04T17:00:00', location: 'Electrical Workshop', description: 'Submit photos of completed wiring', completed: false },
  { id: 's14', title: 'Feedback Session', type: 'feedback', trade: 'electrical', startTime: '2025-06-05T10:00:00', endTime: '2025-06-05T11:00:00', location: 'Office', description: 'Progress review with instructor', completed: false },
];

export const getTodayEvents = (): ScheduleEvent[] => {
  const today = new Date().toISOString().split('T')[0];
  return SCHEDULE_EVENTS.filter((e) => e.startTime.startsWith(today));
};

export const getUpcomingEvents = (days: number = 7): ScheduleEvent[] => {
  const now = new Date();
  const future = new Date();
  future.setDate(future.getDate() + days);
  return SCHEDULE_EVENTS.filter((e) => {
    const d = new Date(e.startTime);
    return d >= now && d <= future;
  }).sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
};
