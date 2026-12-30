import { useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { SCHEMES } from '../../data/krishiData';
import type { SchemeItem } from '../../types';
import { WheatSheafGraphic } from '../AgriScenes';

const CATEGORIES: Array<'All' | SchemeItem['category']> = [
  'All',
  'Income Support',
  'Insurance',
  'Irrigation',
  'Millets',
  'Soil & Inputs',
];

export default function SchemesView() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | SchemeItem['category']>('All');

  const filtered = SCHEMES.filter((scheme) => {
    const matchesCat = category === 'All' || scheme.category === category;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      scheme.title.toLowerCase().includes(q) ||
      scheme.summary.toLowerCase().includes(q) ||
      scheme.provider.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-7">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#133D31] via-[#1A4D3E] to-[#2E7059] text-white px-6 py-6 sm:px-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <WheatSheafGraphic />
          <div>
            <p className="text-xs font-medium text-[#FCE394]">
              Static summary directory · Verify latest deadlines and eligibility on official portals
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              Government Schemes &amp; Subsidies
            </h1>
          </div>
        </div>
        <div className="rounded-xl bg-white/12 border border-white/15 px-4 py-2.5 text-left sm:text-right shrink-0">
          <p className="text-xs text-white/80">Showing</p>
          <p className="font-mono text-xl font-semibold tabular-nums text-[#BDF2D8]">
            {filtered.length} schemes
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#647369] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search PM-KISAN, KCC, Vidya Nidhi..."
            className="w-full h-10 pl-9 pr-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-white dark:bg-[#131A16]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                category === cat
                  ? 'border-[#1B5E3A] bg-[#E6F2EA] text-[#144A2D] dark:border-[#49B178] dark:bg-[#1D3528] dark:text-[#8BE0AE]'
                  : 'border-[#DCE2DA] dark:border-[#2A3730] text-[#55635A] dark:text-[#9AA89E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {filtered.length === 0 ? (
          <p className="text-sm text-[#55635A] dark:text-[#9AA89E] col-span-full py-6">
            No schemes match that filter.
          </p>
        ) : (
          filtered.map((scheme) => (
            <article
              key={scheme.id}
              className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
                  {scheme.provider} · {scheme.category}
                </p>
                <h2 className="mt-1 text-lg font-semibold text-[#17211B] dark:text-[#ECF1EE]">
                  {scheme.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#45534A] dark:text-[#B1BFB5]">
                  {scheme.summary}
                </p>
                <p className="mt-3 text-xs text-[#55635A] dark:text-[#9AA89E]">
                  <strong className="font-medium text-[#17211B] dark:text-[#ECF1EE]">
                    Eligibility:{' '}
                  </strong>
                  {scheme.eligibility}
                </p>
                <p className="mt-2 text-xs text-[#55635A] dark:text-[#9AA89E]">
                  <strong className="font-medium text-[#17211B] dark:text-[#ECF1EE]">
                    Documents:{' '}
                  </strong>
                  {scheme.documents.join(' · ')}
                </p>
              </div>
              <div className="pt-4 border-t border-[#E7ECE6] dark:border-[#222D27] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-[#55635A] dark:text-[#9AA89E] truncate">
                  {scheme.officialPortal}
                </span>
                <a
                  href={`https://${scheme.officialPortal}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-[#1B5E3A] text-[#1B5E3A] hover:bg-[#E6F2EA] dark:border-[#49B178] dark:text-[#76D4A1] dark:hover:bg-[#1D3528] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Visit Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
