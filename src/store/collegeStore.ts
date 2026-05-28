import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type {
  LearnerProfile, GamePhase, TradeId, ActiveJob, ToolInstance,
  SafetyIncident, Notification, ScheduleEvent, Exam, Conversation,
  CollegeSettings, PeerLearner, AvatarConfig, SyncQueueItem,
  LessonProgress, LearnerEvent, AssessmentEvidence
} from '@/types/college';

interface CollegeStore {
  // Auth
  learner: LearnerProfile | null;
  isAuthenticated: boolean;

  // Game state
  phase: GamePhase;
  currentTrade: TradeId | null;
  activeJob: ActiveJob | null;

  // Inventory
  inventory: ToolInstance[];
  equippedToolId: string | null;

  // Collections
  notifications: Notification[];
  safetyIncidents: SafetyIncident[];
  scheduleEvents: ScheduleEvent[];
  exams: Exam[];
  conversations: Conversation[];
  onlinePeers: PeerLearner[];
  lessonProgress: Record<string, LessonProgress>;
  learnerEvents: LearnerEvent[];
  assessmentEvidence: AssessmentEvidence[];

  // Offline sync
  syncQueue: SyncQueueItem[];
  syncStatus: 'idle' | 'offline' | 'syncing' | 'synced' | 'error';
  lastSyncAt: string | null;

  // Settings
  settings: CollegeSettings;

  // UI
  isPaused: boolean;
  isAITutorOpen: boolean;
  currentZoomObject: string | null;
  safetyStatus: 'safe' | 'caution' | 'warning' | 'danger';

  // Actions
  login: (name: string, avatar: AvatarConfig) => void;
  logout: () => void;
  setTrade: (trade: TradeId) => void;
  setPhase: (phase: GamePhase) => void;
  startJob: (jobId: string) => void;
  completeStep: (stepId: string, score: number) => void;
  equipTool: (toolId: string) => void;
  addTool: (tool: ToolInstance) => void;
  addNotification: (n: Notification) => void;
  markNotificationRead: (id: string) => void;
  addSafetyIncident: (incident: SafetyIncident) => void;
  resolveSafetyIncident: (id: string) => void;
  sendMessage: (convId: string, content: string) => void;
  updateSettings: (s: Partial<CollegeSettings>) => void;
  togglePause: () => void;
  toggleAITutor: () => void;
  setZoomObject: (id: string | null) => void;
  setSafetyStatus: (s: 'safe' | 'caution' | 'warning' | 'danger') => void;
  addXP: (amount: number) => void;
  downloadLessonPack: (lessonId: string) => void;
  startLesson: (lessonId: string) => void;
  completeLessonStep: (lessonId: string, stepId: string, points: number) => void;
  captureAssessmentEvidence: (evidence: Omit<AssessmentEvidence, 'id' | 'capturedAt'>) => void;
  recordLearnerEvent: (event: Omit<LearnerEvent, 'id' | 'createdAt' | 'syncStatus'>) => void;
  queueSync: (item: Omit<SyncQueueItem, 'id' | 'createdAt' | 'attempts' | 'status'>) => void;
  markSyncStarted: () => void;
  markSyncComplete: (ids?: string[]) => void;
  markSyncFailed: (id: string, error: string) => void;
  setSyncStatus: (status: CollegeStore['syncStatus']) => void;
}

const defaultSettings: CollegeSettings = {
  deviceMode: 'desktop',
  graphicsQuality: 'high',
  masterVolume: 80,
  sfxVolume: 70,
  voiceVolume: 90,
  musicEnabled: true,
  mouseSensitivity: 50,
  invertY: false,
  textSize: 'medium',
  highContrast: false,
  reducedMotion: false,
  subtitles: false,
};

const defaultNotifications: Notification[] = [
  { id: '1', type: 'reminder', title: 'Electrical Safety Class', message: 'Starts in 30 minutes — Workshop 3', timestamp: '2025-05-28T09:00:00', read: false },
  { id: '2', type: 'warning', title: 'Assignment Due', message: 'Plumbing pipe fitting exercise — Due tomorrow', timestamp: '2025-05-27T14:00:00', read: false },
  { id: '3', type: 'info', title: 'New Workshop Available', message: 'Welding Workshop is now open for Level 2 students', timestamp: '2025-05-26T10:00:00', read: true },
  { id: '4', type: 'success', title: 'Exam Passed', message: 'ICT Fundamentals — Score: 87%', timestamp: '2025-05-25T16:00:00', read: true },
  { id: '5', type: 'alert', title: 'Safety Reminder', message: 'Always wear PPE in workshop environments', timestamp: '2025-05-28T08:00:00', read: false },
];

const makeId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;

const makeSyncItem = (item: Omit<SyncQueueItem, 'id' | 'createdAt' | 'attempts' | 'status'>): SyncQueueItem => ({
  ...item,
  id: makeId('sync'),
  createdAt: new Date().toISOString(),
  attempts: 0,
  status: 'queued',
});

const makeLessonProgress = (lessonId: string, status: LessonProgress['status']): LessonProgress => ({
  lessonId,
  status,
  downloadedAt: status === 'downloaded' ? new Date().toISOString() : undefined,
  completedStepIds: [],
  score: 0,
  safetyDeductions: 0,
  evidenceIds: [],
});

export const useCollegeStore = create<CollegeStore>()(
  persist(
    (set, get) => ({
      learner: null,
      isAuthenticated: false,
      phase: 'menu',
      currentTrade: null,
      activeJob: null,
      inventory: [],
      equippedToolId: null,
      notifications: defaultNotifications,
      safetyIncidents: [],
      scheduleEvents: [],
      exams: [],
      conversations: [],
      onlinePeers: [],
      lessonProgress: {},
      learnerEvents: [],
      assessmentEvidence: [],
      syncQueue: [],
      syncStatus: typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'idle',
      lastSyncAt: null,
      settings: defaultSettings,
      isPaused: false,
      isAITutorOpen: false,
      currentZoomObject: null,
      safetyStatus: 'safe',

      login: (name, avatar) => {
        const learner: LearnerProfile = {
          name, avatar, trade: null, level: 1, xp: 0,
          enrolledCourses: ['electrical-level1', 'plumbing-level1'],
          completedCourses: [],
          joinDate: new Date().toISOString().split('T')[0],
          safetyViolations: 0,
          disciplinaryActions: [],
        };
        set((state) => ({
          learner,
          isAuthenticated: true,
          phase: 'select_trade',
          syncQueue: [...state.syncQueue, makeSyncItem({ entity: 'learner', action: 'create', payload: learner })],
        }));
      },

      logout: () => set({ learner: null, isAuthenticated: false, phase: 'menu', currentTrade: null }),

      setTrade: (trade) => {
        set({ currentTrade: trade, phase: 'loading' });
        setTimeout(() => set({ phase: 'playing' }), 1200);
      },

      setPhase: (phase) => set({ phase }),

      startJob: () => set({ phase: 'playing' }),

      completeStep: (stepId, score) => {
        const state = get();
        const progressPayload = { stepId, score, trade: state.currentTrade, completedAt: new Date().toISOString() };
        if (state.activeJob) {
          const allSteps = state.activeJob.def.steps;
          const completedSteps = Object.keys(state.activeJob.stepScores).length + 1;
          if (completedSteps >= allSteps.length) {
            set({ activeJob: { ...state.activeJob, status: 'completed', score }, phase: 'job_complete' });
          }
        }
        get().queueSync({ entity: 'progress', action: 'update', payload: progressPayload });
      },

      equipTool: (toolId) => set({ equippedToolId: toolId }),

      addTool: (tool) => set((s) => ({ inventory: [...s.inventory, tool] })),

      addNotification: (n) => set((s) => ({ notifications: [n, ...s.notifications] })),

      markNotificationRead: (id) => set((s) => ({
        notifications: s.notifications.map((n) => n.id === id ? { ...n, read: true } : n)
      })),

      addSafetyIncident: (incident) => {
        set((s) => ({
          safetyIncidents: [incident, ...s.safetyIncidents],
          safetyStatus: incident.severity === 'critical' ? 'danger' : incident.severity === 'high' ? 'warning' : 'caution',
          syncQueue: [...s.syncQueue, makeSyncItem({ entity: 'safety', action: 'create', payload: incident })],
        }));
        const learner = get().learner;
        if (learner) set({ learner: { ...learner, safetyViolations: learner.safetyViolations + 1 } });
      },

      resolveSafetyIncident: (id) => set((s) => ({
        safetyIncidents: s.safetyIncidents.map((i) => i.id === id ? { ...i, resolved: true } : i),
        safetyStatus: 'safe',
        syncQueue: [...s.syncQueue, makeSyncItem({ entity: 'safety', action: 'update', payload: { id, resolved: true } })],
      })),

      sendMessage: (convId, content) => {
        const message = { id: Date.now().toString(), from: get().learner?.name || 'You', fromType: 'learner' as const, content, timestamp: new Date().toISOString(), read: true };
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === convId
              ? { ...c, messages: [...c.messages, message], lastMessage: content, lastTimestamp: 'Just now' }
              : c
          ),
          syncQueue: [...s.syncQueue, makeSyncItem({ entity: 'message', action: 'create', payload: { convId, message } })],
        }));
      },

      updateSettings: (settingsPatch) => set((state) => ({
        settings: { ...state.settings, ...settingsPatch },
        syncQueue: [...state.syncQueue, makeSyncItem({ entity: 'settings', action: 'update', payload: settingsPatch })],
      })),

      togglePause: () => set((s) => ({ isPaused: !s.isPaused, phase: s.isPaused ? 'playing' : 'paused' })),

      toggleAITutor: () => set((s) => ({ isAITutorOpen: !s.isAITutorOpen })),

      setZoomObject: (id) => set({ currentZoomObject: id }),

      setSafetyStatus: (status) => set({ safetyStatus: status }),

      addXP: (amount) => set((s) => {
        if (!s.learner) return s;
        const newXP = s.learner.xp + amount;
        const newLevel = Math.floor(newXP / 1000) + 1;
        const learner = { ...s.learner, xp: newXP, level: newLevel };
        return {
          learner,
          syncQueue: [...s.syncQueue, makeSyncItem({ entity: 'progress', action: 'update', payload: { xp: newXP, level: newLevel } })],
        };
      }),

      downloadLessonPack: (lessonId) => {
        const existing = get().lessonProgress[lessonId];
        const progress = existing ?? makeLessonProgress(lessonId, 'downloaded');
        const nextProgress: LessonProgress = { ...progress, status: progress.status === 'completed' ? 'completed' : 'downloaded', downloadedAt: progress.downloadedAt ?? new Date().toISOString() };
        set((state) => ({
          lessonProgress: { ...state.lessonProgress, [lessonId]: nextProgress },
          syncQueue: [...state.syncQueue, makeSyncItem({ entity: 'lesson', action: 'update', payload: nextProgress })],
        }));
        get().recordLearnerEvent({ lessonId, trade: 'plumbing', type: 'lesson_downloaded', label: 'Offline lesson pack prepared', payload: { lessonId } });
      },

      startLesson: (lessonId) => {
        const existing = get().lessonProgress[lessonId] ?? makeLessonProgress(lessonId, 'downloaded');
        const nextProgress: LessonProgress = {
          ...existing,
          status: existing.status === 'completed' ? 'completed' : 'in_progress',
          startedAt: existing.startedAt ?? new Date().toISOString(),
          currentStepId: existing.currentStepId ?? 'briefing',
        };
        set((state) => ({
          currentTrade: 'plumbing',
          lessonProgress: { ...state.lessonProgress, [lessonId]: nextProgress },
          syncQueue: [...state.syncQueue, makeSyncItem({ entity: 'lesson', action: 'update', payload: nextProgress })],
        }));
        get().recordLearnerEvent({ lessonId, trade: 'plumbing', type: 'lesson_started', label: 'Plumbing lesson started', payload: { lessonId } });
      },

      completeLessonStep: (lessonId, stepId, points) => {
        const existing = get().lessonProgress[lessonId] ?? makeLessonProgress(lessonId, 'in_progress');
        const completedStepIds = existing.completedStepIds.includes(stepId)
          ? existing.completedStepIds
          : [...existing.completedStepIds, stepId];
        const nextProgress: LessonProgress = {
          ...existing,
          status: completedStepIds.length >= 7 ? 'completed' : 'in_progress',
          completedAt: completedStepIds.length >= 7 ? new Date().toISOString() : existing.completedAt,
          currentStepId: stepId,
          completedStepIds,
          score: Math.min(100, existing.score + (existing.completedStepIds.includes(stepId) ? 0 : points)),
        };
        set((state) => ({
          lessonProgress: { ...state.lessonProgress, [lessonId]: nextProgress },
          syncQueue: [...state.syncQueue, makeSyncItem({ entity: 'progress', action: 'update', payload: { lessonId, stepId, points, progress: nextProgress } })],
        }));
        get().recordLearnerEvent({ lessonId, trade: 'plumbing', type: 'step_completed', label: `Completed ${stepId}`, payload: { stepId, points } });
      },

      captureAssessmentEvidence: (evidenceInput) => {
        const evidence: AssessmentEvidence = { ...evidenceInput, id: makeId('evidence'), capturedAt: new Date().toISOString() };
        const existing = get().lessonProgress[evidence.lessonId] ?? makeLessonProgress(evidence.lessonId, 'in_progress');
        const nextProgress: LessonProgress = {
          ...existing,
          status: 'completed',
          completedAt: existing.completedAt ?? new Date().toISOString(),
          evidenceIds: existing.evidenceIds.includes(evidence.id) ? existing.evidenceIds : [...existing.evidenceIds, evidence.id],
          score: Math.max(existing.score, evidence.score),
          safetyDeductions: evidence.safetyDeductions,
        };
        set((state) => ({
          assessmentEvidence: [evidence, ...state.assessmentEvidence],
          lessonProgress: { ...state.lessonProgress, [evidence.lessonId]: nextProgress },
          syncQueue: [...state.syncQueue, makeSyncItem({ entity: 'evidence', action: 'create', payload: evidence })],
        }));
        get().recordLearnerEvent({ lessonId: evidence.lessonId, trade: evidence.trade, type: 'assessment_completed', label: 'Assessment evidence captured', payload: { evidenceId: evidence.id, score: evidence.score } });
      },

      recordLearnerEvent: (eventInput) => {
        const event: LearnerEvent = { ...eventInput, id: makeId('event'), createdAt: new Date().toISOString(), syncStatus: 'queued' };
        set((state) => ({
          learnerEvents: [event, ...state.learnerEvents].slice(0, 200),
          syncQueue: [...state.syncQueue, makeSyncItem({ entity: 'event', action: 'create', payload: event })],
        }));
      },

      queueSync: (item) => set((state) => ({
        syncQueue: [...state.syncQueue, makeSyncItem(item)],
        syncStatus: typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : state.syncStatus,
      })),

      markSyncStarted: () => set((state) => ({
        syncStatus: 'syncing',
        syncQueue: state.syncQueue.map((item) => item.status === 'queued' || item.status === 'failed'
          ? { ...item, status: 'syncing', attempts: item.attempts + 1 }
          : item),
      })),

      markSyncComplete: (ids) => set((state) => ({
        syncStatus: 'synced',
        lastSyncAt: new Date().toISOString(),
        syncQueue: ids ? state.syncQueue.filter((item) => !ids.includes(item.id)) : [],
      })),

      markSyncFailed: (id, error) => set((state) => ({
        syncStatus: 'error',
        syncQueue: state.syncQueue.map((item) => item.id === id ? { ...item, status: 'failed', error } : item),
      })),

      setSyncStatus: (status) => set({ syncStatus: status }),
    }),
    {
      name: 'unstor-virtual-college-offline-v1',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        learner: state.learner,
        isAuthenticated: state.isAuthenticated,
        phase: state.phase,
        currentTrade: state.currentTrade,
        activeJob: state.activeJob,
        inventory: state.inventory,
        equippedToolId: state.equippedToolId,
        notifications: state.notifications,
        safetyIncidents: state.safetyIncidents,
        scheduleEvents: state.scheduleEvents,
        exams: state.exams,
        conversations: state.conversations,
        lessonProgress: state.lessonProgress,
        learnerEvents: state.learnerEvents,
        assessmentEvidence: state.assessmentEvidence,
        syncQueue: state.syncQueue,
        syncStatus: state.syncStatus,
        lastSyncAt: state.lastSyncAt,
        settings: state.settings,
      }),
    }
  )
);
