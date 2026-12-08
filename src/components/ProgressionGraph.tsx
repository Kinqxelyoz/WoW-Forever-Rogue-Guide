import { SKYBORNE_SURFACES } from '../theme/skyborneTheme';
import type { BracketProgressPoint, QuestBracketId } from '../types/chronicle';

interface ProgressionGraphProps {
  points: BracketProgressPoint[];
  overallPercent: number;
  completedSteps: number;
  totalSteps: number;
  onSelectBracket: (bracketId: QuestBracketId) => void;
}

function getShortBracketLabel(bracketId: QuestBracketId): string {
  return bracketId === '60-endgame' ? 'Lv. 60+' : `Lv. ${bracketId}`;
}

export function ProgressionGraph({
  points,
  overallPercent,
  completedSteps,
  totalSteps,
  onSelectBracket,
}: ProgressionGraphProps) {
  return (
    <section
      aria-label="Chronicle progression graph"
      className={`${SKYBORNE_SURFACES.card} p-6 space-y-5`}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#38BDF8]/15 pb-4">
        <div>
          <p className="text-xs text-[#38BDF8] font-medium">Chronicle Trajectory</p>
          <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
            Level 1 to Year 25 ADP Progression Graph
          </h2>
        </div>
        <div className="text-left sm:text-right">
          <span className="font-mono tabular-nums text-2xl font-semibold text-[#F8FAFC]">
            {overallPercent}%
          </span>
          <p className="text-xs font-mono tabular-nums text-[#CBD5E1]">
            {completedSteps} of {totalSteps} objectives complete
          </p>
        </div>
      </div>

      <div className="w-full h-2 rounded-full bg-[#020308] overflow-hidden border border-slate-700/70">
        <div
          className="h-full bg-[#38BDF8] transition-all duration-300"
          style={{ width: `${overallPercent}%` }}
        />
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3 pt-1">
        {points.map((point) => {
          const isCompleted = point.totalCount > 0 && point.completedCount === point.totalCount;
          const isLocked = !point.isUnlocked;
          const barColor = isCompleted
            ? 'bg-[#34D399]'
            : isLocked
              ? 'bg-[#8B5CF6]/55'
              : 'bg-[#38BDF8]';

          return (
            <button
              key={point.bracketId}
              type="button"
              onClick={() => onSelectBracket(point.bracketId)}
              title={point.label}
              className="group text-left rounded-lg bg-[#0A1128] border border-[#38BDF8]/20 hover:border-[#38BDF8]/60 p-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono tabular-nums text-xs font-medium text-[#F8FAFC] whitespace-nowrap truncate">
                  {getShortBracketLabel(point.bracketId)}
                </span>
                <span
                  className={`font-mono tabular-nums text-[11px] shrink-0 ${
                    isCompleted
                      ? 'text-[#34D399]'
                      : isLocked
                        ? 'text-[#8B5CF6]'
                        : 'text-[#38BDF8]'
                  }`}
                >
                  {point.percent}%
                </span>
              </div>

              <div className="mt-2.5 h-16 w-full rounded bg-[#020308] border border-slate-700/70 flex items-end p-1">
                <div
                  className={`w-full rounded-sm transition-all duration-300 ${barColor}`}
                  style={{ height: `${Math.max(8, point.percent)}%` }}
                />
              </div>

              <p className="mt-2 text-[11px] text-[#CBD5E1] truncate">
                {isLocked
                  ? 'Spoiler Sealed'
                  : isCompleted
                    ? 'Completed'
                    : `${point.completedCount}/${point.totalCount} Done`}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
