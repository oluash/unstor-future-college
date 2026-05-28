// UNSTOR Virtual College — Core Type Definitions

export type TradeId =
  | 'construction' | 'plumbing' | 'electrical' | 'mechanic'
  | 'fashion' | 'welding' | 'agriculture' | 'carpentry'
  | 'ict' | 'catering' | 'herbal' | 'outdoor';

export type ToolId = string;

export type ConditionLayer =
  | 'dirt' | 'rust' | 'paint' | 'damage' | 'scratches' | 'cracks' | 'finish';

export type GamePhase =
  | 'menu' | 'select_trade' | 'loading' | 'playing' | 'paused' | 'job_complete';

export interface Vec3 { x: number; y: number; z: number; }

export interface ToolDef {
  id: ToolId;
  name: string;
  trade: TradeId;
  description: string;
  icon: string;
  soundProfile: SoundProfileId;
  meshType: 'hand' | 'rod' | 'gun' | 'brush' | 'power' | 'probe';
  usesAmmo?: boolean;
  safetyRequired?: string[];
}

export interface ToolInstance {
  def: ToolDef;
  equipped: boolean;
  durability: number;
}

export interface ConditionState {
  layer: ConditionLayer;
  severity: number;
}

export interface RestorationStep {
  id: string;
  name: string;
  description: string;
  requiredTool: ToolId;
  targetCondition: ConditionLayer;
  targetSeverity: number;
  timeLimit: number;
  points: number;
  technique: string;
}

export interface RestorableObject {
  id: string;
  name: string;
  trade: TradeId;
  meshType: 'box' | 'cylinder' | 'sphere' | 'panel' | 'pipe' | 'complex';
  size: Vec3;
  position: Vec3;
  rotation: Vec3;
  conditions: ConditionState[];
  restorationSteps: RestorationStep[];
  currentStep: number;
  isComplete: boolean;
  score: number;
}

export interface JobDef {
  id: string;
  title: string;
  trade: TradeId;
  description: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  objects: string[];
  timeLimit: number;
  passingScore: number;
  rewardXP: number;
  steps: string[];
}

export interface ActiveJob {
  def: JobDef;
  status: 'pending' | 'active' | 'completed' | 'failed';
  startTime: number;
  endTime?: number;
  score: number;
  stepScores: Record<string, number>;
}

export interface ToolRackDef {
  position: Vec3;
  rotation: Vec3;
  tools: ToolId[];
}

export interface WorkbenchDef {
  position: Vec3;
  rotation: Vec3;
  size: Vec3;
  objects: string[];
}

export interface WorkshopConfig {
  id: TradeId;
  name: string;
  description: string;
  ambientColor: string;
  fogColor: string;
  fogDensity: number;
  floorTexture: 'concrete' | 'wood' | 'tile' | 'metal' | 'dirt' | 'grass';
  wallColor: string;
  lightingIntensity: number;
  hasWindows: boolean;
  toolRacks: ToolRackDef[];
  workbenches: WorkbenchDef[];
  ambientSound: SoundProfileId;
  safetyGear: string[];
  hazards: string[];
}

export type WorkshopAssetCategory =
  | 'ppe' | 'hand_tool' | 'power_tool' | 'machine' | 'measuring'
  | 'material' | 'fixture' | 'consumable' | 'digital' | 'safety';

export type WorkshopAssetShape =
  | 'bench' | 'rack' | 'cabinet' | 'cylinder' | 'pipe' | 'box' | 'screen'
  | 'tool' | 'machine' | 'vehicle' | 'fabric' | 'soil_bed' | 'glassware'
  | 'stove' | 'plant' | 'wall_panel' | 'signage';

export interface WorkshopAssetDef {
  id: string;
  name: string;
  category: WorkshopAssetCategory;
  shape: WorkshopAssetShape;
  description: string;
  learningUse: string;
  safetyNotes: string[];
  position: Vec3;
  size: Vec3;
  rotation?: Vec3;
  color: string;
  accentColor?: string;
  metallic?: number;
  roughness?: number;
  interactive: boolean;
  requiredFor?: string[];
}

export interface WorkshopHazardDef {
  id: string;
  title: string;
  severity: SafetyIncident['severity'];
  visualCue: string;
  prevention: string;
  triggeredByAssetIds: string[];
}

export interface WorkshopMissionStepDef {
  id: string;
  title: string;
  instruction: string;
  requiredAssetIds: string[];
  requiredPpe: string[];
  safetyFocus: string;
  tutorFeedback: string;
  evidencePrompt?: string;
  points: number;
}

export interface WorkshopInteractionDef {
  id: string;
  title: string;
  description: string;
  assetIds: string[];
  requiredPpe: string[];
  learnerAction: string;
  successCriteria: string;
  evidencePrompt: string;
  points: number;
  missionSteps?: WorkshopMissionStepDef[];
}

export interface WorkshopRealismPack {
  trade: TradeId;
  title: string;
  environmentSummary: string;
  realismGoal: string;
  palette: {
    floor: string;
    wall: string;
    accent: string;
    hazard: string;
  };
  requiredPpe: string[];
  assets: WorkshopAssetDef[];
  hazards: WorkshopHazardDef[];
  interactions: WorkshopInteractionDef[];
}

export type SoundProfileId =
  | 'ambient_workshop' | 'ambient_garage' | 'ambient_woodshop' | 'ambient_farm'
  | 'ambient_kitchen' | 'ambient_lab' | 'ambient_field' | 'ambient_outdoor'
  | 'tool_hammer' | 'tool_saw' | 'tool_drill' | 'tool_wrench'
  | 'tool_solder' | 'tool_sewing' | 'tool_welder' | 'tool_grinder'
  | 'step_footstep' | 'ui_click' | 'ui_success' | 'ui_error'
  | 'material_metal' | 'material_wood' | 'material_stone'
  | 'paint_spray' | 'water_flow' | 'spark_weld' | 'safety_alarm'
  | 'cough' | 'fire_crackle';

export type ParticleType =
  | 'dust' | 'sparks' | 'steam' | 'smoke' | 'water' | 'fire'
  | 'wood_chips' | 'metal_chips' | 'fabric_fiber' | 'soil';

export interface ParticleEvent {
  type: ParticleType;
  position: Vec3;
  intensity: number;
  duration: number;
}

export interface PlayerState {
  position: Vec3;
  rotation: Vec3;
  velocity: Vec3;
  isGrounded: boolean;
  isSprinting: boolean;
  equippedTool: ToolId | null;
  health: number;
  stamina: number;
}

export interface ScoreEvent {
  id: string;
  label: string;
  points: number;
  timestamp: number;
}

export interface TutorialStep {
  id: string;
  title: string;
  instruction: string;
  trigger: string;
  completed: boolean;
}

export interface AvatarConfig {
  id: string;
  color: string;
  icon: string;
  initials: string;
}

export interface LearnerProfile {
  name: string;
  avatar: AvatarConfig;
  trade: TradeId | null;
  level: number;
  xp: number;
  enrolledCourses: string[];
  completedCourses: string[];
  joinDate: string;
  safetyViolations: number;
  disciplinaryActions: DisciplinaryAction[];
}

export interface ScheduleEvent {
  id: string;
  title: string;
  type: 'class' | 'exam' | 'assignment' | 'feedback' | 'practical';
  trade: TradeId;
  startTime: string;
  endTime: string;
  location: string;
  description: string;
  completed: boolean;
}

export type ExamType = 'practical' | 'theory' | 'oral';
export type ExamStatus = 'upcoming' | 'available' | 'in_progress' | 'completed' | 'missed';

export interface Exam {
  id: string;
  title: string;
  trade: TradeId;
  type: ExamType;
  duration: number;
  passingScore: number;
  score?: number;
  status: ExamStatus;
  date: string;
  questions: ExamQuestion[];
}

export interface ExamQuestion {
  id: string;
  text: string;
  type: 'mcq' | 'essay' | 'practical';
  options?: string[];
  correctAnswer?: string;
  maxWords?: number;
  points: number;
}

export interface Message {
  id: string;
  from: string;
  fromType: 'learner' | 'ai' | 'tutor';
  avatar?: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  name: string;
  type: 'ai' | 'group' | 'peer' | 'tutor';
  avatar: string;
  lastMessage: string;
  lastTimestamp: string;
  unread: number;
  messages: Message[];
}

export interface SafetyIncident {
  id: string;
  type: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: number;
  trade: TradeId;
  resolved: boolean;
  penalty?: number;
}

export type LessonPackStatus = 'not_downloaded' | 'downloaded' | 'in_progress' | 'completed';
export type LessonStepKind = 'theory' | 'ppe_check' | 'tool_select' | 'inspection' | 'practical' | 'assessment';
export type PracticalActionStatus = 'locked' | 'available' | 'completed' | 'failed';

export interface LessonToolRequirement {
  id: string;
  name: string;
  category: 'ppe' | 'hand_tool' | 'power_tool' | 'measurement' | 'consumable' | 'fixture';
  required: boolean;
  safetyCritical?: boolean;
}

export interface LessonHazardRule {
  id: string;
  title: string;
  trigger: string;
  severity: SafetyIncident['severity'];
  prevention: string;
  penalty: number;
}

export interface LessonStep {
  id: string;
  title: string;
  kind: LessonStepKind;
  instruction: string;
  expectedAction: string;
  tutorTip: string;
  points: number;
  requiredTools?: string[];
  safetyRuleIds?: string[];
}

export interface LessonAssessmentRubric {
  id: string;
  criterion: string;
  maxPoints: number;
  masteryNote: string;
}

export interface LessonPack {
  id: string;
  title: string;
  trade: TradeId;
  level: 'foundation' | 'level_1' | 'level_2' | 'level_3';
  durationMinutes: number;
  offlineSizeMb: number;
  environment: string;
  summary: string;
  learningOutcomes: string[];
  tools: LessonToolRequirement[];
  hazards: LessonHazardRule[];
  steps: LessonStep[];
  rubric: LessonAssessmentRubric[];
}

export interface LessonProgress {
  lessonId: string;
  status: LessonPackStatus;
  downloadedAt?: string;
  startedAt?: string;
  completedAt?: string;
  currentStepId?: string;
  completedStepIds: string[];
  score: number;
  safetyDeductions: number;
  evidenceIds: string[];
}

export interface LearnerEvent {
  id: string;
  lessonId: string;
  trade: TradeId;
  type: 'lesson_downloaded' | 'lesson_started' | 'step_completed' | 'safety_triggered' | 'evidence_captured' | 'assessment_completed' | 'equipment_selected' | 'workshop_mission_completed';
  label: string;
  payload: Record<string, unknown>;
  createdAt: string;
  syncStatus: SyncQueueItem['status'];
}

export interface AssessmentEvidence {
  id: string;
  lessonId: string;
  trade: TradeId;
  title: string;
  summary: string;
  score: number;
  maxScore: number;
  safetyDeductions: number;
  capturedAt: string;
  rubricResults: Array<{ criterion: string; score: number; maxPoints: number; note: string }>;
}

export interface DisciplinaryAction {
  id: string;
  type: 'warning' | 'suspension' | 'expulsion';
  reason: string;
  date: string;
  status: 'active' | 'resolved';
}

export interface Notification {
  id: string;
  type: 'reminder' | 'alert' | 'success' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface SyncQueueItem {
  id: string;
  entity: 'learner' | 'message' | 'progress' | 'settings' | 'safety' | 'exam' | 'lesson' | 'event' | 'evidence';
  action: 'create' | 'update' | 'delete';
  payload: unknown;
  createdAt: string;
  attempts: number;
  status: 'queued' | 'syncing' | 'synced' | 'failed';
  error?: string;
}

export interface CollegeSettings {
  deviceMode: 'desktop' | 'tablet' | 'phone' | 'vr' | 'projector';
  graphicsQuality: 'ultra' | 'high' | 'medium' | 'low' | 'auto';
  masterVolume: number;
  sfxVolume: number;
  voiceVolume: number;
  musicEnabled: boolean;
  mouseSensitivity: number;
  invertY: boolean;
  textSize: 'small' | 'medium' | 'large';
  highContrast: boolean;
  reducedMotion: boolean;
  subtitles: boolean;
}

export interface PeerLearner {
  id: string;
  name: string;
  avatar: string;
  trade: TradeId;
  position: Vec3;
  isOnline: boolean;
}
