import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Copy,
  Download,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Upload,
  Wind,
} from 'lucide-react';
import { QUEST_BRACKETS } from '../data/questPathData';
import { VAULT_WATCH_ITEMS } from '../data/vaultData';
import { SpoilerBracket } from '../components/SpoilerBracket';
import { SKYBORNE_BADGES, SKYBORNE_SURFACES } from '../theme/skyborneTheme';
import type {
  AddonAuditFixFlags,
  ChronicleProgressState,
  QuestBracketId,
  StepCategory,
} from '../types/chronicle';
import {
  buildAdaptedWpvpCallout,
  buildTomTomCommand,
  computeLiveVaultStatus,
  evaluateBracketSetupPreflight,
  evaluateEnvironmentReadiness,
  evaluateStepSetupContext,
  evaluateSurvivalAndBuffStack,
  getSetupCodexSummary,
  sortStepsCompletionistOrder,
} from '../utils/chronicleLogic';

interface CompletionistGuidePageProps {
  state: ChronicleProgressState;
  focusedBracketId: QuestBracketId | null;
  onClearFocusedBracket: () => void;
  onJumpToSetupChapter: (chapterNumber: number) => void;
  onToggleAuditFix: (flag: keyof AddonAuditFixFlags) => void;
  onToggleStep: (stepId: string) => void;
  onToggleVault: (vaultId: string) => void;
  onUnlockBracket: (bracketId: QuestBracketId) => void;
  onLockBracket: (bracketId: QuestBracketId) => void;
  onExportJson: () => string;
  onImportJson: (raw: string) => { ok: boolean; message: string };
  onResetProgress: () => void;
}

type StepFilterGroup = 'all' | 'loops' | 'survival' | 'books-missables' | 'wpvp-breadcrumbs';

const CATEGORY_LABELS: Record<StepCategory, string> = {
  'story-loop': 'Story Loop',
  'camping-101': 'Camping 101',
  'library-book': 'Library Books',
  'cooking-xp': 'Cooking +5% XP',
  'first-aid': 'First Aid',
  'profession-stop': 'Profession Stop',
  missable: 'Missable',
  breadcrumb: 'Breadcrumb',
  'wpvp-readiness': 'WPvP Readiness',
};

function matchesFilter(cat: StepCategory, filter: StepFilterGroup): boolean {
  if (filter === 'all') return true;
  if (filter === 'loops') return cat === 'story-loop';
  if (filter === 'survival') {
    return (
      cat === 'camping-101' ||
      cat === 'cooking-xp' ||
      cat === 'first-aid' ||
      cat === 'profession-stop'
    );
  }
  if (filter === 'books-missables') {
    return cat === 'library-book' || cat === 'missable';
  }
  return cat === 'wpvp-readiness' || cat === 'breadcrumb';
}

export function CompletionistGuidePage({
  state,
  focusedBracketId,
  onClearFocusedBracket,
  onJumpToSetupChapter,
  onToggleAuditFix,
  onToggleStep,
  onToggleVault,
  onUnlockBracket,
  onLockBracket,
  onExportJson,
  onImportJson,
  onResetProgress,
}: CompletionistGuidePageProps) {
  const [stepFilter, setStepFilter] = useState<StepFilterGroup>('all');
  const [backupText, setBackupText] = useState('');
  const [backupStatus, setBackupStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [copiedWayStepId, setCopiedWayStepId] = useState<string | null>(null);
  const [manualWayCopy, setManualWayCopy] = useState<{ title: string; text: string } | null>(null);

  const copyTimerRef = useRef<number | null>(null);
  const bracketRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyTomTom = async (stepId: string, title: string, cmd: string) => {
    let copied = false;
    const textarea = document.createElement('textarea');
    textarea.value = cmd;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, cmd.length);
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      document.body.removeChild(textarea);
    }

    if (!copied && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(cmd);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    if (copied) {
      setManualWayCopy(null);
      setCopiedWayStepId(stepId);
      copyTimerRef.current = window.setTimeout(() => setCopiedWayStepId(null), 1800);
    } else {
      setCopiedWayStepId(null);
      setManualWayCopy({ title, text: cmd });
    }
  };

  useEffect(() => {
    if (!focusedBracketId) return;
    setStepFilter('all');
    const el = bracketRefs.current[focusedBracketId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    onClearFocusedBracket();
  }, [focusedBracketId, onClearFocusedBracket]);

  const { setupProfile } = state;

  const readiness = useMemo(
    () => evaluateEnvironmentReadiness(setupProfile),
    [setupProfile]
  );

  const setupCodex = useMemo(
    () => getSetupCodexSummary(state.completedSetupStepIds),
    [state.completedSetupStepIds]
  );

  const survivalStack = useMemo(
    () => evaluateSurvivalAndBuffStack(state),
    [state]
  );

  const liveVault = useMemo(
    () => computeLiveVaultStatus(VAULT_WATCH_ITEMS, state),
    [state]
  );

  const progressTotals = useMemo(() => {
    const completedSet = new Set(state.completedStepIds);
    const allSteps = QUEST_BRACKETS.flatMap((b) => b.steps);
    const totalSteps = allSteps.length;
    const completedCount = allSteps.filter((s) => completedSet.has(s.id)).length;
    const overallPercent = totalSteps === 0 ? 0 : Math.round((completedCount / totalSteps) * 100);
    return { totalSteps, completedCount, overallPercent };
  }, [state.completedStepIds]);

  const wpvpPostureLabel =
    setupProfile.wpvpPosture === 'ambush-first'
      ? 'Ambush-First'
      : 'Counter-Gank Ready';

  const spyScanUnflaggedActive = setupProfile.rogueTuning.spyScanWhileUnflagged !== false;

  const handlePreviewExport = () => {
    setBackupText(onExportJson());
    setBackupStatus({
      ok: true,
      message: 'Generated live JSON backup snapshot below.',
    });
  };

  const handleDownloadExport = () => {
    const json = onExportJson();
    setBackupText(json);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kinqxelyoz-codex-backup.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setBackupStatus({
      ok: true,
      message: 'Downloaded kinqxelyoz-codex-backup.json.',
    });
  };

  const handleImportSubmit = () => {
    const res = onImportJson(backupText);
    setBackupStatus(res);
  };

  const handleFileUpload = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setBackupText(content);
      setBackupStatus(onImportJson(content));
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-8">
      {/* Header & Single Consolidated Tactical Sync Bar */}
      <section className={`${SKYBORNE_SURFACES.card} p-6 sm:p-8 space-y-5`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#CBD5E1]">
              <span className="text-[#38BDF8] font-medium">
                Priority 1: Lore-Immersive Completionist
              </span>
              <span aria-hidden="true" className="text-[#CBD5E1]/50">
                ·
              </span>
              <span className="text-[#34D399] font-medium">Priority 2: Always Ready for WPvP</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC]">
              Completionist Chronicle &amp; Spoiler-Gated Brackets
            </h1>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Lowest-level-first zone loops covering Zephras Isle, Camping 101, Library Books &amp;
              Northshire Hammer, Cooking +5% XP, First Aid (6 Healing Potions, 4 Anti-Venoms, 4
              out-of-combat Poultices, 3 out-of-combat Tourniquets), Fish Bowl (+8–10% Stats),
              Skinning (+2% Crit / Track Beasts), and Repair Bot checkpoints.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-1 shrink-0">
            <span className="text-xs text-[#CBD5E1]/80">Chronicle Progress</span>
            <span className="font-mono tabular-nums text-2xl font-semibold text-[#38BDF8]">
              {progressTotals.completedCount}/{progressTotals.totalSteps} (
              {progressTotals.overallPercent}%)
            </span>
            <span className="font-mono tabular-nums text-xs text-[#34D399]">
              {survivalStack.unlockedCount}/{survivalStack.totalCount} Buff Tracks Active
            </span>
          </div>
        </div>

        {/* Single Consolidated Setup Sync Strip (Not repeated inside every step) */}
        <div className="border-t border-[#38BDF8]/15 pt-4 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#CBD5E1]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC]">
              {readiness.warnings.length === 0 ? (
                <ShieldCheck className="w-4 h-4 text-[#34D399] shrink-0" aria-hidden="true" />
              ) : (
                <ShieldAlert className="w-4 h-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
              )}
              <span>
                Env {readiness.readinessScore}% ({setupCodex.completedSteps}/
                {setupCodex.totalSteps} Codex)
              </span>
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1]/40">
              ·
            </span>
            <span className="font-mono tabular-nums">
              SQW {readiness.spellQueueWindowMs}ms
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1]/40">
              ·
            </span>
            <span>{wpvpPostureLabel}</span>
            <span aria-hidden="true" className="text-[#CBD5E1]/40">
              ·
            </span>
            <span className="font-mono tabular-nums">
              Spy {setupProfile.rogueTuning.nameplateMaxDistance}yd (
              {spyScanUnflaggedActive ? 'Unflagged ON' : 'Unflagged OFF'})
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1]/40">
              ·
            </span>
            <span>
              {setupProfile.inputMode === 'gamesir-nova-2-lite'
                ? 'GameSir L4/R4 (No @mouseover)'
                : 'KB/M (No @mouseover)'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="inline-flex items-center gap-1 text-[#CBD5E1]">
              <Wind className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Walk on Air · Read Leyline -&gt; !Stealth</span>
            </span>
            {readiness.warnings.length > 0 && (
              <button
                type="button"
                onClick={() => onJumpToSetupChapter(6)}
                className="inline-flex items-center gap-1 text-[#FBBF24] hover:text-[#FDE68A] font-medium whitespace-nowrap"
              >
                <span>{readiness.warnings.length} Advisory</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filter Bar & Bracket Quick-Jump Strip */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Step category filter"
          >
            {[
              { id: 'all' as const, label: 'All Steps' },
              { id: 'loops' as const, label: 'Story Loops' },
              { id: 'survival' as const, label: 'Camping, First Aid & Cooking' },
              { id: 'books-missables' as const, label: 'Books & Missables' },
              { id: 'wpvp-breadcrumbs' as const, label: 'WPvP & Breadcrumbs' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={stepFilter === tab.id}
                onClick={() => setStepFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  stepFilter === tab.id
                    ? 'bg-[#38BDF8] text-[#040714]'
                    : 'bg-[#0A1128] text-[#CBD5E1] hover:text-[#F8FAFC] border border-[#38BDF8]/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-[#CBD5E1]/80">
            Lv. 6–10 through Lv. 60+ End Game remain sealed until unlocked.
          </span>
        </div>

        <nav
          aria-label="Bracket quick jump"
          className="flex flex-wrap items-center gap-1.5 pt-1"
        >
          {QUEST_BRACKETS.map((b) => {
            const unlocked = !b.spoilerProtected || state.unlockedBracketIds.includes(b.id);
            const doneCount = b.steps.filter((s) => state.completedStepIds.includes(s.id)).length;
            const shortLabel = b.id === '1-5' ? 'Lv. 1–5' : b.levelRangeLabel;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() =>
                  bracketRefs.current[b.id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#020308] border border-slate-800 hover:border-[#38BDF8]/50 text-[11px] font-mono tabular-nums text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
              >
                {!unlocked && <Lock className="w-3 h-3 text-[#8B5CF6]" aria-hidden="true" />}
                <span>{shortLabel}</span>
                <span className="text-[#CBD5E1]/60">
                  {doneCount}/{b.steps.length}
                </span>
              </button>
            );
          })}
        </nav>

        {manualWayCopy && (
          <div
            role="region"
            aria-label="Manual TomTom Waypoint Copy"
            className="rounded-lg bg-[#0A1128] border border-[#38BDF8] p-3.5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#38BDF8]">
                Press Ctrl+C (or Cmd+C) to copy TomTom /way pins for {manualWayCopy.title}:
              </p>
              <button
                type="button"
                onClick={() => setManualWayCopy(null)}
                className="text-xs text-[#CBD5E1] hover:text-[#F8FAFC]"
              >
                Close
              </button>
            </div>
            <textarea
              readOnly
              autoFocus
              rows={Math.min(5, manualWayCopy.text.split('\n').length + 1)}
              value={manualWayCopy.text}
              onFocus={(e) => e.currentTarget.select()}
              onClick={(e) => e.currentTarget.select()}
              className="w-full rounded bg-[#020308] border border-slate-700/70 p-2 font-mono text-xs text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8]"
            />
          </div>
        )}
      </div>

      {/* Brackets */}
      <div className="space-y-6">
        {QUEST_BRACKETS.map((bracket) => {
          const isUnlocked =
            !bracket.spoilerProtected || state.unlockedBracketIds.includes(bracket.id);
          const sortedSteps = sortStepsCompletionistOrder(bracket.steps);
          const completedInBracket = sortedSteps.filter((s) =>
            state.completedStepIds.includes(s.id)
          ).length;
          const visibleSteps = sortedSteps.filter((s) => matchesFilter(s.category, stepFilter));
          const preflight = evaluateBracketSetupPreflight(bracket.id, state);
          const firstPendingChap = preflight.pendingCriticalChapters[0] ?? 6;

          return (
            <div
              key={bracket.id}
              ref={(el) => {
                bracketRefs.current[bracket.id] = el;
              }}
              className="scroll-mt-24"
            >
              <SpoilerBracket
                bracket={bracket}
                isUnlocked={isUnlocked}
                completedCount={completedInBracket}
                totalCount={sortedSteps.length}
                onUnlock={onUnlockBracket}
                onLock={onLockBracket}
              >
                <div className="space-y-4">
                  {/* Concise 1-Line Bracket Pre-Flight Notice */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#020308] border border-slate-800 px-3.5 py-2.5 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      {preflight.status === 'ready' ? (
                        <ShieldCheck
                          className="w-4 h-4 text-[#34D399] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <ShieldAlert
                          className={`w-4 h-4 shrink-0 ${
                            preflight.status === 'action-required'
                              ? 'text-[#F87171]'
                              : 'text-[#FBBF24]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span className="text-[#CBD5E1]">{preflight.headline}</span>
                    </div>

                    {preflight.status !== 'ready' && (
                      <button
                        type="button"
                        onClick={() => onJumpToSetupChapter(firstPendingChap)}
                        className="inline-flex items-center gap-1 text-[#38BDF8] hover:text-[#7DD3FC] font-medium whitespace-nowrap shrink-0"
                      >
                        <span>Review Ch. {firstPendingChap}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {visibleSteps.length === 0 ? (
                    <p className="text-xs text-[#CBD5E1]/80 py-2">
                      No steps in this bracket match the selected category filter.
                    </p>
                  ) : (
                    <ul className="space-y-4">
                      {visibleSteps.map((step) => {
                        const done = state.completedStepIds.includes(step.id);
                        const adaptedCallout = buildAdaptedWpvpCallout(step, setupProfile);
                        const stepContext = evaluateStepSetupContext(step, state);
                        const activeBlockers = stepContext.gates.filter(
                          (g) =>
                            g.severity === 'blocker' ||
                            (g.category === 'wpvp-blindspot' &&
                              step.wpvpProtocol.threatLevel !== 'safe-sanctuary')
                        );

                        return (
                          <li
                            key={step.id}
                            className={`rounded-lg border p-5 space-y-4 transition-colors ${
                              done
                                ? 'bg-[#0A1128]/70 border-[#34D399]/50'
                                : 'bg-[#0A1128] border-[#38BDF8]/20'
                            }`}
                          >
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div className="space-y-1.5 min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                  <span className="font-medium text-[#38BDF8]">
                                    {CATEGORY_LABELS[step.category]}
                                  </span>
                                  {step.isMissable && (
                                    <span
                                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-medium ${SKYBORNE_BADGES.warning}`}
                                    >
                                      <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                                      <span>Missable</span>
                                    </span>
                                  )}
                                  <span aria-hidden="true" className="text-[#CBD5E1]/50">
                                    ·
                                  </span>
                                  <span className="font-mono tabular-nums text-[#CBD5E1]">
                                    Quest Lv. {step.questLevel} (Min Lv. {step.minCharacterLevel})
                                  </span>
                                  <span aria-hidden="true" className="text-[#CBD5E1]/50">
                                    ·
                                  </span>
                                  <span className="text-[#CBD5E1]/90">{step.zoneName}</span>
                                  {step.coordinates && (() => {
                                    const wayCmd = buildTomTomCommand(step.zoneName, step.coordinates);
                                    return (
                                      <>
                                        <span aria-hidden="true" className="text-[#CBD5E1]/50">
                                          ·
                                        </span>
                                        <span className="font-mono tabular-nums text-[#CBD5E1]">
                                          {step.coordinates}
                                        </span>
                                        {wayCmd && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              handleCopyTomTom(step.id, step.title, wayCmd)
                                            }
                                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#020308] border border-[#38BDF8]/30 hover:border-[#38BDF8] text-[11px] font-mono text-[#38BDF8] whitespace-nowrap"
                                          >
                                            <Copy className="w-3 h-3" aria-hidden="true" />
                                            <span>
                                              {copiedWayStepId === step.id
                                                ? 'Copied /way'
                                                : 'Copy /way'}
                                            </span>
                                          </button>
                                        )}
                                      </>
                                    );
                                  })()}
                                </div>

                                <h4
                                  className={`font-display text-lg font-semibold ${
                                    done ? 'text-[#34D399]' : 'text-[#F8FAFC]'
                                  }`}
                                >
                                  {step.title}
                                </h4>

                                <p className="text-xs text-[#CBD5E1]/80">
                                  {step.zoneLoopTag}
                                  {step.breadcrumbTarget
                                    ? ` · Next Breadcrumb: ${step.breadcrumbTarget}`
                                    : ''}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => onToggleStep(step.id)}
                                aria-pressed={done}
                                className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                                  done
                                    ? 'bg-[#34D399] text-[#040714]'
                                    : 'bg-[#020308] border border-slate-700/70 hover:border-[#38BDF8] text-[#F8FAFC]'
                                }`}
                              >
                                {done ? (
                                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                ) : (
                                  <Circle className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                                <span>{done ? 'Completed' : 'Mark Done'}</span>
                              </button>
                            </div>

                            {/* Contextual Setup Gate Alert (Only shown when critical for this specific step) */}
                            {!done && activeBlockers.length > 0 && (
                              <div className="space-y-2">
                                {activeBlockers.map((gate) => (
                                  <div
                                    key={gate.id}
                                    className={`rounded-md p-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs ${
                                      gate.severity === 'blocker'
                                        ? SKYBORNE_BADGES.danger
                                        : SKYBORNE_BADGES.warning
                                    }`}
                                  >
                                    <div className="flex items-start gap-2 min-w-0">
                                      <ShieldAlert
                                        className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                        aria-hidden="true"
                                      />
                                      <div className="space-y-0.5 min-w-0">
                                        <p className="font-semibold">{gate.title}</p>
                                        <p className="opacity-95 leading-relaxed">{gate.detail}</p>
                                      </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2 shrink-0 pl-5 sm:pl-0">
                                      {gate.linkedAuditFlag && (
                                        <button
                                          type="button"
                                          onClick={() => onToggleAuditFix(gate.linkedAuditFlag!)}
                                          className="px-2.5 py-1 rounded bg-[#040714] border border-current text-[11px] font-semibold hover:opacity-90 whitespace-nowrap"
                                        >
                                          Confirm Fix
                                        </button>
                                      )}
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onJumpToSetupChapter(gate.targetChapterNumber)
                                        }
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#040714]/80 border border-current text-[11px] font-semibold hover:opacity-90 whitespace-nowrap"
                                      >
                                        <span>Ch. {gate.targetChapterNumber}</span>
                                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Priority 1 Objectives & Missable Note */}
                            <div className="space-y-2.5">
                              <ol className="space-y-1.5 text-sm text-[#CBD5E1] leading-relaxed list-decimal list-inside">
                                {step.objectives.map((obj) => (
                                  <li key={obj}>{obj}</li>
                                ))}
                              </ol>
                              <p className="text-xs text-[#38BDF8]">{step.rewardsAndSynergy}</p>
                              {step.missableWarning && (
                                <div
                                  className={`rounded-md p-2.5 flex items-start gap-2 text-xs ${SKYBORNE_BADGES.warning}`}
                                >
                                  <AlertTriangle
                                    className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{step.missableWarning}</span>
                                </div>
                              )}
                            </div>

                            {/* Priority 2 Step-Specific WPvP Rogue Note */}
                            <div className="border-t border-[#38BDF8]/15 pt-3 space-y-2 text-xs text-[#CBD5E1]">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-semibold text-[#34D399]">
                                  WPvP Protocol ({step.wpvpProtocol.threatLevel})
                                </span>
                                <span className="font-mono text-[11px] text-[#CBD5E1]/80">
                                  Consumables: {step.wpvpProtocol.requiredConsumables.join(' · ')}
                                </span>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 leading-relaxed">
                                <p>
                                  <span className="text-[#F8FAFC] font-medium">Opener: </span>
                                  {step.wpvpProtocol.openerPriority}
                                </p>
                                <p>
                                  <span className="text-[#F8FAFC] font-medium">Escape: </span>
                                  {step.wpvpProtocol.escapePlan}
                                </p>
                              </div>
                              <p className="text-[11px] text-[#CBD5E1]/85 leading-relaxed">
                                <span className="text-[#8B5CF6] font-medium">Radar &amp; Kit: </span>
                                {step.wpvpProtocol.spyAlertNote} ·{' '}
                                <span className="text-[#38BDF8]">
                                  {adaptedCallout.latencyAdvisory}
                                </span>
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </SpoilerBracket>
            </div>
          );
        })}
      </div>

      {/* Vault Checklist */}
      <section aria-label="Codex Vault Checklist" className={`${SKYBORNE_SURFACES.card} p-6 space-y-4`}>
        <div className="flex items-center justify-between border-b border-[#38BDF8]/15 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-[#38BDF8] font-medium">
              <Archive className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Vault Watchlist Sync</span>
            </div>
            <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
              High Order Codex Vault ({liveVault.filter((v) => v.isCompleted).length}/
              {liveVault.length} Secured)
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {liveVault.map((item) => {
            const manuallyAcquired = state.acquiredVaultIds.includes(item.id);
            const autoSyncedFromStep =
              state.completedStepIds.includes(item.linkedStepId) && !manuallyAcquired;

            return (
              <div
                key={item.id}
                className={`rounded-lg border p-4 flex items-start justify-between gap-4 ${
                  item.isCompleted
                    ? 'bg-[#0A1128]/75 border-[#34D399]/50'
                    : 'bg-[#0A1128] border-[#38BDF8]/15'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#F8FAFC]">{item.title}</span>
                    {item.missable && (
                      <span className="text-[11px] font-medium text-[#FBBF24]">· Missable</span>
                    )}
                  </div>
                  <p className="text-xs text-[#CBD5E1]">{item.effectSummary}</p>
                  <p className="text-[11px] text-[#CBD5E1]/75">{item.acquisitionNote}</p>
                </div>

                {autoSyncedFromStep ? (
                  <span
                    title="Automatically secured via linked quest step completion"
                    className="px-3 py-1.5 rounded-md bg-[#34D399]/15 border border-[#34D399]/40 text-[#34D399] text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    Synced via Step
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onToggleVault(item.id)}
                    aria-pressed={manuallyAcquired}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      item.isCompleted
                        ? 'bg-[#34D399] text-[#040714]'
                        : 'bg-[#020308] border border-slate-700/70 hover:border-[#38BDF8] text-[#F8FAFC]'
                    }`}
                  >
                    {item.isCompleted ? 'Secured' : 'Acquire'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* JSON Export / Import Backup */}
      <section
        aria-label="JSON Export and Import Backup"
        className={`${SKYBORNE_SURFACES.card} p-6 space-y-5`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#38BDF8]/15 pb-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              JSON Progress Export &amp; Import Backup
            </h2>
            <p className="text-xs text-[#CBD5E1]">
              Export or restore your SetupProfileConfig, completed Codex chapters, quest steps,
              unlocked brackets, and Vault acquisitions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePreviewExport}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0A1128] border border-[#38BDF8]/25 hover:border-[#38BDF8] text-xs font-medium text-[#F8FAFC] whitespace-nowrap shrink-0"
            >
              <span>Preview JSON</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadExport}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#38BDF8] hover:bg-[#0EA5E9] text-xs font-semibold text-[#040714] whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export Backup</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <label htmlFor="codex-backup-json" className="block text-xs font-medium text-[#CBD5E1]">
            Backup JSON Payload
          </label>
          <textarea
            id="codex-backup-json"
            rows={5}
            value={backupText}
            onChange={(e) => setBackupText(e.target.value)}
            placeholder='Click "Preview JSON" to inspect your current state, or paste a saved JSON backup here...'
            className="w-full rounded-lg bg-[#020308] border border-slate-700/70 p-3 font-mono text-xs text-[#CBD5E1] placeholder:text-[#CBD5E1]/50 focus:outline-none focus:border-[#38BDF8]"
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleImportSubmit}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#34D399] hover:bg-[#10B981] text-xs font-semibold text-[#040714] whitespace-nowrap shrink-0"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restore From JSON</span>
              </button>

              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0A1128] border border-[#38BDF8]/25 hover:border-[#38BDF8] text-xs font-medium text-[#F8FAFC] cursor-pointer whitespace-nowrap shrink-0">
                <span>Upload .json File</span>
                <input
                  type="file"
                  accept="application/json,.json"
                  className="sr-only"
                  onChange={(e) => {
                    handleFileUpload(e.target.files?.[0] ?? null);
                    e.currentTarget.value = '';
                  }}
                />
              </label>
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0A1128] border border-slate-700/70 hover:border-[#F87171] text-xs font-medium text-[#CBD5E1] hover:text-[#F87171] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Chronicle</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    setBackupText('');
                    setBackupStatus({
                      ok: true,
                      message: 'Chronicle progress and setup restored to initial state.',
                    });
                  }}
                  className="px-3 py-1.5 rounded bg-[#F87171] text-[#040714] text-xs font-semibold whitespace-nowrap"
                >
                  Confirm Full Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 rounded bg-[#0A1128] border border-slate-700/70 text-xs text-[#CBD5E1] whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {backupStatus && (
            <p
              role="status"
              className={`text-xs font-medium ${
                backupStatus.ok ? 'text-[#34D399]' : 'text-[#F87171]'
              }`}
            >
              {backupStatus.message}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}