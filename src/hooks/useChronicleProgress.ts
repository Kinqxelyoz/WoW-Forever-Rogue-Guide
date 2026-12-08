import { useCallback, useEffect, useState } from 'react';
import { SETUP_GUIDE_CHAPTERS } from '../data/addonCodexData';
import { QUEST_BRACKETS } from '../data/questPathData';
import { DEFAULT_SETUP_PROFILE } from '../data/setupData';
import {
  AddonAuditFixFlags,
  ChronicleProgressState,
  QuestBracketId,
  SetupProfileConfig,
} from '../types/chronicle';

const STORAGE_KEY = 'kinqxelyoz_skyborne_codex_v1_60_1';
const SCHEMA_VERSION = 2;

const STEP_TO_AUDIT_FLAG = new Map<string, keyof AddonAuditFixFlags>();
const AUDIT_FLAG_TO_STEPS = new Map<keyof AddonAuditFixFlags, string[]>();

for (const chapter of SETUP_GUIDE_CHAPTERS) {
  for (const step of chapter.configurationSteps) {
    if (step.linkedAuditFlag) {
      STEP_TO_AUDIT_FLAG.set(step.id, step.linkedAuditFlag);
      const list = AUDIT_FLAG_TO_STEPS.get(step.linkedAuditFlag) ?? [];
      list.push(step.id);
      AUDIT_FLAG_TO_STEPS.set(step.linkedAuditFlag, list);
    }
  }
}

function createInitialState(): ChronicleProgressState {
  return {
    schemaVersion: SCHEMA_VERSION,
    updatedAtIso: new Date().toISOString(),
    setupProfile: DEFAULT_SETUP_PROFILE,
    completedStepIds: [],
    unlockedBracketIds: ['1-5'],
    acquiredVaultIds: [],
    completedSetupStepIds: [],
  };
}

function clampPing(pingMs: number | undefined, fallback: number): number {
  if (typeof pingMs !== 'number' || !Number.isFinite(pingMs)) return fallback;
  return Math.max(20, Math.min(600, Math.round(pingMs)));
}

function clampNameplateDistance(dist: number | undefined, fallback: number): number {
  if (typeof dist !== 'number' || !Number.isFinite(dist)) return fallback;
  return Math.max(10, Math.min(60, Math.round(dist)));
}

function mergeSetupProfile(
  base: SetupProfileConfig,
  incoming?: Partial<SetupProfileConfig>
): SetupProfileConfig {
  const mergedPing = clampPing(incoming?.pingMs, base.pingMs);
  const mergedDist = clampNameplateDistance(
    incoming?.rogueTuning?.nameplateMaxDistance,
    base.rogueTuning.nameplateMaxDistance
  );

  return {
    ...base,
    ...(incoming ?? {}),
    pingMs: mergedPing,
    addonPriority: {
      ...base.addonPriority,
      ...(incoming?.addonPriority ?? {}),
    },
    rogueTuning: {
      ...base.rogueTuning,
      ...(incoming?.rogueTuning ?? {}),
      nameplateMaxDistance: mergedDist,
      spyScanWhileUnflagged:
        incoming?.rogueTuning?.spyScanWhileUnflagged ?? base.rogueTuning.spyScanWhileUnflagged ?? false,
    },
    auditFixes: {
      ...base.auditFixes,
      ...(incoming?.auditFixes ?? {}),
    },
    allowMouseoverMacros: false,
    clientVersion: '1.60.1',
  };
}

function sanitizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(new Set(value.filter((item): item is string => typeof item === 'string')));
}

function syncStepsForFlagChange(
  currentStepIds: string[],
  flag: keyof AddonAuditFixFlags,
  isVerified: boolean
): string[] {
  const linkedSteps = AUDIT_FLAG_TO_STEPS.get(flag) ?? [];
  if (linkedSteps.length === 0) return currentStepIds;

  if (isVerified) {
    return Array.from(new Set([...currentStepIds, ...linkedSteps]));
  }
  const linkedSet = new Set(linkedSteps);
  return currentStepIds.filter((id) => !linkedSet.has(id));
}

function loadPersistedState(): ChronicleProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<ChronicleProgressState>;
    if (!parsed || typeof parsed !== 'object') return createInitialState();

    const base = createInitialState();
    const validBracketIds = new Set<QuestBracketId>(QUEST_BRACKETS.map((b) => b.id));
    const parsedBrackets = sanitizeStringArray(parsed.unlockedBracketIds).filter(
      (id): id is QuestBracketId => validBracketIds.has(id as QuestBracketId)
    );

    return {
      schemaVersion: SCHEMA_VERSION,
      updatedAtIso: typeof parsed.updatedAtIso === 'string' ? parsed.updatedAtIso : base.updatedAtIso,
      setupProfile: mergeSetupProfile(base.setupProfile, parsed.setupProfile),
      completedStepIds: sanitizeStringArray(parsed.completedStepIds),
      unlockedBracketIds: Array.from(new Set<QuestBracketId>(['1-5', ...parsedBrackets])),
      acquiredVaultIds: sanitizeStringArray(parsed.acquiredVaultIds),
      completedSetupStepIds: sanitizeStringArray(parsed.completedSetupStepIds),
    };
  } catch {
    return createInitialState();
  }
}

export function useChronicleProgress() {
  const [state, setState] = useState<ChronicleProgressState>(() => loadPersistedState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const updateSetupProfile = useCallback(
    (updater: (prev: SetupProfileConfig) => SetupProfileConfig) => {
      setState((prev) => {
        const nextProfile = mergeSetupProfile(DEFAULT_SETUP_PROFILE, updater(prev.setupProfile));
        let nextSetupSteps = prev.completedSetupStepIds;

        (Object.keys(nextProfile.auditFixes) as Array<keyof AddonAuditFixFlags>).forEach((flag) => {
          const prevVal = prev.setupProfile.auditFixes[flag];
          const nextVal = nextProfile.auditFixes[flag];
          if (prevVal !== nextVal) {
            nextSetupSteps = syncStepsForFlagChange(nextSetupSteps, flag, nextVal);
          }
        });

        return {
          ...prev,
          updatedAtIso: new Date().toISOString(),
          setupProfile: nextProfile,
          completedSetupStepIds: nextSetupSteps,
        };
      });
    },
    []
  );

  const toggleAuditFix = useCallback((flag: keyof AddonAuditFixFlags) => {
    setState((prev) => {
      const nextValue = !prev.setupProfile.auditFixes[flag];
      const completedSetupStepIds = syncStepsForFlagChange(
        prev.completedSetupStepIds,
        flag,
        nextValue
      );

      return {
        ...prev,
        updatedAtIso: new Date().toISOString(),
        setupProfile: {
          ...prev.setupProfile,
          auditFixes: {
            ...prev.setupProfile.auditFixes,
            [flag]: nextValue,
          },
        },
        completedSetupStepIds,
      };
    });
  }, []);

  const verifyAllAuditFixes = useCallback(() => {
    setState((prev) => {
      const allLinkedStepIds = Array.from(STEP_TO_AUDIT_FLAG.keys());
      return {
        ...prev,
        updatedAtIso: new Date().toISOString(),
        setupProfile: {
          ...prev.setupProfile,
          auditFixes: {
            leatrixAutoQuestDisabled: true,
            attTooltipTrimmed: true,
            btwQuestsMapPinsHidden: true,
            chronicleMapLayersHidden: true,
            dialogueEnhancedHideDisabled: true,
            kaydeesPocketsV112Plus: true,
            dbmVpvemConflictCleared: true,
            enemyNameplatesAlwaysOnV: true,
          },
        },
        completedSetupStepIds: Array.from(
          new Set([...prev.completedSetupStepIds, ...allLinkedStepIds])
        ),
      };
    });
  }, []);

  const toggleSetupStepCompleted = useCallback((setupStepId: string) => {
    setState((prev) => {
      const exists = prev.completedSetupStepIds.includes(setupStepId);
      const completedSetupStepIds = exists
        ? prev.completedSetupStepIds.filter((id) => id !== setupStepId)
        : [...prev.completedSetupStepIds, setupStepId];

      const linkedFlag = STEP_TO_AUDIT_FLAG.get(setupStepId);
      if (!linkedFlag) {
        return {
          ...prev,
          updatedAtIso: new Date().toISOString(),
          completedSetupStepIds,
        };
      }

      const siblingStepIds = AUDIT_FLAG_TO_STEPS.get(linkedFlag) ?? [];
      const anySiblingCompleted = siblingStepIds.some((id) => completedSetupStepIds.includes(id));

      return {
        ...prev,
        updatedAtIso: new Date().toISOString(),
        completedSetupStepIds,
        setupProfile: {
          ...prev.setupProfile,
          auditFixes: {
            ...prev.setupProfile.auditFixes,
            [linkedFlag]: anySiblingCompleted,
          },
        },
      };
    });
  }, []);

  const toggleStepCompleted = useCallback((stepId: string) => {
    setState((prev) => {
      const exists = prev.completedStepIds.includes(stepId);
      const completedStepIds = exists
        ? prev.completedStepIds.filter((id) => id !== stepId)
        : [...prev.completedStepIds, stepId];
      return { ...prev, updatedAtIso: new Date().toISOString(), completedStepIds };
    });
  }, []);

  const unlockBracket = useCallback((bracketId: QuestBracketId) => {
    setState((prev) => {
      if (prev.unlockedBracketIds.includes(bracketId)) return prev;
      return {
        ...prev,
        updatedAtIso: new Date().toISOString(),
        unlockedBracketIds: [...prev.unlockedBracketIds, bracketId],
      };
    });
  }, []);

  const lockBracket = useCallback((bracketId: QuestBracketId) => {
    if (bracketId === '1-5') return;
    setState((prev) => ({
      ...prev,
      updatedAtIso: new Date().toISOString(),
      unlockedBracketIds: prev.unlockedBracketIds.filter((id) => id !== bracketId),
    }));
  }, []);

  const toggleVaultAcquired = useCallback((vaultId: string) => {
    setState((prev) => {
      const exists = prev.acquiredVaultIds.includes(vaultId);
      const acquiredVaultIds = exists
        ? prev.acquiredVaultIds.filter((id) => id !== vaultId)
        : [...prev.acquiredVaultIds, vaultId];
      return { ...prev, updatedAtIso: new Date().toISOString(), acquiredVaultIds };
    });
  }, []);

  const exportChronicleJson = useCallback((): string => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importChronicleJson = useCallback((rawJson: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<ChronicleProgressState>;
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.completedStepIds)) {
        return {
          ok: false,
          message: 'Invalid Codex JSON structure: missing completedStepIds array.',
        };
      }

      const validStepIds = new Set(QUEST_BRACKETS.flatMap((b) => b.steps.map((s) => s.id)));
      const validBracketIds = new Set<QuestBracketId>(QUEST_BRACKETS.map((b) => b.id));
      const filteredSteps = sanitizeStringArray(parsed.completedStepIds).filter((id) =>
        validStepIds.has(id)
      );
      const filteredBrackets = sanitizeStringArray(parsed.unlockedBracketIds).filter(
        (id): id is QuestBracketId => validBracketIds.has(id as QuestBracketId)
      );
      const base = createInitialState();

      setState({
        schemaVersion: SCHEMA_VERSION,
        updatedAtIso: new Date().toISOString(),
        setupProfile: mergeSetupProfile(base.setupProfile, parsed.setupProfile),
        completedStepIds: filteredSteps,
        unlockedBracketIds: Array.from(new Set<QuestBracketId>(['1-5', ...filteredBrackets])),
        acquiredVaultIds: sanitizeStringArray(parsed.acquiredVaultIds),
        completedSetupStepIds: sanitizeStringArray(parsed.completedSetupStepIds),
      });

      return {
        ok: true,
        message: `Imported ${filteredSteps.length} completed steps and full 65-addon SetupProfileConfig.`,
      };
    } catch {
      return { ok: false, message: 'Malformed JSON file. Please paste a valid Codex backup.' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setState(createInitialState());
  }, []);

  return {
    state,
    updateSetupProfile,
    toggleAuditFix,
    verifyAllAuditFixes,
    toggleSetupStepCompleted,
    toggleStepCompleted,
    unlockBracket,
    lockBracket,
    toggleVaultAcquired,
    exportChronicleJson,
    importChronicleJson,
    resetProgress,
  };
}