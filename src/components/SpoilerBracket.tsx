import type { ReactNode } from 'react';
import { Eye, Lock, ShieldAlert } from 'lucide-react';
import { SKYBORNE_BADGES, SKYBORNE_SURFACES } from '../theme/skyborneTheme';
import type { QuestBracket, QuestBracketId } from '../types/chronicle';
import { getSafeBracketHeading } from '../utils/chronicleLogic';

interface SpoilerBracketProps {
  bracket: QuestBracket;
  isUnlocked: boolean;
  completedCount: number;
  totalCount: number;
  onUnlock: (bracketId: QuestBracketId) => void;
  onLock: (bracketId: QuestBracketId) => void;
  children: ReactNode;
}

export function SpoilerBracket({
  bracket,
  isUnlocked,
  completedCount,
  totalCount,
  onUnlock,
  onLock,
  children,
}: SpoilerBracketProps) {
  const isGated = bracket.spoilerProtected && !isUnlocked;
  const heading = getSafeBracketHeading(bracket, isUnlocked ? [bracket.id] : []);

  if (isGated) {
    return (
      <section
        aria-label={`${bracket.levelRangeLabel} spoiler locked bracket`}
        data-testid={`spoiler-locked-${bracket.id}`}
        className={`${SKYBORNE_SURFACES.spoilerLocked} p-6`}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#8B5CF6]">
              <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-medium">Spoiler Shield Active</span>
              <span aria-hidden="true" className="text-[#CBD5E1]/60">
                ·
              </span>
              <span className="font-mono tabular-nums text-[#CBD5E1]">
                {bracket.levelRangeLabel}
              </span>
              <span aria-hidden="true" className="text-[#CBD5E1]/60">
                ·
              </span>
              <span className="font-mono tabular-nums text-[#CBD5E1]">
                {completedCount}/{totalCount} steps complete
              </span>
            </div>

            <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">{heading}</h3>

            <p className="text-sm text-[#CBD5E1] max-w-2xl leading-relaxed">
              Zone names, breadcrumb targets, and profession stops remain hidden to protect
              discovery. Unlock this bracket when you are ready to enter {bracket.levelRangeLabel}.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onUnlock(bracket.id)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-[#F8FAFC] text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Unlock {bracket.levelRangeLabel}</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label={heading}
      data-testid={`spoiler-unlocked-${bracket.id}`}
      className={`${SKYBORNE_SURFACES.card} p-6 space-y-6`}
    >
      <div className="flex flex-col gap-4 border-b border-[#38BDF8]/15 pb-5 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#CBD5E1]">
            <span className="font-mono tabular-nums text-[#38BDF8] font-medium">
              {bracket.levelRangeLabel}
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1]/50">
              ·
            </span>
            <span className="font-mono tabular-nums text-[#34D399]">
              {completedCount}/{totalCount} completed
            </span>
          </div>
          <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">{heading}</h3>
          <p className="text-sm text-[#CBD5E1] max-w-3xl leading-relaxed">{bracket.loopOverview}</p>
        </div>

        {bracket.spoilerProtected ? (
          <button
            type="button"
            onClick={() => onLock(bracket.id)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${SKYBORNE_BADGES.violet} hover:border-[#8B5CF6]`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" aria-hidden="true" />
            <span>Re-seal Spoiler</span>
          </button>
        ) : (
          <span className="text-xs font-medium text-[#34D399] whitespace-nowrap shrink-0">
            Starter Sanctuary
          </span>
        )}
      </div>

      {children}
    </section>
  );
}
