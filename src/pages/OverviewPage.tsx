import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Gamepad2,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Wind,
} from 'lucide-react';
import { QUEST_BRACKETS } from '../data/questPathData';
import { VAULT_WATCH_ITEMS } from '../data/vaultData';
import { ProgressionGraph } from '../components/ProgressionGraph';
import { SKYBORNE_BADGES, SKYBORNE_SURFACES } from '../theme/skyborneTheme';
import type { ChronicleProgressState, CodexPageId, QuestBracketId } from '../types/chronicle';
import {
  buildProgressionGraph,
  computeLiveVaultStatus,
  evaluateCombinedCodexReadiness,
  evaluateEnvironmentReadiness,
  evaluateSurvivalAndBuffStack,
  evaluateZoneVsSetupRisk,
  getSafeBracketHeading,
  resolveNextObjective,
} from '../utils/chronicleLogic';

const HERO_BACKDROP_SRC = '/src/assets/images/hero_skyborne_rogue_1796722803709.jpg';
const CODEX_CREST_SRC = '/src/assets/images/codex_vault_crest_1796722803011.jpg';

interface OverviewPageProps {
  state: ChronicleProgressState;
  onNavigate: (page: CodexPageId) => void;
  onJumpToBracket: (bracketId: QuestBracketId) => void;
  onJumpToSetupChapter: (chapterNumber: number) => void;
  onToggleStep: (stepId: string) => void;
}

export function OverviewPage({
  state,
  onNavigate,
  onJumpToBracket,
  onJumpToSetupChapter,
  onToggleStep,
}: OverviewPageProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [crestImgError, setCrestImgError] = useState(false);

  const { setupProfile } = state;

  const readiness = useMemo(
    () => evaluateEnvironmentReadiness(setupProfile),
    [setupProfile]
  );

  const combinedReadiness = useMemo(
    () => evaluateCombinedCodexReadiness(state),
    [state]
  );

  const survivalStack = useMemo(
    () => evaluateSurvivalAndBuffStack(state),
    [state]
  );

  const graphPoints = useMemo(
    () =>
      buildProgressionGraph(
        QUEST_BRACKETS,
        state.completedStepIds,
        state.unlockedBracketIds
      ),
    [state.completedStepIds, state.unlockedBracketIds]
  );

  const totals = useMemo(() => {
    const totalSteps = graphPoints.reduce((sum, p) => sum + p.totalCount, 0);
    const completedSteps = graphPoints.reduce((sum, p) => sum + p.completedCount, 0);
    const percent = totalSteps === 0 ? 0 : Math.round((completedSteps / totalSteps) * 100);
    const unlockedCount = graphPoints.filter((p) => p.isUnlocked).length;
    return { totalSteps, completedSteps, percent, unlockedCount };
  }, [graphPoints]);

  const nextObjective = useMemo(
    () =>
      resolveNextObjective(
        QUEST_BRACKETS,
        state.completedStepIds,
        state.unlockedBracketIds
      ),
    [state.completedStepIds, state.unlockedBracketIds]
  );

  const zoneRisk = useMemo(
    () => evaluateZoneVsSetupRisk(nextObjective, state),
    [nextObjective, state]
  );

  const liveVault = useMemo(
    () => computeLiveVaultStatus(VAULT_WATCH_ITEMS, state),
    [state]
  );

  const acquiredVaultCount = liveVault.filter((v) => v.isCompleted).length;
  const missablePendingCount = liveVault.filter((v) => v.missable && !v.isCompleted).length;

  const sortedVaultWatch = useMemo(() => {
    return [...liveVault].sort((a, b) => {
      if (a.isCompleted !== b.isCompleted) return a.isCompleted ? 1 : -1;
      if (a.missable !== b.missable) return a.missable ? -1 : 1;
      return 0;
    });
  }, [liveVault]);

  const wpvpPostureLabel =
    setupProfile.wpvpPosture === 'ambush-first'
      ? 'Ambush-First Opener'
      : 'Counter-Gank Ready';

  const spyScanUnflaggedActive = setupProfile.rogueTuning.spyScanWhileUnflagged !== false;

  return (
    <div className="space-y-8">
      {/* Hero Split */}
      <section className="rounded-xl border border-[#38BDF8]/20 bg-[#0A1128] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#CBD5E1]">
                <span className="text-[#38BDF8] font-medium">High Order Skyborne Rogue</span>
                <span aria-hidden="true" className="text-[#CBD5E1]/50">
                  ·
                </span>
                <span className="font-mono tabular-nums">
                  Client {setupProfile.clientVersion}
                </span>
                <span aria-hidden="true" className="text-[#CBD5E1]/50">
                  ·
                </span>
                <span>Year 25 ADP Time Bubble</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8FAFC] leading-tight">
                Kinqxelyoz, the High Order Skyborne Rogue Codex
              </h1>

              <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
                Priority 1 Lore-Immersive Completionist routing paired with Priority 2 continuous
                World PvP Rogue readiness for World of Warcraft: Forever.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('completionist')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#040714] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Open Completionist Path</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('setup')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0E1734] border border-[#38BDF8]/25 hover:border-[#38BDF8]/60 text-[#F8FAFC] text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <Gamepad2 className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <span>Tune Client &amp; Controller</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[#020308] border-t lg:border-t-0 lg:border-l border-[#38BDF8]/20">
            {!heroImgError ? (
              <>
                <img
                  src={HERO_BACKDROP_SRC}
                  alt="High Order Skyborne Rogue keeping watch over twilight valleys"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0A1128] via-[#0A1128]/45 to-transparent"
                />
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#020308]">
                <ShieldCheck className="w-10 h-10 text-[#38BDF8] mb-2" aria-hidden="true" />
                <p className="font-display text-sm text-[#F8FAFC]">Skyborne Sentinel Watch</p>
                <p className="text-xs text-[#CBD5E1]">World of Warcraft: Forever · Client 1.60.1</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Environment & Readiness Summary */}
      <section aria-label="Environment and readiness summary" className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              Environment &amp; WPvP Readiness
            </h2>
            <p className="text-xs text-[#CBD5E1]/80">
              Live sync from Setup Guide · Combined Index{' '}
              <span className="font-mono tabular-nums text-[#F8FAFC]">
                {combinedReadiness.combinedScore}%
              </span>{' '}
              ({combinedReadiness.verdictLabel})
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('setup')}
            className="text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC] inline-flex items-center gap-1 whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>Edit in Setup Guide</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`${SKYBORNE_SURFACES.card} p-5 space-y-1.5`}>
            <p className="text-xs text-[#CBD5E1]/80">SpellQueueWindow</p>
            <p className="font-mono tabular-nums text-2xl font-semibold text-[#38BDF8]">
              {readiness.spellQueueWindowMs} ms
            </p>
            <p className="text-xs font-mono tabular-nums text-[#CBD5E1]">
              Ping {setupProfile.pingMs} ms + 100 ms buffer
            </p>
          </div>

          <div className={`${SKYBORNE_SURFACES.card} p-5 space-y-1.5`}>
            <p className="text-xs text-[#CBD5E1]/80">Input &amp; Analog Guard</p>
            <p className="text-base font-semibold text-[#F8FAFC]">
              {setupProfile.inputMode === 'gamesir-nova-2-lite'
                ? 'GameSir Nova 2 Lite'
                : 'Keyboard & Mouse'}
            </p>
            <p className="text-xs text-[#34D399] truncate" title={readiness.activeBindingSummary}>
              {setupProfile.inputMode === 'gamesir-nova-2-lite'
                ? `L4 / R4 Hardware · Zero [@mouseover]`
                : 'Target/Focus · Zero [@mouseover]'}
            </p>
          </div>

          <div className={`${SKYBORNE_SURFACES.card} p-5 space-y-1.5`}>
            <p className="text-xs text-[#CBD5E1]/80">Spy Forever &amp; Energy</p>
            <p className="font-mono tabular-nums text-base font-semibold text-[#F8FAFC]">
              {setupProfile.rogueTuning.spyForeverEnabled
                ? `Spy ${setupProfile.rogueTuning.spyForeverVersion}`
                : 'Spy Forever OFF'}
            </p>
            <p className="text-xs font-mono tabular-nums text-[#CBD5E1]">
              {setupProfile.rogueTuning.nameplateMaxDistance} yd Plates ·{' '}
              {spyScanUnflaggedActive ? 'Unflagged ON' : 'Unflagged OFF'} ·{' '}
              {setupProfile.rogueTuning.nugEnergyEnabled &&
              setupProfile.rogueTuning.fiveSecondRuleDisabled
                ? 'NugEnergy'
                : 'Energy Check'}
            </p>
          </div>

          <div className={`${SKYBORNE_SURFACES.card} p-5 space-y-1.5`}>
            <p className="text-xs text-[#CBD5E1]/80">Client Audit &amp; Codex</p>
            <div className="flex items-baseline gap-2">
              <p
                className={`font-mono tabular-nums text-2xl font-semibold ${
                  readiness.readinessScore >= 90
                    ? 'text-[#34D399]'
                    : readiness.readinessScore >= 68
                      ? 'text-[#FBBF24]'
                      : 'text-[#F87171]'
                }`}
              >
                {readiness.readinessScore}%
              </p>
              <span className="text-xs text-[#38BDF8] font-medium truncate">
                {wpvpPostureLabel}
              </span>
            </div>
            <p className="text-xs font-mono tabular-nums text-[#CBD5E1]">
              {readiness.resolvedFixesCount}/{readiness.totalFixFlagsCount} Fixes ·{' '}
              {combinedReadiness.completedSetupSteps}/{combinedReadiness.totalSetupSteps} Codex
              Steps
            </p>
          </div>
        </div>

        {/* Setup-vs-Zone Risk & Skyborne Kit Row */}
        <div
          role="region"
          aria-label="Setup versus zone risk assessment"
          className={`rounded-xl border p-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between ${
            zoneRisk.riskLevel === 'critical'
              ? 'bg-[#0A1128] border-[#F87171]/50'
              : zoneRisk.riskLevel === 'elevated'
                ? 'bg-[#0A1128] border-[#FBBF24]/45'
                : 'bg-[#0A1128] border-[#34D399]/40'
          }`}
        >
          <div className="flex items-start gap-3 min-w-0">
            {zoneRisk.riskLevel === 'low' ? (
              <ShieldCheck className="w-5 h-5 text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <ShieldAlert
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  zoneRisk.riskLevel === 'critical' ? 'text-[#F87171]' : 'text-[#FBBF24]'
                }`}
                aria-hidden="true"
              />
            )}
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[#F8FAFC]">{zoneRisk.headline}</span>
                <span aria-hidden="true" className="text-[#CBD5E1]/50">
                  ·
                </span>
                <span className="text-[#CBD5E1]/90 inline-flex items-center gap-1">
                  <Wind className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Walk on Air · Wind Blessed · Read Leyline -&gt; !Stealth</span>
                </span>
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">{zoneRisk.summary}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {zoneRisk.targetChapterNumber !== null && (
              <button
                type="button"
                onClick={() => onJumpToSetupChapter(zoneRisk.targetChapterNumber!)}
                className="px-3.5 py-2 rounded-lg bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#040714] text-xs font-semibold whitespace-nowrap"
              >
                Fix in Setup Ch. {zoneRisk.targetChapterNumber}
              </button>
            )}
            {zoneRisk.targetBracketId !== null && (
              <button
                type="button"
                onClick={() => onJumpToBracket(zoneRisk.targetBracketId!)}
                className="px-3.5 py-2 rounded-lg bg-[#0E1734] border border-[#38BDF8]/30 hover:border-[#38BDF8] text-[#F8FAFC] text-xs font-medium whitespace-nowrap"
              >
                Inspect Bracket
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Progression Graph */}
      <ProgressionGraph
        points={graphPoints}
        overallPercent={totals.percent}
        completedSteps={totals.completedSteps}
        totalSteps={totals.totalSteps}
        onSelectBracket={onJumpToBracket}
      />

      {/* Next Objective & Vault Watchlist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section
          aria-label="Next objective"
          className={`lg:col-span-7 ${SKYBORNE_SURFACES.card} p-6 flex flex-col justify-between space-y-5`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#38BDF8]">
                Next Priority 1 Objective
              </span>
              {nextObjective && (
                <span className="font-mono tabular-nums text-xs text-[#CBD5E1]">
                  {nextObjective.bracket.levelRangeLabel} · Quest Lv.{' '}
                  {nextObjective.step.questLevel}
                </span>
              )}
            </div>

            {nextObjective ? (
              !nextObjective.isSpoilerHidden ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                      {nextObjective.step.title}
                    </h2>
                    {nextObjective.step.isMissable && (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium ${SKYBORNE_BADGES.warning}`}
                      >
                        <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                        <span>Missable</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#CBD5E1]/80">
                    {nextObjective.step.zoneName} · {nextObjective.step.zoneLoopTag}
                    {nextObjective.step.coordinates
                      ? ` · ${nextObjective.step.coordinates}`
                      : ''}
                  </p>

                  <ul className="space-y-1.5 text-sm text-[#CBD5E1] leading-relaxed list-disc list-inside">
                    {nextObjective.step.objectives.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>

                  {nextObjective.step.isMissable && nextObjective.step.missableWarning && (
                    <div
                      className={`rounded-md p-2.5 flex items-start gap-2 text-xs ${SKYBORNE_BADGES.warning}`}
                    >
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{nextObjective.step.missableWarning}</span>
                    </div>
                  )}

                  <div className="border-t border-[#38BDF8]/15 pt-3 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#34D399]">
                        Priority 2 WPvP Opener ({nextObjective.step.wpvpProtocol.threatLevel})
                      </span>
                      <span className="text-[#38BDF8] font-medium">{wpvpPostureLabel}</span>
                    </div>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      {nextObjective.step.wpvpProtocol.openerPriority}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 py-2">
                  <div className="flex items-center gap-2 text-[#8B5CF6]">
                    <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold">
                      {nextObjective.bracket.lockedCodeName}
                    </span>
                  </div>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    This bracket is currently sealed behind a Spoiler Shield so zone names and
                    breadcrumbs stay hidden until you unlock it in the Completionist Guide.
                  </p>
                </div>
              )
            ) : (
              <div className="space-y-2 py-4">
                <div className="flex items-center gap-2 text-[#34D399]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span className="font-display text-lg font-semibold">
                    Year 25 ADP Chronicle Complete
                  </span>
                </div>
                <p className="text-sm text-[#CBD5E1]">
                  Every quest bracket from Zephras Isle through Forever Level 60 End Game is
                  complete.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#38BDF8]/15 pt-4">
            {nextObjective && !nextObjective.isSpoilerHidden && (
              <button
                type="button"
                onClick={() => onToggleStep(nextObjective.step.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#34D399] hover:bg-[#10B981] text-[#040714] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Mark Step Complete</span>
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                nextObjective
                  ? onJumpToBracket(nextObjective.bracket.id)
                  : onNavigate('completionist')
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A1128] border border-[#38BDF8]/25 hover:border-[#38BDF8]/60 text-xs font-medium text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Inspect in Completionist Guide</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Vault & Curative Watchlist */}
        <section
          aria-label="Vault watchlist"
          className={`lg:col-span-5 ${SKYBORNE_SURFACES.card} p-6 flex flex-col justify-between space-y-5`}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4 border-b border-[#38BDF8]/15 pb-4">
              <div className="w-14 h-14 rounded-lg overflow-hidden border border-[#38BDF8]/25 bg-[#020308] shrink-0">
                {!crestImgError ? (
                  <img
                    src={CODEX_CREST_SRC}
                    alt="High Order Skyborne Rogue Vault Crest"
                    referrerPolicy="no-referrer"
                    onError={() => setCrestImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-[#38BDF8]" aria-hidden="true" />
                  </div>
                )}
              </div>
              <div className="min-w-0 space-y-0.5">
                <p className="text-xs text-[#38BDF8] font-medium">Vault &amp; Survival Stack</p>
                <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  {acquiredVaultCount}/{liveVault.length} Relics · {survivalStack.unlockedCount}/
                  {survivalStack.totalCount} Buffs
                </h2>
                <p className="text-xs font-mono tabular-nums text-[#CBD5E1]/85">
                  Potions {survivalStack.firstAidMatrix.healingPotionsUnlocked}/6 · AV{' '}
                  {survivalStack.firstAidMatrix.antiVenomsUnlocked}/4 · OOC{' '}
                  {survivalStack.firstAidMatrix.poulticesUnlocked}/4 /{' '}
                  {survivalStack.firstAidMatrix.tourniquetsUnlocked}/3
                </p>
              </div>
            </div>

            {missablePendingCount > 0 && (
              <p className="text-xs text-[#FBBF24]">
                {missablePendingCount} missable Vault track(s) still pending acquisition.
              </p>
            )}

            <ul className="divide-y divide-[#38BDF8]/10">
              {sortedVaultWatch.map((item) => (
                <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => onJumpToBracket(item.targetBracketId)}
                    className="w-full text-left flex items-start justify-between gap-3 group"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors truncate">
                          {item.title}
                        </span>
                        {item.missable && !item.isCompleted && (
                          <span className="text-[11px] font-medium text-[#FBBF24] shrink-0">
                            · Missable
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#CBD5E1]/80 truncate">{item.effectSummary}</p>
                    </div>
                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 pt-0.5 ${
                        item.isCompleted ? 'text-[#34D399]' : 'text-[#CBD5E1]'
                      }`}
                    >
                      {item.isCompleted ? 'Secured' : 'Pending'}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('completionist')}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#0A1128] border border-[#38BDF8]/25 hover:border-[#38BDF8]/60 text-xs font-medium text-[#F8FAFC] transition-colors"
          >
            <span>Manage Full Vault Checklist</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </section>
      </div>

      {/* Live Milestones Table */}
      <section aria-label="Live bracket milestones" className={`${SKYBORNE_SURFACES.card} p-6 space-y-4`}>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between border-b border-[#38BDF8]/15 pb-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              Live Bracket Milestones
            </h2>
            <p className="text-xs text-[#CBD5E1]/80">
              {totals.unlockedCount} of {QUEST_BRACKETS.length} brackets unlocked · Sealed
              brackets protect zone names automatically
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('lore')}
            className="text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC] inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Read Year 25 ADP Lore Timeline</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#38BDF8]/15 text-xs text-[#CBD5E1]/80">
                <th className="py-2.5 pr-4 font-medium">Bracket</th>
                <th className="py-2.5 pr-4 font-medium">Zone Scope</th>
                <th className="py-2.5 pr-4 font-medium">Status</th>
                <th className="py-2.5 pr-4 font-medium text-right">Steps</th>
                <th className="py-2.5 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#38BDF8]/10 text-sm">
              {QUEST_BRACKETS.map((bracket, idx) => {
                const point = graphPoints[idx];
                const isCompleted = point.totalCount > 0 && point.completedCount === point.totalCount;
                const safeTitle = getSafeBracketHeading(bracket, state.unlockedBracketIds);
                return (
                  <tr key={bracket.id} className="hover:bg-[#0A1128]/60 transition-colors">
                    <td className="py-3 pr-4 font-mono tabular-nums text-xs font-medium text-[#38BDF8] whitespace-nowrap">
                      {bracket.levelRangeLabel}
                    </td>
                    <td className="py-3 pr-4 text-[#F8FAFC]">{safeTitle}</td>
                    <td className="py-3 pr-4 whitespace-nowrap">
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#34D399] font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Completed</span>
                        </span>
                      ) : !point.isUnlocked ? (
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#8B5CF6] font-medium">
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Spoiler Sealed</span>
                        </span>
                      ) : (
                        <span className="text-xs text-[#CBD5E1]">Active Route</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono tabular-nums text-xs text-[#CBD5E1] whitespace-nowrap">
                      {point.completedCount}/{point.totalCount} ({point.percent}%)
                    </td>
                    <td className="py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onJumpToBracket(bracket.id)}
                        className="text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC]"
                      >
                        {!point.isUnlocked ? 'View Gate' : 'Open'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}