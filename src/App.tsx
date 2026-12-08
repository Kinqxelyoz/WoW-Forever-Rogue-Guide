import { useCallback, useState } from 'react';
import { useChronicleProgress } from './hooks/useChronicleProgress';
import { OverviewPage } from './pages/OverviewPage';
import { SetupGuidePage } from './pages/SetupGuidePage';
import { LoreTimelinePage } from './pages/LoreTimelinePage';
import { CompletionistGuidePage } from './pages/CompletionistGuidePage';
import { SKYBORNE_SURFACES } from './theme/skyborneTheme';
import type { CodexPageId, QuestBracketId } from './types/chronicle';

const NAV_ITEMS: { id: CodexPageId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'setup', label: 'Setup Guide' },
  { id: 'lore', label: 'Lore Timeline' },
  { id: 'completionist', label: 'Completionist' },
];

export default function App() {
  const [activePage, setActivePage] = useState<CodexPageId>('overview');
  const [focusedBracketId, setFocusedBracketId] = useState<QuestBracketId | null>(null);
  const [focusedSetupChapter, setFocusedSetupChapter] = useState<number | null>(null);

  const {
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
  } = useChronicleProgress();

  const handleJumpToBracket = useCallback((bracketId: QuestBracketId) => {
    setFocusedBracketId(bracketId);
    setActivePage('completionist');
  }, []);

  const handleClearFocusedBracket = useCallback(() => {
    setFocusedBracketId(null);
  }, []);

  const handleJumpToSetupChapter = useCallback((chapterNumber: number) => {
    setFocusedSetupChapter(chapterNumber);
    setActivePage('setup');
  }, []);

  const handleClearFocusedSetupChapter = useCallback(() => {
    setFocusedSetupChapter(null);
  }, []);

  return (
    <div className={`${SKYBORNE_SURFACES.appShell} flex flex-col`}>
      {/* Top Bar Contract: [Brand title, one line] — [4 nav links] — [1 primary action] */}
      <header className="md:sticky md:top-0 z-30 border-b border-[#38BDF8]/20 bg-[#0A1128]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActivePage('overview')}
            className="font-display text-lg font-bold tracking-wide text-[#F8FAFC] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            Kinqxelyoz
          </button>

          <nav aria-label="Primary Codex Navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActivePage(item.id)}
                  className={`py-1 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
                    isActive
                      ? 'text-[#F8FAFC] border-[#38BDF8]'
                      : 'text-[#CBD5E1] border-transparent hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setActivePage('completionist')}
            className="px-4 py-2 rounded-lg bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#040714] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            Next Objective
          </button>
        </div>

        <nav
          aria-label="Mobile Codex Navigation"
          className="md:hidden border-t border-[#38BDF8]/15 px-4 py-2 flex items-center gap-4 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setActivePage(item.id)}
                className={`py-1 text-xs font-medium border-b-2 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F8FAFC] border-[#38BDF8]'
                    : 'text-[#CBD5E1] border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activePage === 'overview' && (
          <OverviewPage
            state={state}
            onNavigate={setActivePage}
            onJumpToBracket={handleJumpToBracket}
            onJumpToSetupChapter={handleJumpToSetupChapter}
            onToggleStep={toggleStepCompleted}
          />
        )}

        {activePage === 'setup' && (
          <SetupGuidePage
            setupProfile={state.setupProfile}
            completedSetupStepIds={state.completedSetupStepIds}
            focusedChapterNumber={focusedSetupChapter}
            onClearFocusedChapter={handleClearFocusedSetupChapter}
            onUpdateProfile={updateSetupProfile}
            onToggleAuditFix={toggleAuditFix}
            onVerifyAllAuditFixes={verifyAllAuditFixes}
            onToggleSetupStep={toggleSetupStepCompleted}
          />
        )}

        {activePage === 'lore' && <LoreTimelinePage />}

        {activePage === 'completionist' && (
          <CompletionistGuidePage
            state={state}
            focusedBracketId={focusedBracketId}
            onClearFocusedBracket={handleClearFocusedBracket}
            onJumpToSetupChapter={handleJumpToSetupChapter}
            onToggleAuditFix={toggleAuditFix}
            onToggleStep={toggleStepCompleted}
            onToggleVault={toggleVaultAcquired}
            onUnlockBracket={unlockBracket}
            onLockBracket={lockBracket}
            onExportJson={exportChronicleJson}
            onImportJson={importChronicleJson}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      <footer className="border-t border-[#38BDF8]/15 bg-[#0A1128] py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#CBD5E1]/80">
          <span>Kinqxelyoz, the High Order Skyborne Rogue Codex</span>
          <span>World of Warcraft: Forever · Client 1.60.1 · Year 25 ADP Time Bubble</span>
        </div>
      </footer>
    </div>
  );
}