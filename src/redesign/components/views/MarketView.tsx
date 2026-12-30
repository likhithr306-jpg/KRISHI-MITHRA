import { useMemo, useState } from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import { MANDI_ROWS, SAMPLE_BUYERS } from '../../data/krishiData';
import type { MandiRow } from '../../types';
import { MandiPulseGraphic } from '../AgriScenes';

type SortKey = 'commodity' | 'modalPrice' | 'changePct';

interface MarketViewProps {
  marketRows?: MandiRow[];
  sourceLabel?: string;
}

export default function MarketView({
  marketRows = MANDI_ROWS,
  sourceLabel = 'Sample data',
}: MarketViewProps) {
  const [search, setSearch] = useState('');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [sortKey, setSortKey] = useState<SortKey>('commodity');
  const [sortAsc, setSortAsc] = useState(true);

  const districts = useMemo(
    () => ['All', ...Array.from(new Set(marketRows.map((r) => r.district)))],
    [marketRows]
  );

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return marketRows.filter((row) => {
      const matchesDistrict = districtFilter === 'All' || row.district === districtFilter;
      const matchesQuery =
        !q ||
        row.commodity.toLowerCase().includes(q) ||
        row.market.toLowerCase().includes(q) ||
        row.variety.toLowerCase().includes(q);
      return matchesDistrict && matchesQuery;
    }).sort((a, b) => {
      const diff =
        sortKey === 'commodity'
          ? a.commodity.localeCompare(b.commodity)
          : (a[sortKey] ?? 0) - (b[sortKey] ?? 0);
      return sortAsc ? diff : -diff;
    });
  }, [marketRows, search, districtFilter, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(key === 'commodity');
    }
  };

  return (
    <div className="space-y-7">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#144A2D] via-[#1B5E3A] to-[#2F7D52] text-white px-6 py-6 sm:px-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <MandiPulseGraphic />
          <div>
            <p className="text-xs font-medium text-[#FCE394]">
              {sourceLabel} · Buyer contacts are sample listings
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              Mandi Prices &amp; Buyer Directory
            </h1>
          </div>
        </div>
        <div className="rounded-xl bg-white/12 backdrop-blur-sm border border-white/15 px-4 py-3 text-left sm:text-right shrink-0">
          <p className="text-xs text-white/80">Matching mandi lots</p>
          <p className="font-mono text-xl font-semibold tabular-nums text-[#FDE08D]">
            {rows.length} listed
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#647369] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter commodity or APMC yard..."
            className="w-full h-10 pl-9 pr-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-white dark:bg-[#131A16]"
          />
        </div>

        <select
          value={districtFilter}
          onChange={(e) => setDistrictFilter(e.target.value)}
          aria-label="Filter by district"
          className="h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-white dark:bg-[#131A16]"
        >
          {districts.map((dist) => (
            <option key={dist} value={dist}>
              {dist === 'All' ? 'All Karnataka districts' : dist}
            </option>
          ))}
        </select>
      </div>

      {/* APMC Price Table */}
      <div className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#DCE2DA] dark:border-[#24302A] text-xs text-[#55635A] dark:text-[#9AA89E]">
                <th className="text-left font-medium px-6 py-3">
                  <button
                    type="button"
                    onClick={() => toggleSort('commodity')}
                    className="inline-flex items-center gap-1 hover:text-[#17211B] dark:hover:text-[#ECF1EE] cursor-pointer"
                  >
                    <span>Commodity</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="text-left font-medium px-4 py-3">Market Yard</th>
                <th className="text-right font-medium px-4 py-3">Min (₹/q)</th>
                <th className="text-right font-medium px-4 py-3">
                  <button
                    type="button"
                    onClick={() => toggleSort('modalPrice')}
                    className="inline-flex items-center gap-1 hover:text-[#17211B] dark:hover:text-[#ECF1EE] cursor-pointer"
                  >
                    <span>Modal (₹/q)</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="text-right font-medium px-4 py-3">Max (₹/q)</th>
                <th className="text-right font-medium px-6 py-3">
                  <button
                    type="button"
                    onClick={() => toggleSort('changePct')}
                    className="inline-flex items-center gap-1 hover:text-[#17211B] dark:hover:text-[#ECF1EE] cursor-pointer"
                  >
                    <span>Trend</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF1EC] dark:divide-[#1F2A24]">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-[#55635A] dark:text-[#9AA89E]">
                    No mandi entries match your search.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F9FAF8] dark:hover:bg-[#17201B]">
                    <td className="px-6 py-3.5">
                      <p className="font-medium text-[#17211B] dark:text-[#ECF1EE]">
                        {row.commodity}
                      </p>
                      <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
                        {row.variety}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-[#3F4E44] dark:text-[#B4C1B8]">
                      <p>{row.market}</p>
                      <p className="text-xs text-[#647369] dark:text-[#849389]">
                        {row.district}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono tabular-nums text-[#55635A] dark:text-[#9AA89E]">
                      ₹{row.minPrice.toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-medium tabular-nums text-[#17211B] dark:text-[#ECF1EE]">
                      <div>₹{row.modalPrice.toLocaleString('en-IN')}</div>
                      <div className="mt-1 ml-auto w-20 h-1.5 rounded-full bg-[#E5EAE4] dark:bg-[#232F28] relative overflow-hidden">
                        <div
                          className="absolute top-0 bottom-0 w-2.5 rounded-full bg-[#1B5E3A] dark:bg-[#57C287]"
                          style={{
                            left: `${Math.min(
                              86,
                              Math.max(
                                0,
                                ((row.modalPrice - row.minPrice) / Math.max(1, row.maxPrice - row.minPrice)) * 86
                              )
                            )}%`,
                          }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono tabular-nums text-[#55635A] dark:text-[#9AA89E]">
                      ₹{row.maxPrice.toLocaleString('en-IN')}
                    </td>
                    <td
                      className={`px-6 py-3.5 text-right font-mono tabular-nums ${
                        row.changePct === undefined
                          ? 'text-[#55635A] dark:text-[#9AA89E]'
                          : row.changePct >= 0
                          ? 'text-[#1B5E3A] dark:text-[#57C287]'
                          : 'text-[#B91C1C] dark:text-[#F07171]'
                      }`}
                    >
                      {row.changePct === undefined
                        ? '—'
                        : `${row.changePct >= 0 ? '+' : ''}${row.changePct.toFixed(1)}%`}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Buyer Contacts */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#17211B] dark:text-[#ECF1EE]">
            Sample buyer directory
          </h2>
          <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
            Demo placeholder contacts · Real buyer verification requires backend onboarding
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {SAMPLE_BUYERS.map((buyer) => (
            <div
              key={buyer.id}
              className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-5"
            >
              <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
                {buyer.type} · {buyer.town}
              </p>
              <h3 className="mt-1 font-semibold text-[#17211B] dark:text-[#ECF1EE]">
                {buyer.name}
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5950] dark:text-[#A9B7AE]">
                {buyer.crops}
              </p>
              <p className="mt-3 font-mono text-xs tabular-nums text-[#55635A] dark:text-[#9AA89E]">
                Demo contact: {buyer.phoneMasked}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
