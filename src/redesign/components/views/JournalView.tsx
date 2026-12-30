import { useState } from 'react';
import type { FormEvent } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { CROP_OPTIONS } from '../../data/krishiData';
import type { JournalEntry } from '../../types';
import { WheatSheafGraphic } from '../AgriScenes';

interface JournalViewProps {
  entries: JournalEntry[];
  isDemo: boolean;
  onAddEntry: (entry: Omit<JournalEntry, 'id'>) => void | boolean | Promise<boolean>;
  onDeleteEntry: (id: string) => void;
}

const CATEGORIES: JournalEntry['category'][] = [
  'Irrigation',
  'Fertilizer',
  'Labor',
  'Pest Control',
  'Harvest',
  'Observation',
  'Expense',
  'Income',
  'Task',
  'Note',
];

export default function JournalView({
  entries,
  isDemo,
  onAddEntry,
  onDeleteEntry,
}: JournalViewProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | JournalEntry['category']>('All');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [crop, setCrop] = useState<string>(CROP_OPTIONS[0].name);
  const [category, setCategory] = useState<JournalEntry['category']>('Observation');
  const [amount, setAmount] = useState('');
  const [notes, setNotes] = useState('');

  const filtered = entries.filter((entry) => {
    const matchesCategory = categoryFilter === 'All' || entry.category === categoryFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      entry.notes.toLowerCase().includes(q) ||
      entry.crop.toLowerCase().includes(q) ||
      entry.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const totalFilteredSpend = filtered.reduce((sum, item) => sum + item.amountInr, 0);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!notes.trim()) return;
    const saved = await onAddEntry({
      date,
      crop,
      category,
      amountInr: Math.max(0, Number(amount) || 0),
      notes: notes.trim(),
    });
    if (saved === false) return;
    setAmount('');
    setNotes('');
  };

  return (
    <div className="space-y-7">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#5C2A1A] via-[#733520] to-[#8E4326] text-white px-6 py-6 sm:px-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <WheatSheafGraphic />
          <div>
            <p className="text-xs font-medium text-[#FAD89E]">
              {isDemo ? 'Saved in this browser · Field activity & expense ledger' : 'Synced to your account · Field activity & expense ledger'}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              Field Journal &amp; Expenses
            </h1>
          </div>
        </div>
        <div className="rounded-xl bg-white/12 backdrop-blur-sm border border-white/15 px-4 py-3 text-left sm:text-right shrink-0">
          <p className="text-xs text-white/80">Filtered spend total</p>
          <p className="font-mono text-xl font-semibold tabular-nums text-[#FDE08D]">
            ₹{totalFilteredSpend.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Add Entry Form */}
      <form
        onSubmit={handleSubmit}
        className="border border-[#EADBD0] dark:border-[#3A2B24] rounded-xl bg-[#FFF9F4] dark:bg-[#191512] p-6 space-y-4"
      >
        <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
          Log new field entry
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label htmlFor="j-date" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
              Date
            </label>
            <input
              id="j-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
            />
          </div>
          <div>
            <label htmlFor="j-crop" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
              Crop
            </label>
            <select
              id="j-crop"
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
            >
              {CROP_OPTIONS.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="j-cat" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
              Category
            </label>
            <select
              id="j-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as JournalEntry['category'])}
              className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="j-amount" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
              Amount (₹)
            </label>
            <input
              id="j-amount"
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="w-full h-10 px-3 text-sm font-mono tabular-nums rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write what happened in the field (inputs used, labor count, moisture note)..."
            className="flex-1 h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
          />
          <button
            type="submit"
            className="h-10 inline-flex items-center justify-center gap-1.5 px-5 text-sm font-medium rounded-lg bg-[#1B5E3A] text-white hover:bg-[#144A2D] dark:bg-[#2F7D52] dark:hover:bg-[#3A9161] transition-colors shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Save Entry</span>
          </button>
        </div>
      </form>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#647369] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes or crops..."
            className="w-full h-10 pl-9 pr-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-white dark:bg-[#131A16]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['All', ...CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                categoryFilter === cat
                  ? 'border-[#1B5E3A] bg-[#E6F2EA] text-[#144A2D] dark:border-[#49B178] dark:bg-[#1D3528] dark:text-[#8BE0AE]'
                  : 'border-[#DCE2DA] dark:border-[#2A3730] text-[#55635A] dark:text-[#9AA89E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#55635A] dark:text-[#9AA89E]">
            No matching journal entries yet. Add your first field note above.
          </div>
        ) : (
          <div className="divide-y divide-[#EEF1EC] dark:divide-[#1F2A24]">
            {filtered.map((entry) => (
              <div
                key={entry.id}
                className="px-6 py-4 flex items-start justify-between gap-4 hover:bg-[#F9FAF8] dark:hover:bg-[#17201B]"
              >
                <div className="min-w-0">
                  <p className="text-xs text-[#55635A] dark:text-[#9AA89E] tabular-nums">
                    {entry.date} · {entry.crop} · {entry.category}
                  </p>
                  <p className="mt-1 text-sm text-[#17211B] dark:text-[#ECF1EE]">
                    {entry.notes}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-sm font-medium tabular-nums text-[#17211B] dark:text-[#ECF1EE]">
                    {entry.amountInr > 0 ? `₹${entry.amountInr.toLocaleString('en-IN')}` : '—'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label="Delete journal entry"
                    className="p-1.5 rounded-md text-[#7B887F] hover:text-[#B91C1C] hover:bg-[#FDECEC] dark:hover:bg-[#3A1E1E] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
