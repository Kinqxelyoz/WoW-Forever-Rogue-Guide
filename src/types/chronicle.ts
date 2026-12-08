export type CodexPageId = 'overview' | 'setup' | 'lore' | 'completionist';

export type InputDeviceMode = 'gamesir-nova-2-lite' | 'keyboard-mouse';

export type WpvpPosture = 'ambush-first' | 'counter-gank-ready';

export interface AddonAuditFixFlags {
  leatrixAutoQuestDisabled: boolean;
  attTooltipTrimmed: boolean;
  btwQuestsMapPinsHidden: boolean;
  chronicleMapLayersHidden: boolean;
  dialogueEnhancedHideDisabled: boolean;
  kaydeesPocketsV112Plus: boolean;
  dbmVpvemConflictCleared: boolean;
  enemyNameplatesAlwaysOnV: boolean;
}

export interface SetupProfileConfig {
  clientVersion: '1.60.1';
  pingMs: number;
  inputMode: InputDeviceMode;
  l4Mapping: string;
  r4Mapping: string;
  allowMouseoverMacros: false; // Locked false due to 1.60.1 analog bug
  addonPriority: {
    questie: boolean;      // Priority 1
    oneForAll: boolean;    // Priority 2
    rareScanner: boolean;  // Priority 3
  };
  rogueTuning: {
    nugEnergyEnabled: boolean;
    fiveSecondRuleDisabled: boolean;
    narcissusGamePadDisabled: boolean;
    spyForeverEnabled: boolean;
    spyForeverVersion: string;
    nameplateMaxDistance: number; // Must target 41
    spyScanWhileUnflagged?: boolean;
  };
  auditFixes: AddonAuditFixFlags;
  wpvpPosture: WpvpPosture;
}

export interface AddonRuleSpec {
  id: string;
  name: string;
  priorityRank?: 1 | 2 | 3;
  recommendedState: 'required-on' | 'strictly-off';
  versionNote: string;
  rationale: string;
  consoleOrSlashCheck: string;
}

export interface HardwareBindingRule {
  id: string;
  controlLabel: string;
  bindingTarget: string;
  rogueRole: string;
  bugSafetyNote: string;
}

export interface SafeMacroTemplate {
  id: string;
  title: string;
  purpose: string;
  command: string;
  isControllerSafe: true;
  forbiddenPatternNote: string;
}

export interface CompanionAddonSpec {
  id: string;
  name: string;
  category: 'Questing & Books' | 'Latency & Input' | 'Visuals & Camp';
  statusTag: 'Recommended' | 'Optional Niche';
  summary: string;
  synergyNote: string;
}

export interface ClientQuirkAdvisory {
  id: string;
  severity: 'critical' | 'warning';
  title: string;
  symptom: string;
  workaround: string;
}

export type AddonAuditStatus =
  | 'optimal'
  | 'fix-required'
  | 'conflict-watch'
  | 'intentionally-disabled';

export type AddonSuiteGroup =
  | 'Combat & DBM'
  | 'Questing & Completionist'
  | 'WPvP, Nameplates & Rogue'
  | 'Immersion, Audio & Photo'
  | 'Loot, Economy & QoL'
  | 'Diagnostics & Blizzard Base';

export interface AddonInventoryAuditItem {
  id: string;
  folderName: string;
  currentState: 'enabled' | 'disabled';
  suiteGroup: AddonSuiteGroup;
  auditStatus: AddonAuditStatus;
  recommendedAction: string;
  roleSummary: string;
  conflictOrPatchNote: string;
  slashCommand?: string;
}

export interface SetupChapterChecklistItem {
  id: string;
  label: string;
  detail: string;
  commandSnippet?: string;
  linkedAuditFlag?: keyof AddonAuditFixFlags;
}

export interface SetupGuideChapter {
  id: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  targetAudienceTag: string;
  estimatedSetupMinutes: number;
  overviewParagraphs: string[];
  criticalWarnings: string[];
  configurationSteps: SetupChapterChecklistItem[];
  consoleOrMacroBlock?: string;
}

export type LoreEraId = 'era-1' | 'era-2' | 'era-3' | 'era-4' | 'year-25-adp';

export interface LoreEraEntry {
  id: LoreEraId;
  eraLabel: string;
  timeframe: string;
  title: string;
  timeBubbleLocked: boolean;
  summary: string;
  keyEvents: string[];
  skyborneConnection?: string;
  rogueOrderConnection?: string;
}

export type QuestBracketId =
  | '1-5'
  | '6-10'
  | '11-15'
  | '16-20'
  | '21-30'
  | '31-40'
  | '41-50'
  | '51-59'
  | '60-endgame';

export type StepCategory =
  | 'story-loop'
  | 'camping-101'
  | 'library-book'
  | 'cooking-xp'
  | 'first-aid'
  | 'profession-stop'
  | 'missable'
  | 'breadcrumb'
  | 'wpvp-readiness';

export type WpvpThreatLevel = 'safe-sanctuary' | 'skirmish-risk' | 'contested-hotspot' | 'kill-on-sight';

export interface WpvpStepProtocol {
  threatLevel: WpvpThreatLevel;
  openerPriority: string;
  requiredConsumables: string[];
  escapePlan: string;
  spyAlertNote: string;
}

export interface QuestStep {
  id: string;
  bracketId: QuestBracketId;
  title: string;
  questLevel: number;
  minCharacterLevel: number;
  loopOrder: number;
  zoneName: string;
  zoneLoopTag: string;
  category: StepCategory;
  isMissable: boolean;
  missableWarning?: string;
  breadcrumbTarget?: string;
  coordinates?: string;
  objectives: string[];
  rewardsAndSynergy: string;
  wpvpProtocol: WpvpStepProtocol;
}

export interface QuestBracket {
  id: QuestBracketId;
  levelRangeLabel: string;
  spoilerProtected: boolean;
  lockedCodeName: string;
  unlockedZoneTitle: string;
  loopOverview: string;
  steps: QuestStep[];
}

export type VaultCategory =
  | 'library-books'
  | 'first-aid-kit'
  | 'camping-synergy'
  | 'cooking-xp'
  | 'wpvp-rogue-gear';

export interface VaultWatchItem {
  id: string;
  title: string;
  category: VaultCategory;
  targetBracketId: QuestBracketId;
  linkedStepId: string;
  effectSummary: string;
  acquisitionNote: string;
  missable: boolean;
}

export interface ChronicleProgressState {
  schemaVersion: number;
  updatedAtIso: string;
  setupProfile: SetupProfileConfig;
  completedStepIds: string[];
  unlockedBracketIds: QuestBracketId[];
  acquiredVaultIds: string[];
  completedSetupStepIds: string[];
}

export interface EnvironmentReadinessReport {
  spellQueueWindowMs: number;
  readinessScore: number;
  statusLabel: 'WPvP & Lore Optimal' | 'Functional (Tune Warnings)' | 'Vulnerable in WPvP';
  warnings: string[];
  activeBindingSummary: string;
  auditedAddonCount: number;
  resolvedFixesCount: number;
  totalFixFlagsCount: number;
}

export interface BracketProgressPoint {
  bracketId: QuestBracketId;
  label: string;
  completedCount: number;
  totalCount: number;
  percent: number;
  isUnlocked: boolean;
}

export interface AdaptedWpvpCallout {
  controllerAdvisory: string;
  latencyAdvisory: string;
  spyAdvisory: string;
  energyAdvisory: string;
  addonHygieneAdvisory: string;
}

export interface SetupCodexChapterStatus {
  chapterId: string;
  chapterNumber: number;
  title: string;
  targetAudienceTag: string;
  completedSteps: number;
  totalSteps: number;
  isComplete: boolean;
}

export interface SetupCodexSummary {
  completedSteps: number;
  totalSteps: number;
  percent: number;
  completedChapters: number;
  totalChapters: number;
  chapters: SetupCodexChapterStatus[];
}

export interface BracketPreflightReport {
  bracketId: QuestBracketId;
  requiredChapters: SetupCodexChapterStatus[];
  completedSteps: number;
  totalSteps: number;
  percent: number;
  status: 'ready' | 'caution' | 'action-required';
  headline: string;
  pendingCriticalChapters: number[];
}

export type SetupGateSeverity = 'blocker' | 'warning' | 'ready';

export interface StepSetupGate {
  id: string;
  severity: SetupGateSeverity;
  category: 'missable-autoquest' | 'wpvp-blindspot' | 'controller-input' | 'camp-craft';
  title: string;
  detail: string;
  targetChapterNumber: number;
  linkedAuditFlag?: keyof AddonAuditFixFlags;
}

export interface StepAddonTrackerStatus {
  id: string;
  label: string;
  status: 'optimal' | 'caution' | 'offline';
  detail: string;
  targetChapterNumber: number;
}

export interface StepSetupContextReport {
  gates: StepSetupGate[];
  blockerCount: number;
  warningCount: number;
  activeTrackers: StepAddonTrackerStatus[];
  overallStatus: SetupGateSeverity;
}

export interface SurvivalBuffTrackItem {
  id: string;
  label: string;
  tierLabel: string;
  detail: string;
  isUnlocked: boolean;
  isApex: boolean;
  targetBracketId: QuestBracketId;
}

export interface FirstAidCurativeMatrix {
  healingPotionsUnlocked: number;
  healingPotionsMax: 6;
  antiVenomsUnlocked: number;
  antiVenomsMax: 4;
  poulticesUnlocked: number;
  poulticesMax: 4;
  tourniquetsUnlocked: number;
  tourniquetsMax: 3;
  campStaminaKitUnlocked: boolean;
}

export interface SurvivalAndBuffStackReport {
  items: SurvivalBuffTrackItem[];
  firstAidMatrix: FirstAidCurativeMatrix;
  unlockedCount: number;
  totalCount: number;
  percent: number;
}

export interface ZoneVsSetupRiskReport {
  riskLevel: 'low' | 'elevated' | 'critical';
  headline: string;
  summary: string;
  targetChapterNumber: number | null;
  targetBracketId: QuestBracketId | null;
  activeGates: StepSetupGate[];
}

export interface CombinedCodexReadinessReport {
  environmentScore: number;
  setupCodexPercent: number;
  chroniclePercent: number;
  vaultPercent: number;
  combinedScore: number;
  verdictLabel: 'Apex Ready' | 'Field Ready' | 'Prep Required';
  completedSetupSteps: number;
  totalSetupSteps: number;
  completedQuestSteps: number;
  totalQuestSteps: number;
  acquiredVaultCount: number;
  totalVaultCount: number;
  unlockedBracketsCount: number;
  totalBracketsCount: number;
}