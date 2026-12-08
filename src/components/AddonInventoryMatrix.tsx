import { useMemo, useState } from 'react';
import { Layers, Search } from 'lucide-react';
import { USER_ADDON_INVENTORY } from '../data/addonCodexData';
import { SKYBORNE_BADGES, SKYBORNE_SURFACES } from '../theme/skyborneTheme';
import type { AddonAuditStatus, AddonSuiteGroup } from '../types/chronicle';

interface AddonInventoryMatrixProps {
  embedded?: boolean;
}

const SUITE_GROUPS: AddonSuiteGroup[] = [
  'Combat & DBM',
  'Questing & Completionist',
  'WPvP, Nameplates & Rogue',
  'Immersion, Audio & Photo',
  'Loot, Economy & QoL',
  'Diagnostics & Blizzard Base',
];

const AUDIT_STATUS_META: Record<
  AddonAuditStatus,
  { label: string; badgeClass: string; textClass: string }
> = {
  optimal: {
    label: 'Optimal',
    badgeClass: SKYBORNE_BADGES.emerald,
    textClass: 'text-[#34D399]',
  },
  'fix-required': {
    label: 'Fix Required',
    badgeClass: SKYBORNE_BADGES.warning,
    textClass: 'text-[#FBBF24]',
  },
  'conflict-watch': {
    label: 'Conflict Watch',
    badgeClass: SKYBORNE_BADGES.violet,
    textClass: 'text-[#C4B5FD]',
  },
  'intentionally-disabled': {
    label: 'Intentionally Disabled',
    badgeClass: SKYBORNE_BADGES.cyan,
    textClass: 'text-[#38BDF8]',
  },
};

export function AddonInventoryMatrix({ embedded = false }: AddonInventoryMatrixProps) {
  const [addonQuery, setAddonQuery] = useState('');
  const [suiteFilter, setSuiteFilter] = useState<'all' | AddonSuiteGroup>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | AddonAuditStatus>('all');

  const statusCounts = useMemo(() => {
    return {
      total: USER_ADDON_INVENTORY.length,
      optimal: USER_ADDON_INVENTORY.filter((a) => a.auditStatus === 'optimal').length,
      fixRequired: USER_ADDON_INVENTORY.filter((a) => a.auditStatus === 'fix-required').length,
      conflictWatch: USER_ADDON_INVENTORY.filter((a) => a.auditStatus === 'conflict-watch').length,
      disabled: USER_ADDON_INVENTORY.filter((a) => a.auditStatus === 'intentionally-disabled')
        .length,
    };
  }, []);

  const suiteCounts = useMemo(() => {
    const counts: Record<AddonSuiteGroup, number> = {
      'Combat & DBM': 0,
      'Questing & Completionist': 0,
      'WPvP, Nameplates & Rogue': 0,
      'Immersion, Audio & Photo': 0,
      'Loot, Economy & QoL': 0,
      'Diagnostics & Blizzard Base': 0,
    };
    for (const item of USER_ADDON_INVENTORY) {
      counts[item.suiteGroup] += 1;
    }
    return counts;
  }, []);

  const filteredAddons = useMemo(() => {
    const q = addonQuery.trim().toLowerCase();
    return USER_ADDON_INVENTORY.filter((item) => {
      if (suiteFilter !== 'all' && item.suiteGroup !== suiteFilter) return false;
      if (statusFilter !== 'all' && item.auditStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        item.folderName.toLowerCase().includes(q) ||
        item.roleSummary.toLowerCase().includes(q) ||
        item.recommendedAction.toLowerCase().includes(q) ||
        item.conflictOrPatchNote.toLowerCase().includes(q) ||
        (item.slashCommand ? item.slashCommand.toLowerCase().includes(q) : false)
      );
    });
  }, [addonQuery, suiteFilter, statusFilter]);

  return (
    <div
      className={
        embedded
          ? 'rounded-lg bg-[#020308] border border-[#38BDF8]/20 p-4 sm:p-5 space-y-4'
          : `${SKYBORNE_SURFACES.card} p-6 space-y-5`
      }
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between border-b border-[#38BDF8]/15 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-[#38BDF8] font-medium">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>_forever_\Interface\AddOns Complete Audit</span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F8FAFC]">
            {statusCounts.total}-Module AddOn Inventory Matrix
          </h3>
          <p className="text-xs text-[#CBD5E1]">
            {statusCounts.optimal} Optimal · {statusCounts.fixRequired} Fix Required ·{' '}
            {statusCounts.conflictWatch} Conflict Watch · {statusCounts.disabled} Intentionally
            Disabled
          </p>
        </div>

        <p className="font-mono tabular-nums text-xs text-[#CBD5E1]">
          Showing {filteredAddons.length} of {statusCounts.total} modules
        </p>
      </div>

      {/* Search & Status Filter */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-7 relative">
          <Search
            className="w-4 h-4 text-[#CBD5E1]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search 65-module addon inventory"
            value={addonQuery}
            onChange={(e) => setAddonQuery(e.target.value)}
            placeholder="Search by folder, slash command, role, or conflict note..."
            className="w-full rounded-lg bg-[#0A1128] border border-slate-700/70 pl-9 pr-3 py-2 text-xs text-[#F8FAFC] placeholder:text-[#CBD5E1]/50 focus:outline-none focus:border-[#38BDF8]"
          />
        </div>

        <div className="md:col-span-5">
          <select
            aria-label="Filter by Audit Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | AddonAuditStatus)}
            className="w-full rounded-lg bg-[#0A1128] border border-slate-700/70 px-3 py-2 text-xs text-[#F8FAFC] focus:outline-none focus:border-[#38BDF8]"
          >
            <option value="all">All Audit Statuses ({statusCounts.total})</option>
            <option value="fix-required">Fix Required ({statusCounts.fixRequired})</option>
            <option value="conflict-watch">Conflict Watch ({statusCounts.conflictWatch})</option>
            <option value="optimal">Optimal ({statusCounts.optimal})</option>
            <option value="intentionally-disabled">
              Intentionally Disabled ({statusCounts.disabled})
            </option>
          </select>
        </div>
      </div>

      {/* Suite Filter Pills */}
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label="Filter AddOn Inventory by Suite"
      >
        <button
          type="button"
          onClick={() => setSuiteFilter('all')}
          aria-pressed={suiteFilter === 'all'}
          className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
            suiteFilter === 'all'
              ? 'bg-[#38BDF8] text-[#040714]'
              : 'bg-[#0A1128] text-[#CBD5E1] hover:text-[#F8FAFC] border border-[#38BDF8]/20'
          }`}
        >
          All Suites ({statusCounts.total})
        </button>
        {SUITE_GROUPS.map((group) => (
          <button
            key={group}
            type="button"
            onClick={() => setSuiteFilter(group)}
            aria-pressed={suiteFilter === group}
            className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              suiteFilter === group
                ? 'bg-[#38BDF8] text-[#040714]'
                : 'bg-[#0A1128] text-[#CBD5E1] hover:text-[#F8FAFC] border border-[#38BDF8]/20'
            }`}
          >
            {group} ({suiteCounts[group]})
          </button>
        ))}
      </div>

      {/* Inventory Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#38BDF8]/15 text-xs text-[#CBD5E1]/80">
              <th className="py-2.5 pr-4 font-medium">Folder &amp; State</th>
              <th className="py-2.5 pr-4 font-medium">Suite</th>
              <th className="py-2.5 pr-4 font-medium">Audit Status</th>
              <th className="py-2.5 pr-4 font-medium">Recommended Action</th>
              <th className="py-2.5 font-medium">Role &amp; 1.60.1 Compatibility Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#38BDF8]/10 text-xs">
            {filteredAddons.map((item) => {
              const statusMeta = AUDIT_STATUS_META[item.auditStatus];
              return (
                <tr key={item.id} className="hover:bg-[#0A1128]/70 align-top">
                  <td className="py-3 pr-4 whitespace-nowrap">
                    <p className="font-mono font-semibold text-[#F8FAFC]">{item.folderName}</p>
                    <p
                      className={`text-[11px] ${
                        item.currentState === 'enabled' ? 'text-[#34D399]' : 'text-[#CBD5E1]/70'
                      }`}
                    >
                      {item.currentState === 'enabled' ? 'Enabled' : 'Disabled'}
                      {item.slashCommand ? ` · ${item.slashCommand}` : ''}
                    </p>
                  </td>
                  <td className="py-3 pr-4 text-[#CBD5E1] whitespace-nowrap">{item.suiteGroup}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[11px] font-medium ${statusMeta.badgeClass}`}
                    >
                      {statusMeta.label}
                    </span>
                  </td>
                  <td className={`py-3 pr-4 font-medium min-w-[180px] ${statusMeta.textClass}`}>
                    {item.recommendedAction}
                  </td>
                  <td className="py-3 text-[#CBD5E1] min-w-[240px] space-y-1">
                    <p className="text-[#F8FAFC]/90">{item.roleSummary}</p>
                    <p className="text-[11px] text-[#CBD5E1]/75 leading-relaxed">
                      {item.conflictOrPatchNote}
                    </p>
                  </td>
                </tr>
              );
            })}
            {filteredAddons.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-xs text-[#CBD5E1]/75">
                  No addon folders matched your current search or filter criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
