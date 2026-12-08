import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Gamepad2,
  Layers,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Wrench,
} from 'lucide-react';
import {
  ADDON_RULE_SPECS,
  CLIENT_1601_KNOWN_QUIRKS,
  CLIENT_CVAR_COMMANDS,
  COMPANION_ADDON_RECOMMENDATIONS,
  DEFAULT_SETUP_PROFILE,
  GAMESIR_BINDING_RULES,
  SAFE_ROGUE_MACROS,
} from '../data/setupData';
import { SETUP_GUIDE_CHAPTERS, USER_ADDON_INVENTORY } from '../data/addonCodexData';
import { AddonInventoryMatrix } from '../components/AddonInventoryMatrix';
import { SKYBORNE_BADGES, SKYBORNE_SURFACES } from '../theme/skyborneTheme';
import type {
  AddonAuditFixFlags,
  InputDeviceMode,
  SetupProfileConfig,
  WpvpPosture,
} from '../types/chronicle';
import {
  calculateSpellQueueWindow,
  evaluateEnvironmentReadiness,
  getSetupCodexSummary,
} from '../utils/chronicleLogic';

interface SetupGuidePageProps {
  setupProfile: SetupProfileConfig;
  completedSetupStepIds: string[];
  focusedChapterNumber: number | null;
  onClearFocusedChapter: () => void;
  onUpdateProfile: (updater: (prev: SetupProfileConfig) => SetupProfileConfig) => void;
  onToggleAuditFix: (flag: keyof AddonAuditFixFlags) => void;
  onVerifyAllAuditFixes: () => void;
  onToggleSetupStep: (setupStepId: string) => void;
}

interface AuditFixSpec {
  flag: keyof AddonAuditFixFlags;
  addonName: string;
  title: string;
  impactDetail: string;
  commandHint: string;
}

const AUDIT_FIX_SPECS: AuditFixSpec[] = [
  {
    flag: 'enemyNameplatesAlwaysOnV',
    addonName: 'Spy Forever & KaydeesPockets',
    title: 'Enemy Nameplates (V) Always ON',
    impactDetail:
      'Client 1.60.1 closes combat log access to addons. Enemy Nameplates must stay ON so Spy Forever and KaydeesPockets detect hostiles and Pickpocket targets at 41 yards.',
    commandHint: 'Press V in-game · /console nameplateShowEnemies 1',
  },
  {
    flag: 'leatrixAutoQuestDisabled',
    addonName: 'Leatrix_Plus',
    title: 'Automate Quests Strictly OFF',
    impactDetail:
      'Protects Rare Book, Northshire Hammer, and Missable quest reward choices from being auto-accepted or auto-completed ahead of DialogueUI + Spoken.',
    commandHint: '/ltp -> Quests -> Automate Quests OFF',
  },
  {
    flag: 'attTooltipTrimmed',
    addonName: 'AllTheThings',
    title: 'Trim Duplicate Tooltips & Hide MiniList in WPvP',
    impactDetail:
      'Prevents ATT, Questie, and OneForAll from injecting triple objective lines into tooltips and keeps the ATT MiniList out of WPvP sightlines.',
    commandHint: '/att -> Tooltips -> Disable Quest Overlap',
  },
  {
    flag: 'btwQuestsMapPinsHidden',
    addonName: 'BtWQuests',
    title: 'Hide World Map Exclamation Pins',
    impactDetail:
      'Lets Questie own World Map quest pins cleanly while keeping BtWQuests available on-demand as a chain prerequisite browser.',
    commandHint: '/btwquests -> Uncheck World Map Pins',
  },
  {
    flag: 'chronicleMapLayersHidden',
    addonName: 'ForeverChronicle',
    title: 'Keep Map Discovery Layers Hidden',
    impactDetail:
      'Avoids pin collisions with GatherLite/Questie and prevents ForeverChronicle from overwriting your active TomTom / Questie waypoint.',
    commandHint: '/fc -> Map Filters OFF',
  },
  {
    flag: 'dialogueEnhancedHideDisabled',
    addonName: 'DialogueUI',
    title: 'Enhanced Hide UI Disabled',
    impactDetail:
      'Prevents UI.TopLevelParentShown taint errors when switching between GameSir Nova 2 Lite gamepad interaction and NPC dialogue frames.',
    commandHint: 'DialogueUI Options -> Enhanced Hide UI OFF',
  },
  {
    flag: 'kaydeesPocketsV112Plus',
    addonName: 'KaydeesPockets',
    title: 'v1.1.2+ (Latest v1.1.7-R) Combat Tooltip Fix Verified',
    impactDetail:
      'Older versions trigger Blizzard blocked-tooltip UI errors during sudden WPvP combat transitions after Pickpocketing humanoids.',
    commandHint: '/kp version && /kp test',
  },
  {
    flag: 'dbmVpvemConflictCleared',
    addonName: 'DBM-VPVEM',
    title: 'Legacy Standalone Voice Folder Cleared',
    impactDetail:
      'Confirms deprecated standalone DBM-VPVEM folder is not duplicating DBM-Core / DBM-SoundEventsPack boss voice alerts.',
    commandHint: '/dbm -> Spoken Alerts',
  },
];

type SetupPageTab = 'tuner' | 'codex' | 'inventory';

export function SetupGuidePage({
  setupProfile,
  completedSetupStepIds,
  focusedChapterNumber,
  onClearFocusedChapter,
  onUpdateProfile,
  onToggleAuditFix,
  onVerifyAllAuditFixes,
  onToggleSetupStep,
}: SetupGuidePageProps) {
  const [activeTab, setActiveTab] = useState<SetupPageTab>('tuner');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [manualCopyBox, setManualCopyBox] = useState<{ label: string; text: string } | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const codexSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (focusedChapterNumber === null) return;
    const idx = SETUP_GUIDE_CHAPTERS.findIndex((c) => c.chapterNumber === focusedChapterNumber);
    if (idx >= 0) {
      setActiveTab('codex');
      setActiveChapterIdx(idx);
      window.requestAnimationFrame(() => {
        codexSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    onClearFocusedChapter();
  }, [focusedChapterNumber, onClearFocusedChapter]);

  const spellQueueWindow = useMemo(
    () => calculateSpellQueueWindow(setupProfile.pingMs),
    [setupProfile.pingMs]
  );

  const readiness = useMemo(
    () => evaluateEnvironmentReadiness(setupProfile),
    [setupProfile]
  );

  const codexSummary = useMemo(
    () => getSetupCodexSummary(completedSetupStepIds),
    [completedSetupStepIds]
  );

  const liveCvars = useMemo(() => {
    const dist = setupProfile.rogueTuning.nameplateMaxDistance;
    return CLIENT_CVAR_COMMANDS.map((cmd) => {
      if (cmd.startsWith('/console SpellQueueWindow')) {
        return `/console SpellQueueWindow ${spellQueueWindow}`;
      }
      if (cmd.startsWith('/console nameplateMaxDistance')) {
        return `/console nameplateMaxDistance ${dist}`;
      }
      if (cmd.startsWith('/console nameplatePlayerMaxDistance')) {
        return `/console nameplatePlayerMaxDistance ${dist}`;
      }
      return cmd;
    });
  }, [spellQueueWindow, setupProfile.rogueTuning.nameplateMaxDistance]);

  const syncChapter1Snippets = useCallback(
    (rawText: string) => {
      const dist = setupProfile.rogueTuning.nameplateMaxDistance;
      return rawText
        .replace(/\/console SpellQueueWindow \d+/g, `/console SpellQueueWindow ${spellQueueWindow}`)
        .replace(/\/console nameplateMaxDistance \d+/g, `/console nameplateMaxDistance ${dist}`)
        .replace(
          /\/console nameplatePlayerMaxDistance \d+/g,
          `/console nameplatePlayerMaxDistance ${dist}`
        );
    },
    [spellQueueWindow, setupProfile.rogueTuning.nameplateMaxDistance]
  );

  const nextIncompleteChapterIdx = useMemo(() => {
    return SETUP_GUIDE_CHAPTERS.findIndex((chap) =>
      chap.configurationSteps.some((step) => !completedSetupStepIds.includes(step.id))
    );
  }, [completedSetupStepIds]);

  const activeChapter = SETUP_GUIDE_CHAPTERS[activeChapterIdx] ?? SETUP_GUIDE_CHAPTERS[0];

  const trySyncExecCopy = (text: string): boolean => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    } finally {
      document.body.removeChild(textarea);
    }
    return ok;
  };

  const handleCopy = async (key: string, text: string, label = 'Console / Macro Snippet') => {
    let copied = trySyncExecCopy(text);

    if (!copied && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    if (copied) {
      setManualCopyBox(null);
      setCopiedKey(key);
      copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 1800);
    } else {
      setCopiedKey(null);
      setManualCopyBox({ label, text });
    }
  };

  const spyUnflaggedScan = setupProfile.rogueTuning.spyScanWhileUnflagged ?? false;

  return (
    <div className="space-y-8">
      {manualCopyBox && (
        <div
          role="region"
          aria-label="Manual Clipboard Fallback"
          className="rounded-lg bg-[#0A1128] border border-[#38BDF8] p-4 space-y-2"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold text-[#38BDF8]">
              Iframe clipboard blocked — Press Ctrl+C (or Cmd+C) to copy {manualCopyBox.label}:
            </p>
            <button
              type="button"
              onClick={() => setManualCopyBox(null)}
              className="text-xs text-[#CBD5E1] hover:text-[#F8FAFC]"
            >
              Close
            </button>
          </div>
          <textarea
            readOnly
            autoFocus
            rows={Math.min(8, manualCopyBox.text.split('\n').length + 1)}
            value={manualCopyBox.text}
            onFocus={(e) => e.currentTarget.select()}
            onClick={(e) => e.currentTarget.select()}
            className="w-full rounded bg-[#020308] border border-slate-700/70 p-2.5 font-mono text-xs text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8]"
          />
        </div>
      )}

      {/* Header & Top-Level View Tabs */}
      <section className={`${SKYBORNE_SURFACES.card} p-6 sm:p-8 space-y-5`}>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#38BDF8] font-medium">
              <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Client {setupProfile.clientVersion} Tactical Profile</span>
              <span aria-hidden="true" className="text-[#CBD5E1]/50">
                ·
              </span>
              <span
                className={`font-mono tabular-nums ${
                  readiness.readinessScore >= 90
                    ? 'text-[#34D399]'
                    : readiness.readinessScore >= 68
                      ? 'text-[#FBBF24]'
                      : 'text-[#F87171]'
                }`}
              >
                Readiness {readiness.readinessScore}% ({readiness.statusLabel})
              </span>
              <span aria-hidden="true" className="text-[#CBD5E1]/50">
                ·
              </span>
              <span className="font-mono tabular-nums text-[#CBD5E1]">
                {readiness.resolvedFixesCount}/{readiness.totalFixFlagsCount} Audit Fixes ·{' '}
                {codexSummary.completedSteps}/{codexSummary.totalSteps} Codex Steps
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC]">
              Setup Guide, 12-Chapter Codex &amp; 65-AddOn Audit
            </h1>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Every tuner control and audit flag syncs cleanly in both directions—driving Overview
              readiness and WPvP/Missable gates inside the Completionist Guide.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onUpdateProfile(() => DEFAULT_SETUP_PROFILE)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0A1128] border border-[#38BDF8]/25 hover:border-[#38BDF8]/60 text-xs font-medium text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>
        </div>

        {/* Active Readiness Advisories Summary */}
        {readiness.warnings.length > 0 && (
          <div className="rounded-lg bg-[#0A1128] border border-[#FBBF24]/35 p-4 space-y-2">
            <p className="text-xs font-semibold text-[#FBBF24] flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Active Setup Advisories ({readiness.warnings.length})</span>
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1 text-xs text-[#CBD5E1] list-disc list-inside">
              {readiness.warnings.map((warning) => (
                <li key={warning} className="leading-relaxed">
                  {warning}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div
          className="border-t border-[#38BDF8]/15 pt-4 flex flex-wrap items-center justify-between gap-3"
          role="tablist"
          aria-label="Setup Guide Views"
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'tuner'}
              onClick={() => setActiveTab('tuner')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'tuner'
                  ? 'bg-[#38BDF8] text-[#040714]'
                  : 'bg-[#0A1128] border border-[#38BDF8]/25 text-[#CBD5E1] hover:text-[#F8FAFC]'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Live Tuner &amp; Audit Fixes</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'codex'}
              onClick={() => setActiveTab('codex')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'codex'
                  ? 'bg-[#38BDF8] text-[#040714]'
                  : 'bg-[#0A1128] border border-[#38BDF8]/25 text-[#CBD5E1] hover:text-[#F8FAFC]'
              }`}
            >
              <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>12-Chapter Codex ({codexSummary.completedChapters}/{codexSummary.totalChapters})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'inventory'}
              onClick={() => setActiveTab('inventory')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'inventory'
                  ? 'bg-[#38BDF8] text-[#040714]'
                  : 'bg-[#0A1128] border border-[#38BDF8]/25 text-[#CBD5E1] hover:text-[#F8FAFC]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>65-AddOn Matrix ({USER_ADDON_INVENTORY.length})</span>
            </button>
          </div>

          <span className="font-mono tabular-nums text-xs text-[#CBD5E1]">
            SpellQueueWindow {spellQueueWindow} ms · {setupProfile.rogueTuning.nameplateMaxDistance} yd Plates
          </span>
        </div>
      </section>

      {activeTab === 'tuner' && (
        <div className="space-y-8">
          {/* Latency & Controller Calibration */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className={`lg:col-span-6 ${SKYBORNE_SURFACES.card} p-6 space-y-5`}>
              <div className="space-y-1">
                <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Latency &amp; SpellQueueWindow Calibration
                </h2>
                <p className="text-xs text-[#CBD5E1]">
                  Client {setupProfile.clientVersion} formula:{' '}
                  <code className="font-mono text-[#38BDF8]">SpellQueueWindow = pingMs + 100</code>
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="ping-input" className="text-sm font-medium text-[#F8FAFC]">
                    Realm Latency (pingMs)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="ping-input"
                      type="number"
                      min={20}
                      max={600}
                      value={setupProfile.pingMs}
                      onChange={(e) => {
                        const nextPing = Math.max(20, Math.min(600, Number(e.target.value) || 20));
                        onUpdateProfile((prev) => ({ ...prev, pingMs: nextPing }));
                      }}
                      className="w-24 rounded-lg bg-[#020308] border border-slate-700/70 px-3 py-1.5 text-right font-mono tabular-nums text-sm text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8]"
                    />
                    <span className="text-xs text-[#CBD5E1]">ms</span>
                  </div>
                </div>

                <input
                  aria-label="Realm Latency Slider"
                  type="range"
                  min={20}
                  max={350}
                  step={5}
                  value={setupProfile.pingMs}
                  onChange={(e) => {
                    const nextPing = Number(e.target.value);
                    onUpdateProfile((prev) => ({ ...prev, pingMs: nextPing }));
                  }}
                  className="w-full accent-[#38BDF8] cursor-pointer"
                />

                <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#CBD5E1]/80">
                  <span>20 ms</span>
                  <span>Baseline: 150 ms</span>
                  <span>350 ms</span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#CBD5E1]">
                    Live 1.60.1 Console CVar Script (SQW {spellQueueWindow} ·{' '}
                    {setupProfile.rogueTuning.nameplateMaxDistance} yd)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('cvars', liveCvars.join('\n'), 'Full 1.60.1 CVar Script')
                    }
                    className="inline-flex items-center gap-1 text-xs text-[#38BDF8] hover:text-[#7DD3FC] whitespace-nowrap"
                  >
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>{copiedKey === 'cvars' ? 'Copied Script' : 'Copy CVars'}</span>
                  </button>
                </div>
                <pre className={`${SKYBORNE_SURFACES.codeBlock} p-3 overflow-x-auto`}>
                  {liveCvars.join('\n')}
                </pre>
              </div>
            </div>

            {/* Controller & Analog Guard */}
            <div className={`lg:col-span-6 ${SKYBORNE_SURFACES.card} p-6 space-y-5`}>
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                    GameSir Nova 2 Lite &amp; WPvP Posture
                  </h2>
                  <p className="text-xs text-[#CBD5E1]">
                    Hardware D-Pad paddles with{' '}
                    <code className="font-mono text-[#34D399]">allowMouseoverMacros</code> locked
                    false
                  </p>
                </div>
                <Gamepad2 className="w-5 h-5 text-[#38BDF8] shrink-0" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="input-mode-select"
                    className="block text-xs font-medium text-[#CBD5E1]"
                  >
                    Input Mode
                  </label>
                  <select
                    id="input-mode-select"
                    value={setupProfile.inputMode}
                    onChange={(e) =>
                      onUpdateProfile((prev) => ({
                        ...prev,
                        inputMode: e.target.value as InputDeviceMode,
                      }))
                    }
                    className="w-full rounded-lg bg-[#020308] border border-slate-700/70 px-3 py-2 text-xs text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8]"
                  >
                    <option value="gamesir-nova-2-lite">GameSir Nova 2 Lite</option>
                    <option value="keyboard-mouse">Keyboard &amp; Mouse</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="wpvp-posture-select"
                    className="block text-xs font-medium text-[#CBD5E1]"
                  >
                    WPvP Posture
                  </label>
                  <select
                    id="wpvp-posture-select"
                    value={setupProfile.wpvpPosture}
                    onChange={(e) =>
                      onUpdateProfile((prev) => ({
                        ...prev,
                        wpvpPosture: e.target.value as WpvpPosture,
                      }))
                    }
                    className="w-full rounded-lg bg-[#020308] border border-slate-700/70 px-3 py-2 text-xs text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8]"
                  >
                    <option value="ambush-first">Ambush First</option>
                    <option value="counter-gank-ready">Counter-Gank Ready</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label htmlFor="l4-mapping" className="block text-xs font-medium text-[#CBD5E1]">
                    L4 Back Paddle Mapping
                  </label>
                  <input
                    id="l4-mapping"
                    type="text"
                    value={setupProfile.l4Mapping}
                    onChange={(e) =>
                      onUpdateProfile((prev) => ({ ...prev, l4Mapping: e.target.value }))
                    }
                    className="w-full rounded-lg bg-[#020308] border border-slate-700/70 px-3 py-1.5 text-xs font-mono text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="r4-mapping" className="block text-xs font-medium text-[#CBD5E1]">
                    R4 Back Paddle Mapping
                  </label>
                  <input
                    id="r4-mapping"
                    type="text"
                    value={setupProfile.r4Mapping}
                    onChange={(e) =>
                      onUpdateProfile((prev) => ({ ...prev, r4Mapping: e.target.value }))
                    }
                    className="w-full rounded-lg bg-[#020308] border border-slate-700/70 px-3 py-1.5 text-xs font-mono text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-[#020308] border border-slate-700/70 p-4 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium text-[#F8FAFC]">
                      Zero [@mouseover] Macros Enforced
                    </span>
                  </div>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">
                    Locked off in Client 1.60.1 due to the analog stick hover bug. Use Focus/Target
                    macros only (view templates in Codex Chapter 3).
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap shrink-0 ${SKYBORNE_BADGES.emerald}`}
                >
                  Locked Safe
                </span>
              </div>
            </div>
          </section>

          {/* Addon Priority Stack & Spy Tuning */}
          <section className={`${SKYBORNE_SURFACES.card} p-6 space-y-5`}>
            <div className="space-y-1 border-b border-[#38BDF8]/15 pb-4">
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                Addon Priority &amp; Rogue WPvP Tuning
              </h2>
              <p className="text-xs text-[#CBD5E1]">
                Questie (1st) &gt; OneForAll (2nd) &gt; RareScanner (3rd), plus Spy Forever 41 yd
                radar and NugEnergy vs FiveSecondRule / Narcissus_GamePad guards.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {ADDON_RULE_SPECS.map((spec) => {
                let toggleState = false;
                let handleToggle: () => void = () => {};

                if (spec.id === 'addon-questie') {
                  toggleState = setupProfile.addonPriority.questie;
                  handleToggle = () =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      addonPriority: {
                        ...prev.addonPriority,
                        questie: !prev.addonPriority.questie,
                      },
                    }));
                } else if (spec.id === 'addon-oneforall') {
                  toggleState = setupProfile.addonPriority.oneForAll;
                  handleToggle = () =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      addonPriority: {
                        ...prev.addonPriority,
                        oneForAll: !prev.addonPriority.oneForAll,
                      },
                    }));
                } else if (spec.id === 'addon-rarescanner') {
                  toggleState = setupProfile.addonPriority.rareScanner;
                  handleToggle = () =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      addonPriority: {
                        ...prev.addonPriority,
                        rareScanner: !prev.addonPriority.rareScanner,
                      },
                    }));
                } else if (spec.id === 'addon-spy-forever') {
                  toggleState = setupProfile.rogueTuning.spyForeverEnabled;
                  handleToggle = () =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      rogueTuning: {
                        ...prev.rogueTuning,
                        spyForeverEnabled: !prev.rogueTuning.spyForeverEnabled,
                      },
                    }));
                } else if (spec.id === 'addon-nugenergy') {
                  toggleState = setupProfile.rogueTuning.nugEnergyEnabled;
                  handleToggle = () =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      rogueTuning: {
                        ...prev.rogueTuning,
                        nugEnergyEnabled: !prev.rogueTuning.nugEnergyEnabled,
                      },
                    }));
                } else if (spec.id === 'addon-fivesecondrule') {
                  toggleState = setupProfile.rogueTuning.fiveSecondRuleDisabled;
                  handleToggle = () =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      rogueTuning: {
                        ...prev.rogueTuning,
                        fiveSecondRuleDisabled: !prev.rogueTuning.fiveSecondRuleDisabled,
                      },
                    }));
                } else if (spec.id === 'addon-narcissus-gamepad') {
                  toggleState = setupProfile.rogueTuning.narcissusGamePadDisabled;
                  handleToggle = () =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      rogueTuning: {
                        ...prev.rogueTuning,
                        narcissusGamePadDisabled: !prev.rogueTuning.narcissusGamePadDisabled,
                      },
                    }));
                }

                const isMustBeOff = spec.recommendedState === 'strictly-off';

                return (
                  <div
                    key={spec.id}
                    className="rounded-lg bg-[#0A1128] border border-[#38BDF8]/15 p-4 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {spec.priorityRank && (
                          <span className="font-mono text-[#38BDF8] font-semibold">
                            #{spec.priorityRank}
                          </span>
                        )}
                        <span className="text-sm font-semibold text-[#F8FAFC]">{spec.name}</span>
                        <span className="text-[#CBD5E1]/75">{spec.versionNote}</span>
                      </div>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed">{spec.rationale}</p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={toggleState}
                      aria-label={`Toggle ${spec.name}`}
                      onClick={handleToggle}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        toggleState
                          ? 'bg-[#34D399] text-[#040714]'
                          : isMustBeOff
                            ? 'bg-[#F87171] text-[#040714]'
                            : 'bg-[#020308] border border-slate-700/70 text-[#CBD5E1]'
                      }`}
                    >
                      {isMustBeOff
                        ? toggleState
                          ? 'Confirmed Off'
                          : 'Conflict On'
                        : toggleState
                          ? 'Enabled'
                          : 'Disabled'}
                    </button>
                  </div>
                );
              })}

              {/* Spy Unflagged Scan & 41yd Nameplate Distance */}
              <div className="rounded-lg bg-[#020308] border border-slate-700/70 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-[#F8FAFC]">
                    Spy Forever: Scan While Unflagged
                  </p>
                  <p className="text-xs text-[#CBD5E1]/80">
                    Uncheck <code className="font-mono text-[#38BDF8]">Disable Spy when not flagged for PvP</code> in{' '}
                    <code className="font-mono text-[#38BDF8]">/spy</code>
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={spyUnflaggedScan}
                  aria-label="Toggle Spy Scan While Unflagged"
                  onClick={() =>
                    onUpdateProfile((prev) => ({
                      ...prev,
                      rogueTuning: {
                        ...prev.rogueTuning,
                        spyScanWhileUnflagged: !(prev.rogueTuning.spyScanWhileUnflagged ?? false),
                      },
                    }))
                  }
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    spyUnflaggedScan
                      ? 'bg-[#34D399] text-[#040714]'
                      : 'bg-[#FBBF24] text-[#040714]'
                  }`}
                >
                  {spyUnflaggedScan ? 'Always Scanning' : 'Uncheck in /spy'}
                </button>
              </div>

              <div className="rounded-lg bg-[#020308] border border-slate-700/70 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:col-span-2">
                <div className="space-y-0.5">
                  <label htmlFor="nameplate-dist" className="text-sm font-medium text-[#F8FAFC]">
                    Nameplate Radar Distance (nameplateMaxDistance &amp; nameplatePlayerMaxDistance)
                  </label>
                  <p className="text-xs text-[#CBD5E1]/80">
                    Set both to <span className="font-mono text-[#38BDF8]">41</span> yards (player
                    default is 40yd) for Spy Forever {setupProfile.rogueTuning.spyForeverVersion}.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <input
                    id="nameplate-dist"
                    type="number"
                    min={10}
                    max={60}
                    value={setupProfile.rogueTuning.nameplateMaxDistance}
                    onChange={(e) => {
                      const val = Math.max(10, Math.min(60, Number(e.target.value) || 41));
                      onUpdateProfile((prev) => ({
                        ...prev,
                        rogueTuning: { ...prev.rogueTuning, nameplateMaxDistance: val },
                      }));
                    }}
                    className="w-20 rounded bg-[#0A1128] border border-slate-700/70 px-2.5 py-1.5 text-right font-mono tabular-nums text-sm text-[#F8FAFC]"
                  />
                  {setupProfile.rogueTuning.nameplateMaxDistance !== 41 && (
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateProfile((prev) => ({
                          ...prev,
                          rogueTuning: { ...prev.rogueTuning, nameplateMaxDistance: 41 },
                        }))
                      }
                      className="px-2.5 py-1.5 rounded bg-[#38BDF8] text-[#040714] text-xs font-semibold whitespace-nowrap"
                    >
                      Lock 41 yd
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 8-Point AddOn Conflict & Hygiene Checkboxes */}
          <section
            aria-label="65-addon hygiene audit fixes"
            className={`${SKYBORNE_SURFACES.card} p-6 space-y-5`}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#38BDF8]/15 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#38BDF8] font-medium">
                  <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Hygiene Audit Flags</span>
                </div>
                <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                  8-Point AddOn Conflict Verification ({readiness.resolvedFixesCount}/
                  {readiness.totalFixFlagsCount})
                </h2>
                <p className="text-xs text-[#CBD5E1]">
                  Checking an item here automatically syncs its linked Setup Codex chapter step and
                  clears Overview / Completionist advisories.
                </p>
              </div>

              {readiness.resolvedFixesCount < readiness.totalFixFlagsCount && (
                <button
                  type="button"
                  onClick={onVerifyAllAuditFixes}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#34D399] hover:bg-[#10B981] text-[#040714] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Verify All {AUDIT_FIX_SPECS.length} Fixes</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {AUDIT_FIX_SPECS.map((spec) => {
                const isVerified = setupProfile.auditFixes[spec.flag];
                return (
                  <label
                    key={spec.flag}
                    className={`rounded-lg border p-4 flex items-start justify-between gap-4 cursor-pointer transition-colors ${
                      isVerified
                        ? 'bg-[#0A1128]/80 border-[#34D399]/40'
                        : 'bg-[#0A1128] border-[#FBBF24]/30 hover:border-[#FBBF24]/60'
                    }`}
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-[#38BDF8]">
                          {spec.addonName}
                        </span>
                        <span aria-hidden="true" className="text-[#CBD5E1]/50">
                          ·
                        </span>
                        <span className="font-semibold text-[#F8FAFC]">{spec.title}</span>
                      </div>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed">{spec.impactDetail}</p>
                      <p className="font-mono text-[11px] text-[#38BDF8]">{spec.commandHint}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 pt-0.5">
                      <span
                        className={`text-xs font-semibold whitespace-nowrap ${
                          isVerified ? 'text-[#34D399]' : 'text-[#FBBF24]'
                        }`}
                      >
                        {isVerified ? 'Verified' : 'Needs Fix'}
                      </span>
                      <input
                        type="checkbox"
                        checked={isVerified}
                        aria-label={`Verify ${spec.addonName} ${spec.title}`}
                        onChange={() => onToggleAuditFix(spec.flag)}
                        className="h-4 w-4 rounded accent-[#34D399] cursor-pointer"
                      />
                    </div>
                  </label>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {activeTab === 'codex' && (
        <section
          ref={codexSectionRef}
          aria-label="12-chapter setup codex"
          className={`${SKYBORNE_SURFACES.card} p-6 space-y-5 scroll-mt-24`}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-[#38BDF8]/15 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#38BDF8] font-medium">
                <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  Chapter {activeChapter.chapterNumber} of {SETUP_GUIDE_CHAPTERS.length}
                </span>
              </div>
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                12-Chapter Setup Codex
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {nextIncompleteChapterIdx >= 0 && nextIncompleteChapterIdx !== activeChapterIdx && (
                <button
                  type="button"
                  onClick={() => setActiveChapterIdx(nextIncompleteChapterIdx)}
                  className="px-3 py-1.5 rounded-lg bg-[#0A1128] border border-[#38BDF8]/30 hover:border-[#38BDF8] text-xs font-medium text-[#38BDF8] whitespace-nowrap self-start sm:self-auto"
                >
                  Jump to Ch. {SETUP_GUIDE_CHAPTERS[nextIncompleteChapterIdx].chapterNumber}
                </button>
              )}

              <div className="w-full lg:w-72 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                  <span className="text-[#CBD5E1]">Codex Progress</span>
                  <span className="text-[#34D399]">
                    {codexSummary.completedSteps}/{codexSummary.totalSteps} steps (
                    {codexSummary.percent}%)
                  </span>
                </div>
                <div
                  className="h-2 w-full rounded-full bg-[#020308] border border-[#38BDF8]/20 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={codexSummary.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="12-Chapter Setup Codex completion progress"
                >
                  <div
                    className="h-full bg-[#34D399] transition-all duration-300"
                    style={{ width: `${codexSummary.percent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Chapter Quick Jump (hidden on desktop where Sidebar is shown) */}
          <div
            className="flex lg:hidden flex-wrap items-center gap-1.5"
            role="navigation"
            aria-label="Chapter Index Quick Jump"
          >
            {SETUP_GUIDE_CHAPTERS.map((chap, idx) => {
              const isActive = idx === activeChapterIdx;
              const chapStatus = codexSummary.chapters[idx];
              const allDone = chapStatus?.isComplete ?? false;

              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setActiveChapterIdx(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`px-2.5 py-1 rounded-md font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#38BDF8] text-[#040714]'
                      : allDone
                        ? 'bg-[#0A1128] border border-[#34D399]/50 text-[#34D399]'
                        : 'bg-[#0A1128] border border-[#38BDF8]/20 text-[#CBD5E1]'
                  }`}
                >
                  Ch. {chap.chapterNumber}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Chapter Index Sidebar (Desktop) */}
            <nav
              aria-label="Setup Codex Chapters"
              className="hidden lg:block lg:col-span-4 space-y-1.5"
            >
              {SETUP_GUIDE_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeChapterIdx;
                const chapStatus = codexSummary.chapters[idx];
                const doneCount = chapStatus?.completedSteps ?? 0;
                const allDone = chapStatus?.isComplete ?? false;

                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => setActiveChapterIdx(idx)}
                    className={`w-full text-left rounded-lg border p-3 transition-colors flex items-start justify-between gap-3 ${
                      isActive
                        ? 'bg-[#0A1128] border-[#38BDF8] text-[#F8FAFC]'
                        : 'bg-[#0A1128]/50 border-[#38BDF8]/15 hover:border-[#38BDF8]/40 text-[#CBD5E1]'
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-[11px] font-mono text-[#38BDF8]">
                        Chapter {chap.chapterNumber} · {chap.targetAudienceTag}
                      </p>
                      <p className="text-xs font-semibold leading-snug">{chap.title}</p>
                    </div>
                    <span
                      className={`font-mono tabular-nums text-[11px] whitespace-nowrap shrink-0 ${
                        allDone ? 'text-[#34D399]' : 'text-[#CBD5E1]/80'
                      }`}
                    >
                      {doneCount}/{chap.configurationSteps.length}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Active Paginated Chapter Detail */}
            <div className="lg:col-span-8">
              <article className="rounded-lg bg-[#0A1128] border border-[#38BDF8]/20 p-5 sm:p-6 space-y-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-[#38BDF8]/15 pb-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#38BDF8] font-mono">
                      <span>Chapter {activeChapter.chapterNumber}</span>
                      <span aria-hidden="true" className="text-[#CBD5E1]/50">
                        ·
                      </span>
                      <span>{activeChapter.targetAudienceTag}</span>
                      <span aria-hidden="true" className="text-[#CBD5E1]/50">
                        ·
                      </span>
                      <span>~{activeChapter.estimatedSetupMinutes} min</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                      {activeChapter.title}
                    </h3>
                    <p className="text-xs text-[#CBD5E1]">{activeChapter.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={activeChapterIdx === 0}
                      onClick={() => setActiveChapterIdx((i) => Math.max(0, i - 1))}
                      aria-label="Previous Chapter"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#020308] border border-[#38BDF8]/25 hover:border-[#38BDF8] disabled:opacity-40 disabled:pointer-events-none text-xs font-medium text-[#F8FAFC]"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      disabled={activeChapterIdx === SETUP_GUIDE_CHAPTERS.length - 1}
                      onClick={() =>
                        setActiveChapterIdx((i) =>
                          Math.min(SETUP_GUIDE_CHAPTERS.length - 1, i + 1)
                        )
                      }
                      aria-label="Next Chapter"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#020308] border border-[#38BDF8]/25 hover:border-[#38BDF8] disabled:opacity-40 disabled:pointer-events-none text-xs font-medium text-[#F8FAFC]"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm text-[#CBD5E1] leading-relaxed">
                  {activeChapter.overviewParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {activeChapter.criticalWarnings.length > 0 && (
                  <div className={`${SKYBORNE_BADGES.warning} rounded-lg p-3.5 space-y-1.5`}>
                    <p className="text-xs font-semibold flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Critical Client 1.60.1 Warnings</span>
                    </p>
                    <ul className="space-y-1 text-xs list-disc list-inside">
                      {activeChapter.criticalWarnings.map((w) => (
                        <li key={w}>{w}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Chapter Configuration Checklist */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider">
                    Configuration Checklist
                  </h4>
                  <ul className="space-y-2.5">
                    {activeChapter.configurationSteps.map((step) => {
                      const isDone = completedSetupStepIds.includes(step.id);
                      const linkedFlagValue = step.linkedAuditFlag
                        ? setupProfile.auditFixes[step.linkedAuditFlag]
                        : null;
                      const syncedSnippet =
                        step.commandSnippet && activeChapter.id === 'chap-1'
                          ? syncChapter1Snippets(step.commandSnippet)
                          : step.commandSnippet;

                      return (
                        <li
                          key={step.id}
                          className={`rounded-lg border p-3.5 space-y-2.5 ${
                            isDone
                              ? 'bg-[#020308] border-[#34D399]/45'
                              : 'bg-[#020308] border-slate-700/70'
                          }`}
                        >
                          <div className="flex flex-col gap-3">
                            <label className="flex items-start gap-2.5 cursor-pointer min-w-0">
                              <input
                                type="checkbox"
                                checked={isDone}
                                onChange={() => onToggleSetupStep(step.id)}
                                className="mt-1 h-4 w-4 rounded accent-[#34D399] cursor-pointer shrink-0"
                              />
                              <span className="space-y-1 min-w-0">
                                <span
                                  className={`text-sm font-medium block ${
                                    isDone ? 'text-[#34D399]' : 'text-[#F8FAFC]'
                                  }`}
                                >
                                  {step.label}
                                </span>
                                <span className="text-xs text-[#CBD5E1] block leading-relaxed">
                                  {step.detail}
                                </span>
                              </span>
                            </label>

                            {(syncedSnippet ||
                              (step.linkedAuditFlag && linkedFlagValue !== null)) && (
                              <div className="flex flex-wrap items-center gap-2 pl-6 min-w-0 max-w-full">
                                {syncedSnippet && (
                                  <button
                                    type="button"
                                    onClick={() => handleCopy(step.id, syncedSnippet, step.label)}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0A1128] border border-[#38BDF8]/25 hover:border-[#38BDF8] font-mono text-[11px] text-[#38BDF8] text-left max-w-full break-all"
                                  >
                                    <Copy className="w-3 h-3 shrink-0" aria-hidden="true" />
                                    <span>
                                      {copiedKey === step.id
                                        ? 'Copied'
                                        : syncedSnippet.replace(/\n/g, ' · ')}
                                    </span>
                                  </button>
                                )}
                                {step.linkedAuditFlag && linkedFlagValue !== null && (
                                  <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0A1128] border border-[#38BDF8]/25 text-[11px] font-medium text-[#F8FAFC] cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={linkedFlagValue}
                                      onChange={() => onToggleAuditFix(step.linkedAuditFlag!)}
                                      className="h-3.5 w-3.5 rounded accent-[#34D399] cursor-pointer"
                                    />
                                    <span
                                      className={
                                        linkedFlagValue ? 'text-[#34D399]' : 'text-[#FBBF24]'
                                      }
                                    >
                                      {linkedFlagValue
                                        ? 'Audit Flag Synced'
                                        : 'Verify Linked Audit Flag'}
                                    </span>
                                  </label>
                                )}
                              </div>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Chapter 2: Hardware Rules & Known 1.60.1 Quirks */}
                {activeChapter.id === 'chap-2' && (
                  <div className="space-y-5 pt-2">
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider flex items-center gap-1.5">
                        <Gamepad2 className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                        <span>GameSir Nova 2 Lite Hardware Rules</span>
                      </h4>
                      <div className="space-y-2.5">
                        {GAMESIR_BINDING_RULES.map((rule) => (
                          <div
                            key={rule.id}
                            className="rounded-lg bg-[#020308] border border-slate-700/70 p-3.5 space-y-1"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="font-semibold text-[#F8FAFC]">
                                {rule.controlLabel}
                              </span>
                              <span className="font-mono text-[#38BDF8]">{rule.bindingTarget}</span>
                            </div>
                            <p className="text-xs text-[#CBD5E1] leading-relaxed">
                              {rule.rogueRole}
                            </p>
                            <p className="text-[11px] text-[#34D399]">{rule.bugSafetyNote}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider flex items-center gap-1.5">
                        <ShieldAlert className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
                        <span>Confirmed Client 1.60.1 Quirks &amp; Workarounds</span>
                      </h4>
                      <div className="space-y-2.5">
                        {CLIENT_1601_KNOWN_QUIRKS.map((quirk) => (
                          <div
                            key={quirk.id}
                            className={`rounded-lg p-3.5 space-y-1 border ${
                              quirk.severity === 'critical'
                                ? 'bg-[#020308] border-[#F87171]/40'
                                : 'bg-[#020308] border-[#FBBF24]/35'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="font-semibold text-[#F8FAFC]">{quirk.title}</span>
                              <span
                                className={`font-mono text-[11px] uppercase ${
                                  quirk.severity === 'critical'
                                    ? 'text-[#F87171]'
                                    : 'text-[#FBBF24]'
                                }`}
                              >
                                {quirk.severity}
                              </span>
                            </div>
                            <p className="text-xs text-[#CBD5E1] leading-relaxed">
                              {quirk.symptom}
                            </p>
                            <p className="text-[11px] text-[#34D399] leading-relaxed">
                              Workaround: {quirk.workaround}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Chapter 3: Full Controller-Safe Rogue Macro Suite */}
                {activeChapter.id === 'chap-3' && (
                  <div className="space-y-2.5 pt-2">
                    <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider">
                      Controller-Safe Client 1.60.1 Rogue Macros ({SAFE_ROGUE_MACROS.length})
                    </h4>
                    <div className="space-y-3">
                      {SAFE_ROGUE_MACROS.map((macro) => (
                        <div
                          key={macro.id}
                          className="rounded-lg bg-[#020308] border border-slate-700/70 p-4 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#F8FAFC]">
                              {macro.title}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopy(macro.id, macro.command, macro.title)}
                              className="inline-flex items-center gap-1 text-xs text-[#38BDF8] hover:text-[#7DD3FC]"
                            >
                              <Copy className="w-3 h-3" aria-hidden="true" />
                              <span>{copiedKey === macro.id ? 'Copied' : 'Copy'}</span>
                            </button>
                          </div>
                          <p className="text-[11px] text-[#CBD5E1]/85">{macro.purpose}</p>
                          <pre className="font-mono text-xs text-[#CBD5E1] overflow-x-auto whitespace-pre-wrap bg-[#0A1128] rounded p-2.5 border border-[#38BDF8]/15">
                            {macro.command}
                          </pre>
                          <p className="text-[11px] text-[#FBBF24]">{macro.forbiddenPatternNote}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Chapter 4: Embedded 65-Module Inventory Audit */}
                {activeChapter.id === 'chap-4' && <AddonInventoryMatrix embedded />}

                {/* Chapter 5: Complementary Forever 1.60.1 AddOns */}
                {activeChapter.id === 'chap-5' && (
                  <div className="space-y-2.5 pt-2">
                    <h4 className="text-xs font-semibold text-[#F8FAFC] uppercase tracking-wider">
                      Optional Forever 1.60.1 Companion AddOns
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {COMPANION_ADDON_RECOMMENDATIONS.map((addon) => (
                        <div
                          key={addon.id}
                          className="rounded-lg bg-[#020308] border border-slate-700/70 p-3.5 space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[#F8FAFC]">{addon.name}</span>
                            <span className="font-mono text-[11px] text-[#34D399]">
                              {addon.statusTag}
                            </span>
                          </div>
                          <p className="text-xs text-[#CBD5E1] leading-relaxed">{addon.summary}</p>
                          <p className="text-[11px] text-[#38BDF8]">{addon.synergyNote}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeChapter.consoleOrMacroBlock && (
                  <div className="space-y-2">
                    {(() => {
                      const syncedBlock =
                        activeChapter.id === 'chap-1'
                          ? syncChapter1Snippets(activeChapter.consoleOrMacroBlock)
                          : activeChapter.consoleOrMacroBlock;
                      return (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-[#CBD5E1]">
                              {activeChapter.id === 'chap-1'
                                ? `Live-Synced Chapter Console Block (${setupProfile.pingMs}ms ping · ${setupProfile.rogueTuning.nameplateMaxDistance}yd)`
                                : 'Chapter Console / Macro Block'}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(
                                  `${activeChapter.id}-block`,
                                  syncedBlock,
                                  `Chapter ${activeChapter.chapterNumber} Block`
                                )
                              }
                              className="inline-flex items-center gap-1 text-xs text-[#38BDF8] hover:text-[#7DD3FC]"
                            >
                              <Copy className="w-3 h-3" aria-hidden="true" />
                              <span>
                                {copiedKey === `${activeChapter.id}-block`
                                  ? 'Copied'
                                  : 'Copy Block'}
                              </span>
                            </button>
                          </div>
                          <pre className={`${SKYBORNE_SURFACES.codeBlock} p-3 overflow-x-auto`}>
                            {syncedBlock}
                          </pre>
                        </>
                      );
                    })()}
                  </div>
                )}

                {/* Paginated Chapter Footer Controls */}
                <div className="border-t border-[#38BDF8]/15 pt-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled={activeChapterIdx === 0}
                    onClick={() => setActiveChapterIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#020308] border border-[#38BDF8]/25 hover:border-[#38BDF8] disabled:opacity-40 disabled:pointer-events-none text-xs font-medium text-[#F8FAFC]"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous Chapter</span>
                  </button>

                  <span className="font-mono tabular-nums text-xs text-[#CBD5E1]">
                    Chapter {activeChapter.chapterNumber} / {SETUP_GUIDE_CHAPTERS.length}
                  </span>

                  <button
                    type="button"
                    disabled={activeChapterIdx === SETUP_GUIDE_CHAPTERS.length - 1}
                    onClick={() =>
                      setActiveChapterIdx((i) =>
                        Math.min(SETUP_GUIDE_CHAPTERS.length - 1, i + 1)
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#38BDF8] hover:bg-[#0EA5E9] disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold text-[#040714]"
                  >
                    <span>Next Chapter</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'inventory' && (
        <section aria-label="Dedicated 65-module addon audit view" className="space-y-4">
          <AddonInventoryMatrix />
        </section>
      )}
    </div>
  );
}