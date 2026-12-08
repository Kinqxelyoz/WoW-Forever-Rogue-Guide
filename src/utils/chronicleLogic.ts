import { SETUP_GUIDE_CHAPTERS, USER_ADDON_INVENTORY } from '../data/addonCodexData';
import { QUEST_BRACKETS } from '../data/questPathData';
import { VAULT_WATCH_ITEMS } from '../data/vaultData';
import {
  AdaptedWpvpCallout,
  BracketPreflightReport,
  BracketProgressPoint,
  ChronicleProgressState,
  CombinedCodexReadinessReport,
  EnvironmentReadinessReport,
  FirstAidCurativeMatrix,
  QuestBracket,
  QuestBracketId,
  QuestStep,
  SetupCodexChapterStatus,
  SetupCodexSummary,
  SetupProfileConfig,
  StepAddonTrackerStatus,
  StepSetupContextReport,
  StepSetupGate,
  SurvivalAndBuffStackReport,
  SurvivalBuffTrackItem,
  VaultWatchItem,
  ZoneVsSetupRiskReport,
} from '../types/chronicle';

const BRACKET_REQUIRED_CHAPTERS: Record<QuestBracketId, number[]> = {
  '1-5': [1, 2, 3, 5, 8, 9],
  '6-10': [1, 2, 3, 5, 6, 9, 10],
  '11-15': [1, 5, 6, 7, 8, 9, 10],
  '16-20': [2, 3, 6, 7, 8, 10, 11],
  '21-30': [1, 3, 4, 5, 6, 7, 9, 10],
  '31-40': [1, 2, 3, 6, 7, 9, 10, 12],
  '41-50': [1, 3, 5, 6, 7, 9, 10],
  '51-59': [1, 3, 4, 6, 7, 10, 11],
  '60-endgame': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
};

export function calculateSpellQueueWindow(pingMs: number): number {
  const safePing = Number.isFinite(pingMs) ? Math.max(20, Math.min(600, Math.round(pingMs))) : 150;
  return safePing + 100;
}

export function sortStepsCompletionistOrder(steps: QuestStep[]): QuestStep[] {
  return [...steps].sort((a, b) => {
    if (a.questLevel !== b.questLevel) return a.questLevel - b.questLevel;
    if (a.minCharacterLevel !== b.minCharacterLevel) return a.minCharacterLevel - b.minCharacterLevel;
    return a.loopOrder - b.loopOrder;
  });
}

export function getSafeBracketHeading(bracket: QuestBracket, unlockedIds: string[]): string {
  if (!bracket.spoilerProtected || unlockedIds.includes(bracket.id)) {
    return `${bracket.levelRangeLabel} — ${bracket.unlockedZoneTitle}`;
  }
  return bracket.lockedCodeName;
}

export function evaluateEnvironmentReadiness(config: SetupProfileConfig): EnvironmentReadinessReport {
  const spellQueueWindowMs = calculateSpellQueueWindow(config.pingMs);
  const warnings: string[] = [];
  let score = 100;

  if (!config.addonPriority.questie) {
    score -= 15;
    warnings.push('Questie (Priority #1) is disabled—lowest-level zone loop pins will be hidden.');
  }
  if (!config.addonPriority.oneForAll) {
    score -= 10;
    warnings.push('OneForAll (Priority #2) is disabled—Library Books & Camping recipe tracking reduced.');
  }
  if (!config.addonPriority.rareScanner) {
    score -= 5;
    warnings.push('RareScanner (Priority #3) is disabled—rare spawn alerts muted.');
  }
  if (!config.rogueTuning.spyForeverEnabled) {
    score -= 20;
    warnings.push('Spy Forever v1.3.8-forever28+ is OFF—extreme WPvP ambush vulnerability!');
  } else if (config.rogueTuning.spyScanWhileUnflagged === false) {
    score -= 5;
    warnings.push(
      'Spy Forever: Uncheck "Disable Spy when not flagged for PvP" (/spy debug) so scouts alert you before PvP flagging.'
    );
  }
  if (config.rogueTuning.nameplateMaxDistance < 41) {
    score -= 12;
    warnings.push(
      `nameplateMaxDistance / nameplatePlayerMaxDistance is ${config.rogueTuning.nameplateMaxDistance}yd—raise to 41yd for Spy Forever combat-log bypass.`
    );
  }
  if (!config.rogueTuning.nugEnergyEnabled) {
    score -= 8;
    warnings.push('NugEnergy is disabled—Rogue 20-energy tick pooling precision degraded.');
  }
  if (!config.rogueTuning.fiveSecondRuleDisabled) {
    score -= 8;
    warnings.push('FiveSecondRule must be DISABLED on Rogue (use NugEnergy instead).');
  }
  if (config.inputMode === 'gamesir-nova-2-lite' && !config.rogueTuning.narcissusGamePadDisabled) {
    score -= 12;
    warnings.push('Narcissus_GamePad must stay DISABLED to prevent GameSir Nova 2 Lite input conflicts.');
  }

  const fixEntries = Object.values(config.auditFixes);
  const resolvedFixesCount = fixEntries.filter(Boolean).length;
  const totalFixFlagsCount = fixEntries.length;

  if (!config.auditFixes.leatrixAutoQuestDisabled) {
    score -= 4;
    warnings.push('Leatrix_Plus: Confirm Automate Quests is OFF so DialogueUI/Spoken and Rare Book choices are not auto-skipped.');
  }
  if (!config.auditFixes.attTooltipTrimmed) {
    score -= 3;
    warnings.push('AllTheThings: Trim duplicate quest tooltips and hide MiniList during WPvP.');
  }
  if (!config.auditFixes.btwQuestsMapPinsHidden) {
    score -= 2;
    warnings.push('BtWQuests: Disable map exclamation pins so Questie stays clean.');
  }
  if (!config.auditFixes.chronicleMapLayersHidden) {
    score -= 2;
    warnings.push('ForeverChronicle: Keep map discovery layers hidden so GatherLite/TomTom pins do not collide.');
  }
  if (!config.auditFixes.dialogueEnhancedHideDisabled) {
    score -= 3;
    warnings.push('DialogueUI: Turn off Enhanced Hide UI to prevent UI.TopLevelParentShown taint.');
  }
  if (!config.auditFixes.kaydeesPocketsV112Plus) {
    score -= 4;
    warnings.push('KaydeesPockets: Verify v1.1.2+ (latest v1.1.7-R) is installed to eliminate combat tooltip blocks.');
  }
  if (!config.auditFixes.dbmVpvemConflictCleared) {
    score -= 2;
    warnings.push('DBM-VPVEM: Confirm standalone deprecated folder is not duplicating DBM-SoundEventsPack.');
  }
  if (!config.auditFixes.enemyNameplatesAlwaysOnV) {
    score -= 10;
    warnings.push('Enemy Nameplates (V) must remain ON so Spy Forever and KaydeesPockets operate.');
  }

  const clampedScore = Math.max(0, Math.min(100, score));
  const statusLabel: EnvironmentReadinessReport['statusLabel'] =
    clampedScore >= 90
      ? 'WPvP & Lore Optimal'
      : clampedScore >= 68
        ? 'Functional (Tune Warnings)'
        : 'Vulnerable in WPvP';

  const activeBindingSummary =
    config.inputMode === 'gamesir-nova-2-lite'
      ? `GameSir Nova 2 Lite (L4: ${config.l4Mapping} | R4: ${config.r4Mapping} | Zero [@mouseover])`
      : 'Keyboard & Mouse (Target/Focus macros active; [@mouseover] disabled for 1.60.1 parity)';

  return {
    spellQueueWindowMs,
    readinessScore: clampedScore,
    statusLabel,
    warnings,
    activeBindingSummary,
    auditedAddonCount: USER_ADDON_INVENTORY.length,
    resolvedFixesCount,
    totalFixFlagsCount,
  };
}

export function getSetupCodexSummary(completedSetupStepIds: string[]): SetupCodexSummary {
  const completedSet = new Set(completedSetupStepIds);
  const chapters: SetupCodexChapterStatus[] = SETUP_GUIDE_CHAPTERS.map((chap) => {
    const totalSteps = chap.configurationSteps.length;
    const completedSteps = chap.configurationSteps.filter((s) => completedSet.has(s.id)).length;
    return {
      chapterId: chap.id,
      chapterNumber: chap.chapterNumber,
      title: chap.title,
      targetAudienceTag: chap.targetAudienceTag,
      completedSteps,
      totalSteps,
      isComplete: totalSteps > 0 && completedSteps === totalSteps,
    };
  });

  const totalSteps = chapters.reduce((sum, ch) => sum + ch.totalSteps, 0);
  const completedSteps = chapters.reduce((sum, ch) => sum + ch.completedSteps, 0);
  const percent = totalSteps === 0 ? 0 : Math.round((completedSteps / totalSteps) * 100);
  const completedChapters = chapters.filter((ch) => ch.isComplete).length;

  return {
    completedSteps,
    totalSteps,
    percent,
    completedChapters,
    totalChapters: chapters.length,
    chapters,
  };
}

export function evaluateBracketSetupPreflight(
  bracketId: QuestBracketId,
  state: ChronicleProgressState
): BracketPreflightReport {
  const codexSummary = getSetupCodexSummary(state.completedSetupStepIds);
  const requiredNums = BRACKET_REQUIRED_CHAPTERS[bracketId] ?? [1, 2, 3, 5, 6, 9];
  const requiredChapters = codexSummary.chapters.filter((ch) =>
    requiredNums.includes(ch.chapterNumber)
  );

  const totalSteps = requiredChapters.reduce((sum, ch) => sum + ch.totalSteps, 0);
  const completedSteps = requiredChapters.reduce((sum, ch) => sum + ch.completedSteps, 0);
  const percent = totalSteps === 0 ? 100 : Math.round((completedSteps / totalSteps) * 100);
  const pendingCriticalChapters = requiredChapters
    .filter((ch) => !ch.isComplete)
    .map((ch) => ch.chapterNumber);

  const { setupProfile } = state;
  const isContestedBracket = bracketId !== '1-5';
  const hasWpvpBlocker =
    isContestedBracket &&
    (!setupProfile.rogueTuning.spyForeverEnabled ||
      !setupProfile.auditFixes.enemyNameplatesAlwaysOnV ||
      setupProfile.rogueTuning.nameplateMaxDistance < 41);

  const hasAutoQuestHazard = !setupProfile.auditFixes.leatrixAutoQuestDisabled;

  let status: BracketPreflightReport['status'] = 'ready';
  let headline = `All ${requiredChapters.length} linked Setup Codex chapters verified for this bracket.`;

  if (hasWpvpBlocker) {
    status = 'action-required';
    headline = 'WPvP Blindspot: Resolve Spy Forever 41yd / Enemy Nameplates (Ch. 6) before pushing this bracket.';
  } else if (hasAutoQuestHazard || pendingCriticalChapters.length > 0) {
    status = 'caution';
    headline =
      pendingCriticalChapters.length > 0
        ? `${pendingCriticalChapters.length} linked Setup chapter(s) pending (${pendingCriticalChapters.map((n) => `Ch.${n}`).join(', ')})`
        : 'Confirm Leatrix_Plus Automate Quests OFF (Ch. 9) to guard missable rewards.';
  }

  return {
    bracketId,
    requiredChapters,
    completedSteps,
    totalSteps,
    percent,
    status,
    headline,
    pendingCriticalChapters,
  };
}

export function evaluateStepSetupContext(
  step: QuestStep,
  state: ChronicleProgressState
): StepSetupContextReport {
  const { setupProfile, completedSetupStepIds } = state;
  const completedSet = new Set(completedSetupStepIds);
  const gates: StepSetupGate[] = [];

  // 1. Missable & Lore Choice Gate (Leatrix Auto-Quest + DialogueUI/Spoken)
  if (step.isMissable || step.category === 'library-book' || step.category === 'missable') {
    if (!setupProfile.auditFixes.leatrixAutoQuestDisabled) {
      gates.push({
        id: `${step.id}-gate-autoquest`,
        severity: 'blocker',
        category: 'missable-autoquest',
        title: 'Missable Auto-Quest Hazard (Leatrix_Plus)',
        detail:
          'Automate Quests is not confirmed OFF. Disable it in /ltp so DialogueUI + Spoken play cleanly and Rare Book / missable choices (e.g., Northshire Hammer) are never auto-accepted.',
        targetChapterNumber: 9,
        linkedAuditFlag: 'leatrixAutoQuestDisabled',
      });
    } else if (step.category === 'library-book' && !completedSet.has('c8-spoken-bridge')) {
      gates.push({
        id: `${step.id}-gate-spoken`,
        severity: 'warning',
        category: 'missable-autoquest',
        title: 'Spoken Book Bridge Pending (Ch. 8)',
        detail:
          'Verify "Stop When Window Closes" in Spoken & teal Questie markers in ForeverQuestTint (/fqt) for Library Books.',
        targetChapterNumber: 8,
      });
    }
  }

  // 2. WPvP Blindspot Gate (Spy Forever + Nameplates + NugEnergy + KaydeesPockets)
  const isHostileRisk = step.wpvpProtocol.threatLevel !== 'safe-sanctuary';
  if (isHostileRisk) {
    if (
      !setupProfile.rogueTuning.spyForeverEnabled ||
      !setupProfile.auditFixes.enemyNameplatesAlwaysOnV ||
      setupProfile.rogueTuning.nameplateMaxDistance < 41
    ) {
      gates.push({
        id: `${step.id}-gate-spy-41`,
        severity: 'blocker',
        category: 'wpvp-blindspot',
        title: 'WPvP Radar Blindspot (Spy Forever / 41yd Plates)',
        detail:
          'Enemy Nameplates (V) must stay ON and both nameplateMaxDistance & nameplatePlayerMaxDistance must be 41yd for Spy Forever combat-log bypass.',
        targetChapterNumber: 6,
        linkedAuditFlag: 'enemyNameplatesAlwaysOnV',
      });
    } else if (
      setupProfile.rogueTuning.spyScanWhileUnflagged === false ||
      !completedSet.has('c6-spy')
    ) {
      gates.push({
        id: `${step.id}-gate-spy-unflagged`,
        severity: 'warning',
        category: 'wpvp-blindspot',
        title: 'Unflagged Spy Scan Disabled by Default',
        detail: `Uncheck "Disable Spy when not flagged for PvP" (/spy debug) before entering ${step.zoneName} so Horde scouts trigger early alerts.`,
        targetChapterNumber: 6,
      });
    }

    if (!setupProfile.rogueTuning.nugEnergyEnabled || !setupProfile.rogueTuning.fiveSecondRuleDisabled) {
      gates.push({
        id: `${step.id}-gate-energy`,
        severity: 'warning',
        category: 'wpvp-blindspot',
        title: 'Rogue Energy Tracker Misaligned',
        detail:
          'Enable NugEnergy and keep FiveSecondRule strictly OFF for accurate 20-energy tick pooling before WPvP openers.',
        targetChapterNumber: 6,
      });
    }

    if (
      (step.wpvpProtocol.threatLevel === 'contested-hotspot' ||
        step.wpvpProtocol.threatLevel === 'kill-on-sight') &&
      !setupProfile.auditFixes.kaydeesPocketsV112Plus
    ) {
      gates.push({
        id: `${step.id}-gate-kp`,
        severity: 'warning',
        category: 'wpvp-blindspot',
        title: 'KaydeesPockets Combat Tooltip Check (Ch. 7)',
        detail:
          'Confirm KaydeesPockets v1.1.2+ (latest v1.1.7-R) so humanoid Pickpocket -> Cheap Shot transitions never block tooltips in WPvP.',
        targetChapterNumber: 7,
        linkedAuditFlag: 'kaydeesPocketsV112Plus',
      });
    }
  } else if (!completedSet.has('c1-sqw') || !completedSet.has('c3-sap')) {
    gates.push({
      id: `${step.id}-gate-sanctuary-prep`,
      severity: 'warning',
      category: 'wpvp-blindspot',
      title: 'Sanctuary Pre-Flight Incomplete (Ch. 1 / Ch. 3)',
      detail:
        'Apply SpellQueueWindow = pingMs + 100 and import spammable !Stealth / Focus macros before leaving starter sanctuary.',
      targetChapterNumber: !completedSet.has('c1-sqw') ? 1 : 3,
    });
  }

  // 3. GameSir Nova 2 Lite Controller & Taint Gate
  if (setupProfile.inputMode === 'gamesir-nova-2-lite') {
    if (!setupProfile.rogueTuning.narcissusGamePadDisabled) {
      gates.push({
        id: `${step.id}-gate-narcissus-gp`,
        severity: 'blocker',
        category: 'controller-input',
        title: 'Narcissus_GamePad Conflict Active',
        detail:
          'Disable Narcissus_GamePad immediately to prevent Client 1.60.1 Build 71309 gamepad taint and Error #141.',
        targetChapterNumber: 2,
      });
    } else if (!setupProfile.auditFixes.dialogueEnhancedHideDisabled || !completedSet.has('c2-l4-r4')) {
      gates.push({
        id: `${step.id}-gate-gamepad-hygiene`,
        severity: 'warning',
        category: 'controller-input',
        title: 'Gamepad L4/R4 & DialogueUI Check (Ch. 2)',
        detail:
          'Confirm L4/R4 hardware D-Pad mapping and disable DialogueUI Enhanced Hide UI to avoid UI.TopLevelParentShown taint.',
        targetChapterNumber: 2,
        linkedAuditFlag: 'dialogueEnhancedHideDisabled',
      });
    }
  }

  // 4. Camping / Cooking / First Aid Supply Lock Gate
  if (
    step.category === 'cooking-xp' ||
    step.category === 'first-aid' ||
    step.category === 'camping-101' ||
    step.category === 'profession-stop'
  ) {
    if (!completedSet.has('c9-triage-lock') || !completedSet.has('c10-fish')) {
      gates.push({
        id: `${step.id}-gate-camp-supply`,
        severity: 'warning',
        category: 'camp-craft',
        title: 'LootTriage Lock / ForeverFishing Check (Ch. 9–10)',
        detail:
          'Alt+Left-Click lock your +5% XP rations, 6 First Aid Potions, Anti-Venoms, Poultices, and Tourniquets in LootTriage; enable ForeverFishing Gamepad Mode for Fish Bowl.',
        targetChapterNumber: !completedSet.has('c9-triage-lock') ? 9 : 10,
      });
    }
  }

  // Active AddOn Trackers for this specific step
  const activeTrackers: StepAddonTrackerStatus[] = [
    {
      id: 'trk-questie',
      label: 'Questie #1',
      status: !setupProfile.addonPriority.questie
        ? 'offline'
        : setupProfile.auditFixes.btwQuestsMapPinsHidden &&
            setupProfile.auditFixes.chronicleMapLayersHidden
          ? 'optimal'
          : 'caution',
      detail: !setupProfile.addonPriority.questie
        ? 'Disabled'
        : setupProfile.auditFixes.btwQuestsMapPinsHidden &&
            setupProfile.auditFixes.chronicleMapLayersHidden
          ? 'Clean Map Pins'
          : 'Hide BtW/Chronicle Pins',
      targetChapterNumber: 5,
    },
    {
      id: 'trk-oneforall',
      label: 'OneForAll #2',
      status: setupProfile.addonPriority.oneForAll ? 'optimal' : 'offline',
      detail: setupProfile.addonPriority.oneForAll ? 'Books/Camp Synced' : 'Disabled',
      targetChapterNumber: 5,
    },
    {
      id: 'trk-rarescanner',
      label: 'RareScanner #3',
      status: !setupProfile.addonPriority.rareScanner
        ? 'offline'
        : setupProfile.auditFixes.enemyNameplatesAlwaysOnV
          ? 'optimal'
          : 'caution',
      detail: !setupProfile.addonPriority.rareScanner
        ? 'Disabled'
        : setupProfile.auditFixes.enemyNameplatesAlwaysOnV
          ? 'Vignette + Plates'
          : 'Needs Plates (V)',
      targetChapterNumber: 5,
    },
    {
      id: 'trk-spy',
      label: 'Spy Forever',
      status:
        !setupProfile.rogueTuning.spyForeverEnabled || !setupProfile.auditFixes.enemyNameplatesAlwaysOnV
          ? 'offline'
          : setupProfile.rogueTuning.nameplateMaxDistance >= 41 &&
              setupProfile.rogueTuning.spyScanWhileUnflagged !== false
            ? 'optimal'
            : 'caution',
      detail: !setupProfile.rogueTuning.spyForeverEnabled
        ? 'OFF'
        : setupProfile.rogueTuning.nameplateMaxDistance < 41
          ? `${setupProfile.rogueTuning.nameplateMaxDistance}yd (<41)`
          : setupProfile.rogueTuning.spyScanWhileUnflagged === false
            ? '41yd (Unflagged OFF)'
            : '41yd Always Scan',
      targetChapterNumber: 6,
    },
    {
      id: 'trk-nugenergy',
      label: 'NugEnergy',
      status:
        setupProfile.rogueTuning.nugEnergyEnabled && setupProfile.rogueTuning.fiveSecondRuleDisabled
          ? 'optimal'
          : 'caution',
      detail:
        setupProfile.rogueTuning.nugEnergyEnabled && setupProfile.rogueTuning.fiveSecondRuleDisabled
          ? '20-Tick Active'
          : 'Disable 5SR',
      targetChapterNumber: 6,
    },
  ];

  // Contextual 6th tracker tailored to step category
  if (step.category === 'library-book' || step.category === 'story-loop' || step.isMissable) {
    activeTrackers.push({
      id: 'trk-context-lore',
      label: 'DialogueUI + Guard',
      status:
        setupProfile.auditFixes.leatrixAutoQuestDisabled &&
        setupProfile.auditFixes.dialogueEnhancedHideDisabled
          ? 'optimal'
          : 'caution',
      detail: setupProfile.auditFixes.leatrixAutoQuestDisabled
        ? 'Auto-Quest OFF'
        : 'Auto-Quest Risk!',
      targetChapterNumber: setupProfile.auditFixes.leatrixAutoQuestDisabled ? 8 : 9,
    });
  } else if (
    step.category === 'cooking-xp' ||
    step.category === 'first-aid' ||
    step.category === 'camping-101' ||
    step.category === 'profession-stop'
  ) {
    activeTrackers.push({
      id: 'trk-context-camp',
      label: 'ForeverFishing + Triage',
      status:
        completedSet.has('c10-fish') && completedSet.has('c9-triage-lock')
          ? 'optimal'
          : 'caution',
      detail:
        completedSet.has('c10-fish') && completedSet.has('c9-triage-lock')
          ? 'Camp & Locks Set'
          : 'Check Ch. 9–10',
      targetChapterNumber: !completedSet.has('c9-triage-lock') ? 9 : 10,
    });
  } else {
    activeTrackers.push({
      id: 'trk-context-pockets',
      label: 'KaydeesPockets',
      status:
        setupProfile.auditFixes.kaydeesPocketsV112Plus &&
        setupProfile.auditFixes.enemyNameplatesAlwaysOnV
          ? 'optimal'
          : 'caution',
      detail: setupProfile.auditFixes.kaydeesPocketsV112Plus ? 'v1.1.7-R Safe' : 'Verify v1.1.2+',
      targetChapterNumber: 7,
    });
  }

  const blockerCount = gates.filter((g) => g.severity === 'blocker').length;
  const warningCount = gates.filter((g) => g.severity === 'warning').length;
  const overallStatus = blockerCount > 0 ? 'blocker' : warningCount > 0 ? 'warning' : 'ready';

  return {
    gates,
    blockerCount,
    warningCount,
    activeTrackers,
    overallStatus,
  };
}

export function evaluateSurvivalAndBuffStack(
  state: ChronicleProgressState
): SurvivalAndBuffStackReport {
  const completed = new Set(state.completedStepIds);
  const vault = new Set(state.acquiredVaultIds);

  const has = (stepId: string, vaultId?: string) =>
    completed.has(stepId) || (vaultId ? vault.has(vaultId) : false);

  // First Aid 6 / 4 / 4 / 3 Curative Matrix
  let healingPotionsUnlocked = 0;
  if (has('step-4-camping-first-aid', 'vault-first-aid-6potions')) healingPotionsUnlocked = 1;
  if (completed.has('step-8-fishing-fishbowl-firstaid')) healingPotionsUnlocked = Math.max(healingPotionsUnlocked, 2);
  if (completed.has('step-9-westfall-books-poultice')) healingPotionsUnlocked = Math.max(healingPotionsUnlocked, 3);
  if (completed.has('step-10-redridge-duskwood-loop')) healingPotionsUnlocked = Math.max(healingPotionsUnlocked, 4);
  if (completed.has('step-11-arathi-triage-stv')) healingPotionsUnlocked = Math.max(healingPotionsUnlocked, 5);
  if (completed.has('step-13-plague-lab-pre60') || completed.has('step-14-forever-60-mastery')) {
    healingPotionsUnlocked = 6;
  }

  let antiVenomsUnlocked = 0;
  if (completed.has('step-8-fishing-fishbowl-firstaid')) antiVenomsUnlocked = 1;
  if (completed.has('step-10-redridge-duskwood-loop')) antiVenomsUnlocked = Math.max(antiVenomsUnlocked, 2);
  if (completed.has('step-11-arathi-triage-stv')) antiVenomsUnlocked = Math.max(antiVenomsUnlocked, 3);
  if (completed.has('step-13-plague-lab-pre60') || completed.has('step-14-forever-60-mastery')) {
    antiVenomsUnlocked = 4;
  }

  let poulticesUnlocked = 0;
  if (completed.has('step-9-westfall-books-poultice')) poulticesUnlocked = 1;
  if (completed.has('step-10-redridge-duskwood-loop')) poulticesUnlocked = Math.max(poulticesUnlocked, 2);
  if (completed.has('step-11-arathi-triage-stv')) poulticesUnlocked = Math.max(poulticesUnlocked, 3);
  if (completed.has('step-13-plague-lab-pre60') || completed.has('step-14-forever-60-mastery')) {
    poulticesUnlocked = 4;
  }

  let tourniquetsUnlocked = 0;
  if (completed.has('step-9-westfall-books-poultice')) tourniquetsUnlocked = 1;
  if (completed.has('step-10-redridge-duskwood-loop')) tourniquetsUnlocked = Math.max(tourniquetsUnlocked, 2);
  if (completed.has('step-13-plague-lab-pre60') || completed.has('step-14-forever-60-mastery')) {
    tourniquetsUnlocked = 3;
  }

  const campStaminaKitUnlocked = has('step-4-camping-first-aid', 'vault-first-aid-6potions');

  const firstAidMatrix: FirstAidCurativeMatrix = {
    healingPotionsUnlocked,
    healingPotionsMax: 6,
    antiVenomsUnlocked,
    antiVenomsMax: 4,
    poulticesUnlocked,
    poulticesMax: 4,
    tourniquetsUnlocked,
    tourniquetsMax: 3,
    campStaminaKitUnlocked,
  };

  // Cooking +5% XP
  const cookingApex = completed.has('step-14-forever-60-mastery');
  const cookingArtisan = completed.has('step-12-gadgetzan-artisan-cooking');
  const cookingExpert = completed.has('step-10-redridge-duskwood-loop');
  const cookingActive = has('step-3-cooking-5xp-camp', 'vault-cooking-5xp') || cookingExpert || cookingArtisan || cookingApex;

  // Skinning +2% Crit
  const skinningUpgraded = completed.has('step-11-arathi-triage-stv') || completed.has('step-13-plague-lab-pre60');
  const skinningActive = has('step-5-camping-skinning', 'vault-skinning-camp') || skinningUpgraded;

  // Fish Bowl +8-10% Stats
  const fishBowlApex = completed.has('step-14-forever-60-mastery');
  const fishBowlActive = has('step-8-fishing-fishbowl-firstaid', 'vault-fishbowl-repairbot') || fishBowlApex;

  // Repair Bot
  const repairBotDeployed = completed.has('step-12-gadgetzan-artisan-cooking') || completed.has('step-14-forever-60-mastery');
  const repairBotPrepped = has('step-8-fishing-fishbowl-firstaid', 'vault-fishbowl-repairbot');

  // Library Books & Northshire Hammer
  const books40 = completed.has('step-13-plague-lab-pre60');
  const books25Plus = completed.has('step-11-arathi-triage-stv') || completed.has('step-12-gadgetzan-artisan-cooking');
  const books20 = completed.has('step-10-redridge-duskwood-loop');
  const booksStarted = has('step-7-library-books-stormwind', 'vault-library-northshire') || books20 || books25Plus || books40;

  const items: SurvivalBuffTrackItem[] = [
    {
      id: 'buff-cooking-5xp',
      label: 'Cooking +5% Kill XP',
      tierLabel: cookingApex
        ? 'Lv. 60 +40 AP / +20 Agi'
        : cookingArtisan
          ? 'Artisan (225+)'
          : cookingExpert
            ? 'Expert (150+)'
            : cookingActive
              ? 'Active (+5% XP)'
              : 'Locked (Lv. 4)',
      detail: cookingActive
        ? 'Well Fed (+5% XP multiplier + combat stats) active.'
        : 'Complete The Great Outdoors & Camping 101: Cooking in Shen’dar Village (Lv. 4–5) for continuous +5% XP.',
      isUnlocked: cookingActive,
      isApex: cookingArtisan || cookingApex,
      targetBracketId: cookingActive ? '21-30' : '1-5',
    },
    {
      id: 'buff-first-aid',
      label: 'First Aid 6/4/4/3 Kit',
      tierLabel: `${healingPotionsUnlocked}/6 Pot · ${antiVenomsUnlocked}/4 AV · ${poulticesUnlocked}/4 OOC · ${tourniquetsUnlocked}/3 OOC`,
      detail: campStaminaKitUnlocked
        ? 'Camp Stamina aura active. Remember Poultices & Tourniquets require out-of-combat status.'
        : 'Unlock First Aid Kit in Lv. 6–10 for Healing Potions & Stamina aura.',
      isUnlocked: campStaminaKitUnlocked || healingPotionsUnlocked > 0,
      isApex: healingPotionsUnlocked === 6 && antiVenomsUnlocked === 4,
      targetBracketId: campStaminaKitUnlocked ? '16-20' : '6-10',
    },
    {
      id: 'buff-skinning-crit',
      label: 'Skinning +2% Crit & Track',
      tierLabel: skinningUpgraded ? 'Trapper’s Workbench' : skinningActive ? '+2% Crit Chair' : 'Locked (Lv. 7)',
      detail: skinningActive
        ? '+2% Critical Strike Camp Chair + Track Beasts anti-social-aggro ready.'
        : 'Unlock Camping 101: Skinning in Lv. 6–10 for +2% Crit.',
      isUnlocked: skinningActive,
      isApex: skinningUpgraded,
      targetBracketId: skinningActive ? '31-40' : '6-10',
    },
    {
      id: 'buff-fishbowl-stats',
      label: 'Fish Bowl +8–10% Stats',
      tierLabel: fishBowlApex ? 'Lv. 60 Max Stack' : fishBowlActive ? '+8–10% Stats Active' : 'Locked (Lv. 13)',
      detail: fishBowlActive
        ? '1-hour all-stats camp aura unlocked (skip bugged Blueprint: Fishing Rack 140).'
        : 'Train Fishing 20+ in Lv. 11–15 for Fish Bowl all-stats aura.',
      isUnlocked: fishBowlActive,
      isApex: fishBowlApex,
      targetBracketId: '11-15',
    },
    {
      id: 'buff-library-books',
      label: 'Library Books & Hammer',
      tierLabel: books40
        ? '40/40 Complete'
        : books25Plus
          ? '25–40 Books (Bow)'
          : books20
            ? '20–25 Books (Ring)'
            : booksStarted
              ? 'Stormwind Registered'
              : 'Locked (Lv. 11)',
      detail: booksStarted
        ? 'Garion Wendell turn-ins & Rare Books (Northshire Hammer) tracked.'
        : 'Register with Garion Wendell in Stormwind Mage Tower (49.0, 86.3).',
      isUnlocked: booksStarted,
      isApex: books40,
      targetBracketId: '11-15',
    },
    {
      id: 'buff-repair-bot',
      label: 'Camp Repair Bot',
      tierLabel: repairBotDeployed ? 'Remote Field Active' : repairBotPrepped ? 'Prepped (Lv. 13)' : 'Locked (Lv. 13)',
      detail: repairBotDeployed
        ? 'Zero-downtime remote field repairs across endgame loops.'
        : 'Prep Repair Bot utility alongside Fish Bowl before deep continent loops.',
      isUnlocked: repairBotPrepped || repairBotDeployed,
      isApex: repairBotDeployed,
      targetBracketId: repairBotPrepped ? '41-50' : '11-15',
    },
  ];

  const unlockedCount = items.filter((item) => item.isUnlocked).length;
  const totalCount = items.length;
  const percent = totalCount === 0 ? 0 : Math.round((unlockedCount / totalCount) * 100);

  return {
    items,
    firstAidMatrix,
    unlockedCount,
    totalCount,
    percent,
  };
}

export function evaluateZoneVsSetupRisk(
  nextObjective: { bracket: QuestBracket; step: QuestStep; isSpoilerHidden: boolean } | null,
  state: ChronicleProgressState
): ZoneVsSetupRiskReport {
  if (!nextObjective) {
    const env = evaluateEnvironmentReadiness(state.setupProfile);
    return {
      riskLevel: env.warnings.length > 0 ? 'elevated' : 'low',
      headline:
        env.warnings.length > 0
          ? 'Chronicle Complete — Remaining Setup Advisories Active'
          : 'Chronicle Complete — Peak Year 25 ADP Readiness',
      summary:
        env.warnings.length > 0
          ? `All ${QUEST_BRACKETS.reduce((sum, b) => sum + b.steps.length, 0)} steps are complete, but ${env.warnings.length} Setup warning(s) remain on Page 2.`
          : 'All brackets, Vault tracks, and 1.60.1 WPvP protections are green.',
      targetChapterNumber: env.warnings.length > 0 ? 6 : null,
      targetBracketId: '60-endgame',
      activeGates: [],
    };
  }

  const context = evaluateStepSetupContext(nextObjective.step, state);
  const topGate =
    context.gates.find((g) => g.severity === 'blocker') ??
    context.gates.find((g) => g.severity === 'warning') ??
    null;

  if (nextObjective.isSpoilerHidden) {
    const nextBracketPreflight = evaluateBracketSetupPreflight(nextObjective.bracket.id, state);
    if (context.blockerCount > 0 || nextBracketPreflight.status === 'action-required') {
      return {
        riskLevel: 'critical',
        headline: `Pre-Unlock Risk Detected for ${nextObjective.bracket.levelRangeLabel}`,
        summary:
          topGate?.detail ??
          'Resolve Page 2 Spy Forever 41yd / Auto-Quest safeguards BEFORE unlocking the next spoiler bracket.',
        targetChapterNumber: topGate?.targetChapterNumber ?? 6,
        targetBracketId: nextObjective.bracket.id,
        activeGates: context.gates,
      };
    }

    if (context.warningCount > 0 || nextBracketPreflight.status === 'caution') {
      return {
        riskLevel: 'elevated',
        headline: `Pre-Flight Tune Recommended Before ${nextObjective.bracket.levelRangeLabel}`,
        summary:
          topGate?.detail ??
          nextBracketPreflight.headline,
        targetChapterNumber: topGate?.targetChapterNumber ?? nextBracketPreflight.pendingCriticalChapters[0] ?? 6,
        targetBracketId: nextObjective.bracket.id,
        activeGates: context.gates,
      };
    }

    return {
      riskLevel: 'low',
      headline: `Setup Cleared to Unlock ${nextObjective.bracket.levelRangeLabel}`,
      summary:
        'Your Page 2 client, controller, Spy Forever, and AddOn hygiene safeguards match the upcoming bracket.',
      targetChapterNumber: null,
      targetBracketId: nextObjective.bracket.id,
      activeGates: [],
    };
  }

  if (context.blockerCount > 0) {
    return {
      riskLevel: 'critical',
      headline: `Setup-vs-Zone Blocker in ${nextObjective.step.zoneName}`,
      summary: `${topGate?.title}: ${topGate?.detail}`,
      targetChapterNumber: topGate?.targetChapterNumber ?? 9,
      targetBracketId: nextObjective.bracket.id,
      activeGates: context.gates,
    };
  }

  if (context.warningCount > 0) {
    return {
      riskLevel: 'elevated',
      headline: `Zone Caution in ${nextObjective.step.zoneName} (${nextObjective.step.wpvpProtocol.threatLevel})`,
      summary: `${topGate?.title}: ${topGate?.detail}`,
      targetChapterNumber: topGate?.targetChapterNumber ?? 6,
      targetBracketId: nextObjective.bracket.id,
      activeGates: context.gates,
    };
  }

  return {
    riskLevel: 'low',
    headline: `Setup Cleared for ${nextObjective.step.zoneName}`,
    summary: `All ${context.activeTrackers.length} AddOn trackers, 41yd Spy posture, and Auto-Quest protections are verified for "${nextObjective.step.title}".`,
    targetChapterNumber: null,
    targetBracketId: nextObjective.bracket.id,
    activeGates: [],
  };
}

export function evaluateCombinedCodexReadiness(
  state: ChronicleProgressState
): CombinedCodexReadinessReport {
  const env = evaluateEnvironmentReadiness(state.setupProfile);
  const setupCodex = getSetupCodexSummary(state.completedSetupStepIds);

  const completedSet = new Set(state.completedStepIds);
  const allSteps = QUEST_BRACKETS.flatMap((b) => b.steps);
  const totalQuestSteps = allSteps.length;
  const completedQuestSteps = allSteps.filter((s) => completedSet.has(s.id)).length;
  const chroniclePercent =
    totalQuestSteps === 0 ? 0 : Math.round((completedQuestSteps / totalQuestSteps) * 100);

  const liveVault = computeLiveVaultStatus(VAULT_WATCH_ITEMS, state);
  const totalVaultCount = liveVault.length;
  const acquiredVaultCount = liveVault.filter((v) => v.isCompleted).length;
  const vaultPercent =
    totalVaultCount === 0 ? 0 : Math.round((acquiredVaultCount / totalVaultCount) * 100);

  const totalBracketsCount = QUEST_BRACKETS.length;
  const unlockedBracketsCount = QUEST_BRACKETS.filter(
    (b) => !b.spoilerProtected || state.unlockedBracketIds.includes(b.id)
  ).length;

  // Weighted blend: 55% Page 2 Readiness (35% Env + 20% Setup Codex) + 45% Page 4 Progression (30% Path + 15% Vault)
  const combinedScore = Math.round(
    env.readinessScore * 0.35 +
      setupCodex.percent * 0.2 +
      chroniclePercent * 0.3 +
      vaultPercent * 0.15
  );

  const verdictLabel: CombinedCodexReadinessReport['verdictLabel'] =
    env.readinessScore >= 90 && combinedScore >= 75
      ? 'Apex Ready'
      : env.readinessScore >= 68
        ? 'Field Ready'
        : 'Prep Required';

  return {
    environmentScore: env.readinessScore,
    setupCodexPercent: setupCodex.percent,
    chroniclePercent,
    vaultPercent,
    combinedScore,
    verdictLabel,
    completedSetupSteps: setupCodex.completedSteps,
    totalSetupSteps: setupCodex.totalSteps,
    completedQuestSteps,
    totalQuestSteps,
    acquiredVaultCount,
    totalVaultCount,
    unlockedBracketsCount,
    totalBracketsCount,
  };
}

export function buildAdaptedWpvpCallout(
  step: QuestStep,
  config: SetupProfileConfig
): AdaptedWpvpCallout {
  const sqw = calculateSpellQueueWindow(config.pingMs);
  const posturePrefix =
    config.wpvpPosture === 'ambush-first'
      ? 'Ambush-First Posture'
      : 'Counter-Gank Ready Posture';

  const controllerAdvisory =
    config.inputMode === 'gamesir-nova-2-lite'
      ? `${posturePrefix} · GameSir Nova 2 Lite: Trigger Kick/Focus via L4 (${config.l4Mapping}) and Stealth/Vanish/Interact via R4 (${config.r4Mapping}). Zero [@mouseover] macros allowed; use /cleartarget before interacting mid-combat.`
      : `${posturePrefix} · Keyboard/Mouse: Keep Target/Focus macros mapped cleanly for "${step.wpvpProtocol.openerPriority}". Avoid [@mouseover] hover reliance in 1.60.1.`;

  const latencyAdvisory = `Set /console SpellQueueWindow ${sqw} (Ping ${config.pingMs}ms + 100) so /stopattack + Vanish and Kick execute cleanly under ${step.wpvpProtocol.threatLevel} pressure.`;

  const spyAdvisory =
    config.rogueTuning.spyForeverEnabled && config.auditFixes.enemyNameplatesAlwaysOnV
      ? config.rogueTuning.spyScanWhileUnflagged === false
        ? `Spy Forever (${config.rogueTuning.spyForeverVersion}) scanning at ${config.rogueTuning.nameplateMaxDistance}yd—CAUTION: uncheck "Disable Spy when not flagged for PvP" (/spy debug)! ${step.wpvpProtocol.spyAlertNote}`
        : `Spy Forever (${config.rogueTuning.spyForeverVersion}) + BetterBlizzPlates scanning unflagged & flagged hostiles at ${config.rogueTuning.nameplateMaxDistance}yd: ${step.wpvpProtocol.spyAlertNote}`
      : 'WARNING: Enable Spy Forever v1.3.8-forever28+, set nameplateMaxDistance & nameplatePlayerMaxDistance to 41, and keep Enemy Nameplates (V) ON!';

  const energyAdvisory =
    config.rogueTuning.nugEnergyEnabled && config.rogueTuning.fiveSecondRuleDisabled
      ? config.wpvpPosture === 'ambush-first'
        ? 'NugEnergy active (FiveSecondRule off): Pool 60+ Energy before Pickpocket/Cheap Shot opener and save 25 Energy for Kick.'
        : 'NugEnergy active (FiveSecondRule off): Reserve 45+ Energy for Gouge/Blind peel -> out-of-combat Poultice/Tourniquet cleanse -> Vanish + Walk on Air reset.'
      : 'WARNING: Switch FiveSecondRule OFF and enable NugEnergy for accurate Rogue Energy ticks.';

  const addonHygieneAdvisory =
    step.isMissable && !config.auditFixes.leatrixAutoQuestDisabled
      ? 'CAUTION: Missable / Rare Book choice ahead—verify Leatrix_Plus Automate Quests is OFF before speaking to NPCs!'
      : !config.auditFixes.kaydeesPocketsV112Plus
        ? 'Tip: Confirm KaydeesPockets v1.1.2+ (latest v1.1.7-R) so humanoid Pickpocket tooltips never block UI during sudden WPvP.'
        : 'AddOn Hygiene Verified: DialogueUI + Spoken bridge ready, ATT tooltips trimmed, KaydeesPockets combat-safe.';

  return {
    controllerAdvisory,
    latencyAdvisory,
    spyAdvisory,
    energyAdvisory,
    addonHygieneAdvisory,
  };
}

export function buildProgressionGraph(
  brackets: QuestBracket[],
  completedStepIds: string[],
  unlockedBracketIds: string[]
): BracketProgressPoint[] {
  return brackets.map((bracket) => {
    const totalCount = bracket.steps.length;
    const completedCount = bracket.steps.filter((s) => completedStepIds.includes(s.id)).length;
    const percent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
    const isUnlocked = !bracket.spoilerProtected || unlockedBracketIds.includes(bracket.id);

    return {
      bracketId: bracket.id,
      label: isUnlocked ? bracket.levelRangeLabel : `${bracket.levelRangeLabel} (Locked)`,
      completedCount,
      totalCount,
      percent,
      isUnlocked,
    };
  });
}

export function resolveNextObjective(
  brackets: QuestBracket[],
  completedStepIds: string[],
  unlockedBracketIds: string[]
): { bracket: QuestBracket; step: QuestStep; isSpoilerHidden: boolean } | null {
  for (const bracket of brackets) {
    const sorted = sortStepsCompletionistOrder(bracket.steps);
    const nextStep = sorted.find((step) => !completedStepIds.includes(step.id));
    if (nextStep) {
      const isSpoilerHidden = bracket.spoilerProtected && !unlockedBracketIds.includes(bracket.id);
      return { bracket, step: nextStep, isSpoilerHidden };
    }
  }
  return null;
}

export function computeLiveVaultStatus(
  vaultItems: VaultWatchItem[],
  state: ChronicleProgressState
): Array<VaultWatchItem & { isCompleted: boolean }> {
  return vaultItems.map((item) => ({
    ...item,
    isCompleted:
      state.acquiredVaultIds.includes(item.id) ||
      state.completedStepIds.includes(item.linkedStepId),
  }));
}

export function buildTomTomCommand(zoneName: string, coordinates?: string): string | null {
  if (!coordinates) return null;

  const baseZone = zoneName
    .split('->')[0]
    .replace(/\([^)]*\)/g, '')
    .trim();

  const normalizedZone = /Stormwind Mage Tower/i.test(coordinates)
    ? 'Stormwind City'
    : /Valanaar Docks/i.test(zoneName)
      ? 'Zephras Isle'
      : baseZone || 'Zephras Isle';

  const segments = coordinates.split(/[·/]/);
  const commands: string[] = [];

  for (const rawSeg of segments) {
    const match = rawSeg.match(/(.*?)\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*\)/);
    if (!match) continue;
    const rawLabel = match[1].replace(/—/g, ' ').replace(/->/g, ' ').trim();
    const label = rawLabel || 'Waypoint';
    const x = match[2];
    const y = match[3];
    commands.push(`/way ${normalizedZone} ${x} ${y} ${label}`);
  }

  return commands.length > 0 ? commands.join('\n') : null;
}