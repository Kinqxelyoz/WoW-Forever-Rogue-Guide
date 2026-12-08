import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAdaptedWpvpCallout,
  buildProgressionGraph,
  buildTomTomCommand,
  calculateSpellQueueWindow,
  computeLiveVaultStatus,
  evaluateEnvironmentReadiness,
  getSafeBracketHeading,
  resolveNextObjective,
  sortStepsCompletionistOrder,
} from './chronicleLogic';
import { DEFAULT_SETUP_PROFILE } from '../data/setupData';
import { QUEST_BRACKETS } from '../data/questPathData';
import { VAULT_WATCH_ITEMS } from '../data/vaultData';
import { LORE_TIMELINE_ERAS } from '../data/loreTimelineData';
import type { ChronicleProgressState } from '../types/chronicle';

test('calculateSpellQueueWindow enforces pingMs + 100 formula with bounds', () => {
  assert.equal(calculateSpellQueueWindow(150), 250);
  assert.equal(calculateSpellQueueWindow(210), 310);
  assert.equal(calculateSpellQueueWindow(5), 120);
  assert.equal(calculateSpellQueueWindow(Number.NaN), 250);
});

test('sortStepsCompletionistOrder sorts lowest questLevel first, then loopOrder', () => {
  const bracket1 = QUEST_BRACKETS[0];
  const reversed = [...bracket1.steps].reverse();
  const sorted = sortStepsCompletionistOrder(reversed);
  assert.equal(sorted.length, 4);
  assert.equal(sorted[0].questLevel, 1);
  assert.equal(sorted[1].questLevel, 2);
  assert.equal(sorted[2].questLevel, 4);
  assert.equal(sorted[3].questLevel, 5);
  assert.equal(sorted[0].id, 'step-1-coming-of-age');
  assert.equal(sorted[1].id, 'step-2-at-home-in-shadows');
  assert.equal(sorted[2].id, 'step-2b-reading-the-leylines');
  assert.equal(sorted[3].id, 'step-3-cooking-5xp-camp');
});

test('getSafeBracketHeading hides unlockedZoneTitle while spoiler bracket is locked', () => {
  const bracket2 = QUEST_BRACKETS.find((b) => b.id === '6-10');
  assert.ok(bracket2);
  assert.equal(getSafeBracketHeading(bracket2, ['1-5']), bracket2.lockedCodeName);
  assert.ok(
    getSafeBracketHeading(bracket2, ['1-5', '6-10']).includes(bracket2.unlockedZoneTitle),
  );
});

test('evaluateEnvironmentReadiness scores auditFixes and flags core + 65-addon warnings', () => {
  const baseline = evaluateEnvironmentReadiness(DEFAULT_SETUP_PROFILE);
  assert.equal(baseline.spellQueueWindowMs, 250);
  assert.equal(baseline.auditedAddonCount, 65);
  assert.equal(baseline.resolvedFixesCount, 1);
  assert.equal(baseline.totalFixFlagsCount, 8);
  assert.equal(baseline.readinessScore, 75);
  assert.equal(baseline.statusLabel, 'Functional (Tune Warnings)');
  assert.equal(baseline.warnings.length, 8);

  const optimal = evaluateEnvironmentReadiness({
    ...DEFAULT_SETUP_PROFILE,
    rogueTuning: {
      ...DEFAULT_SETUP_PROFILE.rogueTuning,
      spyScanWhileUnflagged: true,
    },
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
  });
  assert.equal(optimal.resolvedFixesCount, 8);
  assert.equal(optimal.readinessScore, 100);
  assert.equal(optimal.statusLabel, 'WPvP & Lore Optimal');
  assert.equal(optimal.warnings.length, 0);

  const degraded = evaluateEnvironmentReadiness({
    ...DEFAULT_SETUP_PROFILE,
    pingMs: 185,
    rogueTuning: {
      ...DEFAULT_SETUP_PROFILE.rogueTuning,
      fiveSecondRuleDisabled: false,
      narcissusGamePadDisabled: false,
      nameplateMaxDistance: 20,
    },
  });
  assert.equal(degraded.spellQueueWindowMs, 285);
  assert.ok(degraded.readinessScore < 68);
  assert.equal(degraded.statusLabel, 'Vulnerable in WPvP');
  assert.ok(degraded.warnings.length >= 10);
});

test('buildAdaptedWpvpCallout reacts dynamically to SetupProfileConfig including addonHygieneAdvisory', () => {
  const nonMissableStep = QUEST_BRACKETS.flatMap((b) => b.steps).find((s) => !s.isMissable);
  assert.ok(nonMissableStep);
  const callout = buildAdaptedWpvpCallout(nonMissableStep, {
    ...DEFAULT_SETUP_PROFILE,
    pingMs: 180,
    rogueTuning: {
      ...DEFAULT_SETUP_PROFILE.rogueTuning,
      spyForeverEnabled: false,
    },
  });
  assert.ok(callout.latencyAdvisory.includes('280'));
  assert.ok(callout.controllerAdvisory.includes('GameSir Nova 2 Lite'));
  assert.ok(callout.spyAdvisory.includes('WARNING'));
  assert.ok(callout.addonHygieneAdvisory.includes('KaydeesPockets'));

  const missableStep = QUEST_BRACKETS.flatMap((b) => b.steps).find((s) => s.isMissable);
  assert.ok(missableStep);
  const missableCaution = buildAdaptedWpvpCallout(missableStep, DEFAULT_SETUP_PROFILE);
  assert.ok(missableCaution.addonHygieneAdvisory.includes('Leatrix_Plus'));
});

test('buildProgressionGraph, resolveNextObjective, and computeLiveVaultStatus link state accurately', () => {
  const graph = buildProgressionGraph(QUEST_BRACKETS, ['step-1-coming-of-age'], ['1-5']);
  assert.equal(graph.length, 9);
  assert.equal(graph[0].completedCount, 1);
  assert.equal(graph[1].isUnlocked, false);
  assert.ok(graph[1].label.includes('Locked'));

  const nextObj = resolveNextObjective(QUEST_BRACKETS, ['step-1-coming-of-age'], ['1-5']);
  assert.ok(nextObj);
  assert.equal(nextObj.step.id, 'step-2-at-home-in-shadows');
  assert.equal(nextObj.isSpoilerHidden, false);

  const mockState: ChronicleProgressState = {
    schemaVersion: 2,
    updatedAtIso: '2026-12-08T00:00:00.000Z',
    setupProfile: DEFAULT_SETUP_PROFILE,
    completedStepIds: ['step-3-cooking-5xp-camp'],
    unlockedBracketIds: ['1-5'],
    acquiredVaultIds: [],
    completedSetupStepIds: [],
  };
  const vault = computeLiveVaultStatus(VAULT_WATCH_ITEMS, mockState);
  const cookingVault = vault.find((v) => v.id === 'vault-cooking-5xp');
  assert.equal(cookingVault?.isCompleted, true);
});

test('Lore timeline caps at Year 25 ADP and omits Skyborne & Rogue connections in Era I', () => {
  const era1 = LORE_TIMELINE_ERAS.find((e) => e.id === 'era-1');
  assert.ok(era1);
  assert.equal(era1.skyborneConnection, undefined);
  assert.equal(era1.rogueOrderConnection, undefined);

  const lastEra = LORE_TIMELINE_ERAS[LORE_TIMELINE_ERAS.length - 1];
  assert.equal(lastEra.id, 'year-25-adp');
  assert.ok(lastEra.timeframe.includes('Year 25 ADP'));
});

test('buildTomTomCommand generates valid /way lines from step coordinates', () => {
  const step1 = QUEST_BRACKETS[0].steps[0];
  const cmd = buildTomTomCommand(step1.zoneName, step1.coordinates);
  assert.ok(cmd);
  assert.ok(cmd.includes('/way Zephras Isle 42.8 23.4 Ailee Farheart'));
  assert.ok(cmd.includes('/way Zephras Isle 42.1 23.5 Rorian'));
  assert.ok(cmd.includes('/way Zephras Isle 43.4 24.0 Dalia'));

  assert.equal(buildTomTomCommand('Westfall', undefined), null);
});
