import type { Notification } from '@/types/college';

export const DEFAULT_NOTIFICATIONS: Notification[] = [
  { id: '1', type: 'reminder', title: 'Electrical Safety Class', message: 'Starts in 30 minutes — Workshop 3', timestamp: '2025-05-28T08:00:00', read: false },
  { id: '2', type: 'warning', title: 'Assignment Due', message: 'Plumbing pipe fitting exercise — Due tomorrow', timestamp: '2025-05-27T14:00:00', read: false },
  { id: '3', type: 'info', title: 'New Workshop Available', message: 'Welding Workshop is now open for Level 2 students', timestamp: '2025-05-26T10:00:00', read: true },
  { id: '4', type: 'success', title: 'Exam Passed', message: 'ICT Fundamentals — Score: 87%', timestamp: '2025-05-25T16:00:00', read: true },
  { id: '5', type: 'alert', title: 'Safety Reminder', message: 'Always wear PPE in workshop environments', timestamp: '2025-05-28T08:00:00', read: false },
  { id: '6', type: 'info', title: 'Peer Collaboration', message: 'Sarah N. is working in Electrical Workshop now', timestamp: '2025-05-28T09:00:00', read: true },
];
