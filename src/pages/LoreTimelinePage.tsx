import { useMemo, useState } from 'react';
import { BookOpen, Clock, Search, Shield, Wind } from 'lucide-react';
import { LORE_TIMELINE_CAP_NOTE, LORE_TIMELINE_ERAS } from '../data/loreTimelineData';
import { SKYBORNE_SURFACES } from '../theme/skyborneTheme';

export function LoreTimelinePage() {
  const [selectedEraId, setSelectedEraId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleEras = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LORE_TIMELINE_ERAS.filter((era) => {
      if (selectedEraId !== 'all' && era.id !== selectedEraId) return false;
      if (!q) return true;
      const haystack = [
        era.eraLabel,
        era.timeframe,
        era.title,
        era.summary,
        era.skyborneConnection ?? '',
        era.rogueOrderConnection ?? '',
        ...era.keyEvents,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedEraId, searchQuery]);

  return (
    <div className="space-y-8">
      <section className={`${SKYBORNE_SURFACES.card} p-6 sm:p-8 space-y-4`}>
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#38BDF8] font-medium">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Year 25 ADP ("Year 1" Time Bubble)</span>
          <span aria-hidden="true" className="text-[#CBD5E1]/60">
            ·
          </span>
          <span className="text-[#CBD5E1]">World of Warcraft: Forever — Client 1.60.1</span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC]">
          Warcraft Chronicle — Year 25 ADP Archive
        </h1>

        <p className="text-sm text-[#CBD5E1] max-w-3xl leading-relaxed">{LORE_TIMELINE_CAP_NOTE}</p>

        <div className="flex flex-col gap-3 pt-2 lg:flex-row lg:items-center lg:justify-between border-t border-[#38BDF8]/15">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Era filter">
            <button
              type="button"
              role="tab"
              aria-selected={selectedEraId === 'all'}
              onClick={() => setSelectedEraId('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedEraId === 'all'
                  ? 'bg-[#38BDF8] text-[#040714]'
                  : 'bg-[#0A1128] text-[#CBD5E1] hover:text-[#F8FAFC] border border-[#38BDF8]/20'
              }`}
            >
              All Eras
            </button>
            {LORE_TIMELINE_ERAS.map((era) => (
              <button
                key={era.id}
                type="button"
                role="tab"
                aria-selected={selectedEraId === era.id}
                onClick={() => setSelectedEraId(era.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedEraId === era.id
                    ? 'bg-[#38BDF8] text-[#040714]'
                    : 'bg-[#0A1128] text-[#CBD5E1] hover:text-[#F8FAFC] border border-[#38BDF8]/20'
                }`}
              >
                {era.eraLabel}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-[#CBD5E1]/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search chronicle eras and events"
              placeholder="Search Zephras, Dalaran, SI:7..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg bg-[#020308] border border-slate-700/70 pl-9 pr-3 py-1.5 text-xs text-[#F8FAFC] placeholder:text-[#CBD5E1]/60 focus:outline-none focus:border-[#38BDF8]"
            />
          </div>
        </div>
      </section>

      {visibleEras.length === 0 ? (
        <div className={`${SKYBORNE_SURFACES.card} p-8 text-center space-y-3`}>
          <BookOpen className="w-8 h-8 text-[#CBD5E1] mx-auto" aria-hidden="true" />
          <p className="text-sm font-medium text-[#F8FAFC]">
            No chronicle entries match "{searchQuery}".
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedEraId('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-md bg-[#0A1128] border border-[#38BDF8]/20 text-xs font-medium text-[#38BDF8]"
          >
            Clear Timeline Filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {visibleEras.map((era) => {
            const hasConnections = Boolean(era.skyborneConnection || era.rogueOrderConnection);
            return (
              <article
                key={era.id}
                aria-label={`${era.eraLabel}: ${era.title}`}
                className={`${SKYBORNE_SURFACES.card} p-6 sm:p-8 space-y-6`}
              >
                <header className="space-y-2 border-b border-[#38BDF8]/15 pb-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#CBD5E1]">
                    <span className="font-mono font-semibold text-[#38BDF8]">{era.eraLabel}</span>
                    <span aria-hidden="true" className="text-[#CBD5E1]/50">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-[#F8FAFC]">{era.timeframe}</span>
                    <span aria-hidden="true" className="text-[#CBD5E1]/50">
                      ·
                    </span>
                    <span className="text-[#34D399]">Time Bubble Locked</span>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
                    {era.title}
                  </h2>
                  <p className="text-sm text-[#CBD5E1] max-w-3xl leading-relaxed">{era.summary}</p>
                </header>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {era.keyEvents.map((eventText) => (
                    <li
                      key={`${era.id}-${eventText}`}
                      className="rounded-lg bg-[#0A1128] border border-[#38BDF8]/15 p-4 text-xs text-[#CBD5E1] leading-relaxed"
                    >
                      {eventText}
                    </li>
                  ))}
                </ul>

                {/* Strictly omitted in Era I where skyborneConnection and rogueOrderConnection do not exist */}
                {hasConnections && (
                  <div
                    data-testid={`era-connections-${era.id}`}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    {era.skyborneConnection && (
                      <div className={`${SKYBORNE_SURFACES.insetBox} p-4 flex items-start gap-3`}>
                        <Wind className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-[#38BDF8]">
                            High Order Skyborne Connection
                          </p>
                          <p className="text-xs text-[#CBD5E1] leading-relaxed">
                            {era.skyborneConnection}
                          </p>
                        </div>
                      </div>
                    )}

                    {era.rogueOrderConnection && (
                      <div className={`${SKYBORNE_SURFACES.insetBox} p-4 flex items-start gap-3`}>
                        <Shield
                          className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-[#8B5CF6]">
                            Rogue Order Connection
                          </p>
                          <p className="text-xs text-[#CBD5E1] leading-relaxed">
                            {era.rogueOrderConnection}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
